"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ConfirmationResult,
  GoogleAuthProvider,
  RecaptchaVerifier,
  User,
  signInWithPhoneNumber,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  LogOut,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { getClientAuth } from "@/pune/lib/firebase";
import { extractLocal10Digits } from "@/pune/lib/payments";

interface FirebaseAuthCardProps {
  user: User | null;
  authLoading?: boolean;
  defaultPhone?: string;
  useExternalPhone?: boolean;
  onChangeNumberRequest?: () => void;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  onAuthError?: (message: string | null) => void;
}

function mapFirebaseAuthError(err: unknown): string {
  const code =
    typeof err === "object" && err !== null && "code" in err
      ? String((err as { code?: string }).code || "")
      : "";

  switch (code) {
    case "auth/invalid-phone-number":
      return "Please enter a valid 10-digit Indian mobile number.";
    case "auth/missing-phone-number":
      return "Please enter your mobile number first.";
    case "auth/invalid-verification-code":
      return "The OTP you entered is incorrect. Please check and try again.";
    case "auth/code-expired":
      return "This OTP has expired. Please request a new code.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment before trying again.";
    case "auth/popup-closed-by-user":
      return "Google sign-in popup was closed before completing.";
    case "auth/popup-blocked":
      return "Your browser blocked the sign-in popup. Please allow popups and try again.";
    case "auth/unauthorized-domain":
      return "This website domain is not yet authorized in Firebase Auth settings.";
    case "auth/operation-not-allowed":
      return "This sign-in method is not enabled in Firebase Authentication.";
    case "auth/captcha-check-failed":
      return "Security verification failed. Please refresh and try again.";
    case "auth/network-request-failed":
      return "Network error during sign-in. Please check your internet connection.";
    default:
      if (err instanceof Error && err.message) {
        return err.message;
      }
      return "Sign-in failed. Please try again.";
  }
}

