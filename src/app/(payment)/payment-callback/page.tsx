"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { onAuthStateChanged, User } from "firebase/auth";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  KeyRound,
  Loader2,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { getClientAuth } from "@/pune/lib/firebase";
import { trackEvent } from "@/pune/lib/analytics";
import FirebaseAuthCard from "@/pune/components/FirebaseAuthCard";
import type { CityId } from "@/pune/types/booking";
import {
  PendingPaymentSession,
  VerifyPaymentResponse,
  buildPaymentCallbackUrl,
  clearPendingPayment,
  initiatePhonePePayment,
  loadPendingPayment,
  recordPhonePePaymentFailure,
  savePendingPayment,
  verifyPhonePePayment,
} from "@/pune/lib/payments";

const POLL_INTERVAL_MS = 3000;
const MAX_POLL_ATTEMPTS = 10; // ~30 seconds total

type ViewState =
  | "initializing"
  | "missing_params"
  | "needs_auth"
  | "verifying"
  | "completed"
  | "advance_paid"
  | "failed"
  | "timeout"
  | "error";

function PaymentCallbackInner() {
  const searchParams = useSearchParams();

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [sessionData, setSessionData] = useState<PendingPaymentSession | null>(
    null
  );
  const [orderId, setOrderId] = useState<string>("");
  const [txnId, setTxnId] = useState<string>("");
  const [cityId, setCityId] = useState<CityId>("pune");

  const [viewState, setViewState] = useState<ViewState>("initializing");
  const [verifyResult, setVerifyResult] =
    useState<VerifyPaymentResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [pollAttempt, setPollAttempt] = useState<number>(0);
  const [copiedPin, setCopiedPin] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const cancelledRef = useRef(false);
  const failureRecordedRef = useRef(false);
  const purchaseTrackedRef = useRef(false);
  const pollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hydrate params from URL + sessionStorage
  useEffect(() => {
    const cached = loadPendingPayment();
    const qOrderId = searchParams.get("orderId")?.trim() || "";
    const qTxnId =
      searchParams.get("txnId")?.trim() ||
      searchParams.get("merchantTransactionId")?.trim() ||
      searchParams.get("transactionId")?.trim() ||
      "";
    const qCity = searchParams.get("city")?.trim().toLowerCase() || "";

    const resolvedOrderId = qOrderId || cached?.orderId || "";
    const resolvedTxnId = qTxnId || cached?.merchantTransactionId || "";
    const resolvedCity: CityId =
      qCity === "bangalore" || cached?.city === "bangalore"
        ? "bangalore"
        : "pune";

    setSessionData(cached);
    setOrderId(resolvedOrderId);
    setTxnId(resolvedTxnId);
    setCityId(resolvedCity);

    if (!resolvedOrderId || !resolvedTxnId) {
      setViewState("missing_params");
    }
  }, [searchParams]);

  // Listen to Firebase Auth state
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    try {
      const auth = getClientAuth();
      unsubscribe = onAuthStateChanged(auth, (user) => {
        setAuthUser(user);
        setAuthLoading(false);
      });
    } catch {
      setAuthLoading(false);
    }
    return () => {
      unsubscribe?.();
    };
  }, []);

  const clearPollTimer = () => {
    if (pollTimerRef.current) {
      clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  };

  useEffect(() => {
    cancelledRef.current = false;
    return () => {
      cancelledRef.current = true;
      clearPollTimer();
    };
  }, []);

  const recordFailureOnce = useCallback(
    async (reason: string) => {
      if (failureRecordedRef.current || !orderId || !txnId) return;
      failureRecordedRef.current = true;
      try {
        await recordPhonePePaymentFailure({
          orderId,
          merchantTransactionId: txnId,
          errorMessage: reason,
        });
      } catch {
        // Non-blocking: backend webhook remains authoritative
      }
    },
    [orderId, txnId]
  );

  const runVerification = useCallback(
    async (attempt = 1) => {
      if (!orderId || !txnId || cancelledRef.current) return;

      clearPollTimer();
      setPollAttempt(attempt);
      setViewState("verifying");
      setErrorMessage("");

      try {
        const res = await verifyPhonePePayment({
          orderId,
          merchantTransactionId: txnId,
        });

        if (cancelledRef.current) return;
        setVerifyResult(res);

        if (res.paymentStatus === "completed") {
          setViewState("completed");
          if (!purchaseTrackedRef.current) {
            purchaseTrackedRef.current = true;
            trackEvent("purchase", {
              city: sessionData?.cityLabel || cityId,
              serviceName: sessionData?.serviceName,
              packageName: sessionData?.packageName,
              value: res.amount ?? sessionData?.amount ?? 0,
              transactionId: res.paymentId || orderId,
              paymentType: res.paymentType || "full_online",
              isSimulated: false,
            });
          }
          clearPendingPayment();
          return;
        }

        if (res.paymentStatus === "advance_paid") {
          setViewState("advance_paid");
          if (!purchaseTrackedRef.current) {
            purchaseTrackedRef.current = true;
            trackEvent("purchase", {
              city: sessionData?.cityLabel || cityId,
              serviceName: sessionData?.serviceName,
              packageName: sessionData?.packageName,
              value: res.amount ?? sessionData?.amount ?? 0,
              transactionId: res.paymentId || orderId,
              paymentType: res.paymentType || "partial_advance",
              isSimulated: false,
            });
          }
          return;
        }

        if (res.paymentStatus === "failed") {
          setViewState("failed");
          setErrorMessage(
            res.error ||
              res.message ||
              "Your payment could not be completed. No order charge was finalized."
          );
          await recordFailureOnce(
            res.error || res.message || "Payment failed on PhonePe checkout"
          );
          return;
        }

        // Status is "pending" — poll every 3s up to ~30s
        if (attempt < MAX_POLL_ATTEMPTS) {
          pollTimerRef.current = setTimeout(() => {
            if (!cancelledRef.current) {
              runVerification(attempt + 1);
            }
          }, POLL_INTERVAL_MS);
        } else {
          setViewState("timeout");
        }
      } catch (err) {
        if (cancelledRef.current) return;
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "We could not verify your payment right now."
        );
        setViewState("error");
      }
    },
    [orderId, txnId, sessionData, cityId, recordFailureOnce]
  );

  // Trigger verification once auth + params are ready
  useEffect(() => {
    if (!orderId || !txnId) return;
    if (authLoading) return;
    if (!authUser) {
      setViewState("needs_auth");
      return;
    }
    if (viewState === "initializing" || viewState === "needs_auth") {
      runVerification(1);
    }
  }, [orderId, txnId, authLoading, authUser, viewState, runVerification]);

  const handleRetryPayment = async (
    choice: "full" | "advance" | "remaining"
  ) => {
    if (!orderId) return;
    setActionLoading(true);
    setErrorMessage("");
    try {
      const redirectUrl = buildPaymentCallbackUrl({
        orderId,
        city: cityId,
      });
      const initRes = await initiatePhonePePayment({
        orderId,
        paymentChoice: choice,
        redirectUrl,
      });

      const newTxnId = initRes.merchantTransactionId || "";
      const nextAmount =
        typeof initRes.amount === "number"
          ? initRes.amount
          : choice === "remaining"
            ? sessionData?.remainingBalanceAfterPayment || 0
            : sessionData?.amount || 0;

      savePendingPayment({
        orderId,
        merchantTransactionId: newTxnId,
        paymentChoice: choice,
        amount: nextAmount,
        totalOrderAmount: sessionData?.totalOrderAmount || nextAmount,
        discountAmount: choice === "full" ? sessionData?.discountAmount || 0 : 0,
        remainingBalanceAfterPayment:
          choice === "advance"
            ? sessionData?.remainingBalanceAfterPayment || 0
            : 0,
        city: cityId,
        cityLabel:
          sessionData?.cityLabel ||
          (cityId === "bangalore" ? "Bangalore" : "Pune"),
        serviceName: sessionData?.serviceName || "",
        packageName: sessionData?.packageName || "",
        scheduledDate: sessionData?.scheduledDate || "",
        preferredSlot: sessionData?.preferredSlot || "",
        matchedArea: sessionData?.matchedArea || "",
        completionPin: sessionData?.completionPin || "",
        createdAt: Date.now(),
      });

      window.location.href = initRes.redirectUrl!;
    } catch (err) {
      setActionLoading(false);
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to initiate PhonePe payment right now."
      );
    }
  };

  const handleCancelPending = async () => {
    clearPollTimer();
    setActionLoading(true);
    await recordFailureOnce("User cancelled PhonePe checkout");
    setActionLoading(false);
    setViewState("failed");
    setErrorMessage("Payment was cancelled. You can retry whenever ready.");
  };

  const handleCopyPin = async () => {
    if (!sessionData?.completionPin || typeof navigator === "undefined") return;
    try {
      await navigator.clipboard.writeText(sessionData.completionPin);
      setCopiedPin(true);
      setTimeout(() => setCopiedPin(false), 2000);
    } catch {
      setCopiedPin(false);
    }
  };

  const backHref = cityId === "bangalore" ? "/bangalore/" : "/pune/";
  const paidAmount = verifyResult?.amount ?? sessionData?.amount;
  const remainingAmount = sessionData?.remainingBalanceAfterPayment || 0;
  const retryChoice: "full" | "advance" =
    sessionData?.paymentChoice === "advance" ? "advance" : "full";

  return (
    <main className="flex min-h-screen flex-col bg-[#F8F7F1] px-4 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-xl">
        {/* Top brand link */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174C38] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to XeroDirt {cityId === "bangalore" ? "Bangalore" : "Pune"}
          </Link>
          <span className="text-sm font-extrabold tracking-tight text-[#174C38]">
            XERODIRT
          </span>
        </div>

        <div className="rounded-3xl bg-white p-7 shadow-lg ring-1 ring-[#174C38]/12 sm:p-10">
          {/* === INITIALIZING / VERIFYING === */}
          {(viewState === "initializing" || viewState === "verifying") && (
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCE9DD] text-[#174C38]">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
              <h1 className="mt-5 text-2xl font-extrabold text-[#202520]">
                Verifying your payment...
              </h1>
              <p className="mt-2 text-sm text-[#777D77]">
                Please do not close or refresh this page while we confirm your
                transaction with PhonePe.
              </p>
              {pollAttempt > 1 && (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#F8F7F1] px-3 py-1 text-xs font-medium text-[#777D77]">
                  <Clock className="h-3.5 w-3.5" />
                  Still confirming (check {pollAttempt} of {MAX_POLL_ATTEMPTS})
                </p>
              )}
              {orderId && (
                <p className="mt-4 text-xs text-[#777D77]">
                  Order ID:{" "}
                  <span className="font-semibold text-[#202520]">{orderId}</span>
                </p>
              )}
              {pollAttempt >= 2 && (
                <button
                  type="button"
                  onClick={handleCancelPending}
                  disabled={actionLoading}
                  className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#777D77] underline hover:text-[#202520] disabled:opacity-60"
                >
                  Cancel and mark payment as cancelled
                </button>
              )}
            </div>
          )}

          {/* === NEEDS AUTH === */}
          {viewState === "needs_auth" && (
            <div>
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCE9DD] text-[#174C38]">
                  <ShieldCheck className="h-7 w-7" />
                </div>
                <h1 className="mt-4 text-2xl font-extrabold text-[#202520]">
                  Sign in to verify payment
                </h1>
                <p className="mt-1.5 text-sm text-[#777D77]">
                  Sign in with the same Phone OTP or Google account used to place
                  order{" "}
                  <span className="font-semibold text-[#202520]">{orderId}</span>.
                </p>
              </div>
              <div className="mt-6">
                <FirebaseAuthCard
                  user={authUser}
                  authLoading={authLoading}
                  title="Verify your account"
                  subtitle="We need your session token to securely confirm your PhonePe payment."
                />
              </div>
            </div>
          )}

          {/* === COMPLETED (FULL PAYMENT) === */}
          {viewState === "completed" && (
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCE9DD] text-[#174C38]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <span className="mt-4 inline-block rounded-full bg-[#C7E86B]/60 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#174C38]">
                Payment Completed
              </span>
              <h1 className="mt-3 text-2xl font-extrabold text-[#202520] sm:text-3xl">
                Booking &amp; Payment Confirmed!
              </h1>
              <p className="mt-2 text-sm text-[#777D77]">
                Thank you for booking with XeroDirt. Your payment has been
                verified successfully.
              </p>

              {sessionData?.completionPin && (
                <div className="mx-auto mt-5 max-w-sm rounded-2xl border border-[#174C38]/20 bg-[#DCE9DD]/45 px-5 py-4">
                  <p className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#174C38]">
                    <KeyRound className="h-3.5 w-3.5" />
                    Completion PIN
                  </p>
                  <div className="mt-1.5 flex items-center justify-center gap-3">
                    <span className="text-3xl font-extrabold tracking-[0.2em] text-[#174C38]">
                      {sessionData.completionPin}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyPin}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#174C38] ring-1 ring-[#174C38]/20 hover:bg-[#F8F7F1]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedPin ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#202520]/75">
                    Share this PIN with your crew only after the cleaning is
                    completed.
                  </p>
                </div>
              )}

              <div className="mt-6 space-y-2.5 rounded-2xl bg-[#F8F7F1] p-5 text-left text-sm">
                <div className="flex justify-between gap-2">
                  <span className="text-[#777D77]">Order ID</span>
                  <span className="break-all text-right font-bold text-[#202520]">
                    {orderId}
                  </span>
                </div>
                {verifyResult?.paymentId && (
                  <div className="flex justify-between gap-2">
                    <span className="text-[#777D77]">Payment ID</span>
                    <span className="break-all text-right font-semibold text-[#202520]">
                      {verifyResult.paymentId}
                    </span>
                  </div>
                )}
                {verifyResult?.paymentMethod && (
                  <div className="flex justify-between gap-2">
                    <span className="text-[#777D77]">Method</span>
                    <span className="font-semibold uppercase text-[#202520]">
                      {verifyResult.paymentMethod}
                    </span>
                  </div>
                )}
                {sessionData?.packageName && (
                  <div className="flex justify-between gap-2">
                    <span className="text-[#777D77]">Package</span>
                    <span className="text-right font-semibold text-[#202520]">
                      {sessionData.packageName}
                    </span>
                  </div>
                )}
                {sessionData?.scheduledDate && (
                  <div className="flex justify-between gap-2">
                    <span className="text-[#777D77]">Slot</span>
                    <span className="text-right font-semibold text-[#202520]">
                      {sessionData.scheduledDate} &bull; {sessionData.preferredSlot}
                    </span>
                  </div>
                )}
                {typeof paidAmount === "number" && (
                  <div className="flex justify-between border-t border-[#202520]/10 pt-2.5 text-base font-extrabold">
                    <span className="text-[#202520]">Amount Paid</span>
                    <span className="text-[#174C38]">
                      &#8377;{paidAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href={backHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#174C38] px-6 py-3 text-sm font-semibold text-white hover:bg-[#113A2A]"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          )}

          {/* === ADVANCE PAID === */}
          {viewState === "advance_paid" && (
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCE9DD] text-[#174C38]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <span className="mt-4 inline-block rounded-full bg-[#C7E86B]/60 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#174C38]">
                Advance Deposit Paid
              </span>
              <h1 className="mt-3 text-2xl font-extrabold text-[#202520] sm:text-3xl">
                Slot Reserved!
              </h1>
              <p className="mt-2 text-sm text-[#777D77]">
                Your advance payment is confirmed. You can pay the remaining
                balance now or after service completion.
              </p>

              {sessionData?.completionPin && (
                <div className="mx-auto mt-5 max-w-sm rounded-2xl border border-[#174C38]/20 bg-[#DCE9DD]/45 px-5 py-4">
                  <p className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#174C38]">
                    <KeyRound className="h-3.5 w-3.5" />
                    Completion PIN
                  </p>
                  <div className="mt-1.5 flex items-center justify-center gap-3">
                    <span className="text-3xl font-extrabold tracking-[0.2em] text-[#174C38]">
                      {sessionData.completionPin}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyPin}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#174C38] ring-1 ring-[#174C38]/20 hover:bg-[#F8F7F1]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedPin ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-6 space-y-2.5 rounded-2xl bg-[#F8F7F1] p-5 text-left text-sm">
                <div className="flex justify-between gap-2">
                  <span className="text-[#777D77]">Order ID</span>
                  <span className="break-all text-right font-bold text-[#202520]">
                    {orderId}
                  </span>
                </div>
                {verifyResult?.paymentId && (
                  <div className="flex justify-between gap-2">
                    <span className="text-[#777D77]">Payment ID</span>
                    <span className="break-all text-right font-semibold text-[#202520]">
                      {verifyResult.paymentId}
                    </span>
                  </div>
                )}
                {typeof paidAmount === "number" && (
                  <div className="flex justify-between">
                    <span className="text-[#777D77]">Advance Paid</span>
                    <span className="font-bold text-[#174C38]">
                      &#8377;{paidAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                )}
                {remainingAmount > 0 && (
                  <div className="flex justify-between border-t border-[#202520]/10 pt-2.5 font-extrabold">
                    <span className="text-[#202520]">Remaining Balance</span>
                    <span className="text-[#202520]">
                      &#8377;{remainingAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                )}
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-left text-xs font-medium text-red-800 ring-1 ring-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => handleRetryPayment("remaining")}
                  disabled={actionLoading}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#174C38] px-6 py-3 text-sm font-semibold text-white hover:bg-[#113A2A] disabled:opacity-60"
                >
                  {actionLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <CreditCard className="h-4 w-4" />
                  )}
                  Pay Remaining Balance
                </button>
                <Link
                  href={backHref}
                  className="inline-flex items-center justify-center rounded-full border border-[#174C38]/25 bg-white px-6 py-3 text-sm font-semibold text-[#174C38] hover:bg-[#F8F7F1]"
                >
                  Pay After Service
                </Link>
              </div>
            </div>
          )}

          {/* === FAILED === */}
          {viewState === "failed" && (
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
                <XCircle className="h-9 w-9" />
              </div>
              <h1 className="mt-4 text-2xl font-extrabold text-[#202520]">
                Payment Not Completed
              </h1>
              <p className="mt-2 text-sm text-[#777D77]">
                {errorMessage ||
                  "The payment was cancelled or failed. If any amount was debited, PhonePe will automatically refund it to your source account."}
              </p>
              {orderId && (
                <p className="mt-3 text-xs text-[#777D77]">
                  Order ID:{" "}
                  <span className="font-semibold text-[#202520]">{orderId}</span>
                </p>
              )}

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                {orderId && (
                  <button
                    type="button"
                    onClick={() => handleRetryPayment(retryChoice)}
                    disabled={actionLoading}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#174C38] px-6 py-3 text-sm font-semibold text-white hover:bg-[#113A2A] disabled:opacity-60"
                  >
                    {actionLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <RefreshCw className="h-4 w-4" />
                    )}
                    Retry Payment
                  </button>
                )}
                <Link
                  href={`${backHref}#booking`}
                  className="inline-flex items-center justify-center rounded-full border border-[#174C38]/25 bg-white px-6 py-3 text-sm font-semibold text-[#174C38] hover:bg-[#F8F7F1]"
                >
                  Back to Booking
                </Link>
              </div>
            </div>
          )}

          {/* === TIMEOUT (STILL PENDING AFTER ~30s) === */}
          {viewState === "timeout" && (
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                <Clock className="h-9 w-9" />
              </div>
              <h1 className="mt-4 text-2xl font-extrabold text-[#202520]">
                Payment Confirmation Pending
              </h1>
              <p className="mt-2 text-sm text-[#777D77]">
                PhonePe is still processing this transaction. Your order will
                update automatically once confirmed.
              </p>
              <p className="mt-3 text-xs text-[#777D77]">
                Order ID:{" "}
                <span className="font-semibold text-[#202520]">{orderId}</span>
              </p>

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => runVerification(1)}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#174C38] px-6 py-3 text-sm font-semibold text-white hover:bg-[#113A2A]"
                >
                  <RefreshCw className="h-4 w-4" />
                  Check Status Again
                </button>
                <button
                  type="button"
                  onClick={handleCancelPending}
                  disabled={actionLoading}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#202520]/20 bg-white px-6 py-3 text-sm font-semibold text-[#202520] hover:bg-[#F8F7F1] disabled:opacity-60"
                >
                  Mark as Cancelled
                </button>
              </div>
            </div>
          )}

          {/* === ERROR / MISSING PARAMS === */}
          {(viewState === "error" || viewState === "missing_params") && (
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                <AlertCircle className="h-9 w-9" />
              </div>
              <h1 className="mt-4 text-2xl font-extrabold text-[#202520]">
                {viewState === "missing_params"
                  ? "No Active Payment Found"
                  : "Unable to Verify Payment"}
              </h1>
              <p className="mt-2 text-sm text-[#777D77]">
                {viewState === "missing_params"
                  ? "We couldn't find the order or transaction ID for this payment session. If you completed a payment, check your XeroDirt app or contact support."
                  : errorMessage ||
                    "Something went wrong while contacting the verification server."}
              </p>

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                {viewState === "error" && orderId && txnId && (
                  <button
                    type="button"
                    onClick={() => runVerification(1)}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#174C38] px-6 py-3 text-sm font-semibold text-white hover:bg-[#113A2A]"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Try Again
                  </button>
                )}
                <Link
                  href={`${backHref}#booking`}
                  className="inline-flex items-center justify-center rounded-full border border-[#174C38]/25 bg-white px-6 py-3 text-sm font-semibold text-[#174C38] hover:bg-[#F8F7F1]"
                >
                  Return to Booking
                </Link>
              </div>
            </div>
          )}
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#777D77]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#174C38]" />
          Secured by PhonePe &amp; Firebase &bull; Order updates automatically via
          webhook even if you close this tab.
        </p>
      </div>
    </main>
  );
}

export default function PaymentCallbackPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#F8F7F1] px-4">
          <div className="flex items-center gap-2 rounded-2xl bg-white px-6 py-4 text-sm font-semibold text-[#174C38] shadow-sm ring-1 ring-[#174C38]/10">
            <Loader2 className="h-5 w-5 animate-spin" />
            Loading payment status...
          </div>
        </main>
      }
    >
      <PaymentCallbackInner />
    </Suspense>
  );
}