export default function FirebaseAuthCard({
  user,
  authLoading = false,
  defaultPhone = "",
  useExternalPhone = false,
  onChangeNumberRequest,
  title = "Sign in to pay securely online",
  subtitle = "Verify with Phone OTP or Google to link this booking to your XeroDirt account.",
  compact = false,
  onAuthError,
}: FirebaseAuthCardProps) {
  const [mode, setMode] = useState<"phone" | "google">("phone");
  const [phoneInput, setPhoneInput] = useState<string>(
    extractLocal10Digits(defaultPhone)
  );
  const [otpInput, setOtpInput] = useState<string>("");
  const [confirmationResult, setConfirmationResult] =
    useState<ConfirmationResult | null>(null);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const recaptchaRef = useRef<RecaptchaVerifier | null>(null);
  const recaptchaHostRef = useRef<HTMLDivElement | null>(null);

  const prevDefaultPhoneRef = useRef<string>(extractLocal10Digits(defaultPhone));
  const externalDigits = extractLocal10Digits(defaultPhone);

  useEffect(() => {
    const cleaned = extractLocal10Digits(defaultPhone);
    if (cleaned !== prevDefaultPhoneRef.current) {
      prevDefaultPhoneRef.current = cleaned;
      if (!confirmationResult) {
        setPhoneInput(cleaned);
      } else if (useExternalPhone) {
        setConfirmationResult(null);
        setOtpInput("");
        setStatusMessage(null);
        setError(null);
        onAuthError?.(null);
      }
    }
  }, [defaultPhone, confirmationResult, useExternalPhone, onAuthError]);

  const setErrorBoth = (msg: string | null) => {
    setError(msg);
    onAuthError?.(msg);
  };

  const clearRecaptcha = () => {
    if (recaptchaRef.current) {
      try {
        recaptchaRef.current.clear();
      } catch {
        // Ignore already-cleared widget errors
      }
      recaptchaRef.current = null;
    }
    if (recaptchaHostRef.current) {
      recaptchaHostRef.current.innerHTML = "";
    }
  };

  useEffect(() => {
    return () => {
      clearRecaptcha();
    };
  }, []);

  const getOrCreateRecaptcha = () => {
    const auth = getClientAuth();
    clearRecaptcha();
    const host = recaptchaHostRef.current;
    if (!host) {
      throw new Error(
        "Unable to initialize security verification. Please refresh and try again."
      );
    }
    // Always mount reCAPTCHA on a brand-new element so retries / Resend OTP / HMR
    // never hit "reCAPTCHA has already been rendered in this element".
    const container = document.createElement("div");
    host.appendChild(container);
    const verifier = new RecaptchaVerifier(auth, container, {
      size: "invisible",
    });
    recaptchaRef.current = verifier;
    return verifier;
  };

  const handleSendOtp = async () => {
    setErrorBoth(null);
    setStatusMessage(null);

    const digits = extractLocal10Digits(
      useExternalPhone ? defaultPhone : phoneInput
    );
    if (!/^\d{10}$/.test(digits)) {
      setErrorBoth(
        useExternalPhone
          ? "Please enter a valid 10-digit mobile number above first."
          : "Please enter a valid 10-digit mobile number."
      );
      if (useExternalPhone) {
        onChangeNumberRequest?.();
      }
      return;
    }

    setSendingOtp(true);
    try {
      const auth = getClientAuth();
      const verifier = getOrCreateRecaptcha();
      const result = await signInWithPhoneNumber(
        auth,
        `+91${digits}`,
        verifier
      );
      setConfirmationResult(result);
      setOtpInput("");
      setStatusMessage(`OTP sent to +91 ${digits}`);
    } catch (err) {
      clearRecaptcha();
      setErrorBoth(mapFirebaseAuthError(err));
    } finally {
      setSendingOtp(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!confirmationResult) return;
    setErrorBoth(null);
    setStatusMessage(null);

    const code = otpInput.replace(/\D/g, "");
    if (code.length < 6) {
      setErrorBoth("Please enter the 6-digit OTP sent to your phone.");
      return;
    }

    setVerifyingOtp(true);
    try {
      await confirmationResult.confirm(code);
      setConfirmationResult(null);
      setOtpInput("");
      setStatusMessage(null);
      clearRecaptcha();
    } catch (err) {
      setErrorBoth(mapFirebaseAuthError(err));
    } finally {
      setVerifyingOtp(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorBoth(null);
    setStatusMessage(null);
    setGoogleLoading(true);
    try {
      const auth = getClientAuth();
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await signInWithPopup(auth, provider);
    } catch (err) {
      setErrorBoth(mapFirebaseAuthError(err));
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSignOut = async () => {
    setErrorBoth(null);
    setSigningOut(true);
    try {
      const auth = getClientAuth();
      await signOut(auth);
      setConfirmationResult(null);
      setOtpInput("");
      setStatusMessage(null);
    } catch (err) {
      setErrorBoth(mapFirebaseAuthError(err));
    } finally {
      setSigningOut(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex items-center gap-2 rounded-2xl border border-[#202520]/10 bg-[#F8F7F1] px-4 py-3 text-xs text-[#777D77]">
        <Loader2 className="h-4 w-4 animate-spin text-[#174C38]" />
        <span>Checking account session...</span>
      </div>
    );
  }

  if (user) {
    const label =
      user.phoneNumber || user.email || user.displayName || "Signed in user";
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#174C38]/20 bg-[#DCE9DD]/45 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#174C38]" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#174C38]">
              Verified Account
            </p>
            <p className="truncate text-xs font-semibold text-[#202520]">
              {user.displayName && user.email
                ? `${user.displayName} (${user.email})`
                : label}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#202520] ring-1 ring-[#202520]/15 transition-colors hover:bg-[#F8F7F1] disabled:opacity-60"
        >
          {signingOut ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : (
            <LogOut className="h-3 w-3" />
          )}
          Change
        </button>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border border-[#174C38]/20 bg-[#F8F7F1] ${
        compact ? "p-4" : "p-5"
      }`}
    >
      <div className="flex items-start gap-2.5">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#174C38]" />
        <div>
          <p className="text-xs font-bold text-[#202520]">{title}</p>
          <p className="mt-0.5 text-[11px] text-[#777D77]">{subtitle}</p>
        </div>
      </div>

      {/* Method Toggle */}
      <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-white p-1 ring-1 ring-[#202520]/10">
        <button
          type="button"
          onClick={() => {
            setMode("phone");
            setErrorBoth(null);
          }}
          className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all ${
            mode === "phone"
              ? "bg-[#174C38] text-white shadow-xs"
              : "text-[#202520] hover:bg-[#F8F7F1]"
          }`}
        >
          <Phone className="h-3.5 w-3.5" />
          Phone OTP
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("google");
            setErrorBoth(null);
          }}
          className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all ${
            mode === "google"
              ? "bg-[#174C38] text-white shadow-xs"
              : "text-[#202520] hover:bg-[#F8F7F1]"
          }`}
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
            />
          </svg>
          Google
        </button>
      </div>

      {mode === "phone" ? (
        <div className="mt-3 space-y-2.5">
          {!confirmationResult ? (
            useExternalPhone ? (
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium text-[#202520]">
                  {/^\d{10}$/.test(externalDigits) ? (
                    <>
                      Send OTP to{" "}
                      <span className="font-bold text-[#174C38]">
                        +91 {externalDigits}
                      </span>
                    </>
                  ) : (
                    <span className="text-[#777D77]">
                      Enter your 10-digit mobile number above to receive OTP.
                    </span>
                  )}
                </p>
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={sendingOtp}
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#174C38] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#113A2A] disabled:opacity-60"
                >
                  {sendingOtp ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send OTP"
                  )}
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="flex h-10 flex-1 items-center rounded-xl border border-[#202520]/15 bg-white px-3 focus-within:border-[#174C38]">
                  <span className="mr-2 border-r border-[#202520]/10 pr-2 text-xs font-semibold text-[#777D77]">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phoneInput}
                    onChange={(e) =>
                      setPhoneInput(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSendOtp();
                      }
                    }}
                    placeholder="10-digit mobile number"
                    className="w-full bg-transparent text-xs font-medium text-[#202520] placeholder:text-[#777D77] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={sendingOtp}
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#174C38] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#113A2A] disabled:opacity-60"
                >
                  {sendingOtp ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send OTP"
                  )}
                </button>
              </div>
            )
          ) : (
            <div className="space-y-2">
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) =>
                    setOtpInput(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleVerifyOtp();
                    }
                  }}
                  placeholder="Enter 6-digit OTP"
                  className="h-10 flex-1 rounded-xl border border-[#202520]/15 bg-white px-3 text-center text-sm font-bold tracking-[0.25em] text-[#202520] placeholder:text-xs placeholder:font-normal placeholder:tracking-normal placeholder:text-[#777D77] focus:border-[#174C38] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  disabled={verifyingOtp}
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#174C38] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#113A2A] disabled:opacity-60"
                >
                  {verifyingOtp ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Verify OTP"
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmationResult(null);
                    setOtpInput("");
                    setStatusMessage(null);
                    setErrorBoth(null);
                    if (useExternalPhone) {
                      onChangeNumberRequest?.();
                    }
                  }}
                  className="cursor-pointer font-medium text-[#777D77] underline hover:text-[#202520]"
                >
                  Change number
                </button>
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={sendingOtp}
                  className="cursor-pointer font-semibold text-[#174C38] hover:underline disabled:opacity-60"
                >
                  Resend OTP
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-3">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
            className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#202520]/15 bg-white px-4 text-xs font-semibold text-[#202520] shadow-xs transition-colors hover:bg-[#DCE9DD]/30 disabled:opacity-60"
          >
            {googleLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-[#174C38]" />
                Connecting to Google...
              </>
            ) : (
              <>
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue with Google
              </>
            )}
          </button>
        </div>
      )}

      {statusMessage && (
        <p className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-[#174C38]">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          {statusMessage}
        </p>
      )}

      {error && (
        <div
          role="alert"
          className="mt-2.5 flex items-start gap-1.5 rounded-xl bg-red-50 px-3 py-2 text-[11px] font-medium text-red-800 ring-1 ring-red-200"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Invisible reCAPTCHA mount host (fresh child element created per verifier) */}
      <div ref={recaptchaHostRef} />
    </div>
  );
}
