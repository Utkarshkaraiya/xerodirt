"use client";
import { useCallback, useEffect, useState } from "react";
import styles from "@/app/(main)/partner/partner.module.css";
import adminStyles from "./PartnerAdmin.module.css";

const statuses = ["pending", "under_review", "shortlisted", "documents_required", "approved", "rejected", "hired"];
const label = (v) => (v || "").replaceAll("_", " ").replace(/\b\w/g, (m) => m.toUpperCase());

export default function PartnerAdmin() {
  const [user, setUser] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [apps, setApps] = useState([]);
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [notes, setNotes] = useState("");
  const [newStatus, setNewStatus] = useState("pending");

  const load = useCallback(async () => {
    const query = new URLSearchParams();
    if (status !== "all") query.set("status", status);
    if (search.trim()) query.set("search", search.trim());
    const res = await fetch(`/api/admin/applications?${query}`, { cache: "no-store" });
    const data = await res.json();
    if (res.status === 401) { setUser(""); return; }
    if (!res.ok) throw new Error(data.error || "Could not load applications.");
    setApps(data.applications || []);
  }, [status, search]);

  useEffect(() => { if (user) load().catch((e) => setError(e.message)); }, [user, load]);

  async function login(e) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const data = await res.json(); if (!res.ok) throw new Error(data.error);
      setUser(data.email); setPassword("");
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function logout() { await fetch("/api/admin/logout", { method: "POST" }); setUser(""); setApps([]); setSelected(null); }
  async function openApplicant(id) {
    setError("");
    const res = await fetch(`/api/admin/applications/${id}`);
    const data = await res.json();
    if (!res.ok) { setError(data.error); return; }
    setSelected(data.application); setNewStatus(data.application.status); setNotes(data.application.admin_notes || "");
  }
  async function saveApplicant() {
    if (!selected) return;
    setBusy(true); setError("");
    try {
      const res = await fetch(`/api/admin/applications/${selected.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: newStatus, adminNotes: notes }) });
      const data = await res.json(); if (!res.ok) throw new Error(data.error);
      setSelected(data.application); await load();
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function viewDocument(path) {
    try {
      const res = await fetch("/api/admin/documents", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path }) });
      const data = await res.json(); if (!res.ok) throw new Error(data.error);
      window.open(data.url, "_blank", "noopener,noreferrer");
    } catch (e) { setError(e.message); }
  }

  if (!user) return <main className={adminStyles.adminPage}><form className={adminStyles.loginCard} onSubmit={login}><span className={styles.kicker}>XERODIRT · PEOPLE OPERATIONS</span><h1>HR <em>sign in.</em></h1><p>Authorized recruitment team members only.</p><label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" /></label><label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label><button className={styles.primaryButton} disabled={busy}>{busy ? "Signing in…" : "Sign in"} <span>↗</span></button>{error && <div className={adminStyles.error}>{error}</div>}<small>Admin access is managed through Supabase Auth. Contact your system administrator if you need access.</small></form></main>;

  return <main className={adminStyles.adminPage}><header className={adminStyles.adminHeader}><div><span className={styles.kicker}>XERODIRT · PEOPLE OPERATIONS</span><h1>Partner <em>applications.</em></h1><p>Signed in as {user}</p></div><button onClick={logout} className={adminStyles.logout}>Sign out ↗</button></header>
    {error && <div className={adminStyles.error}>{error}</div>}
    <section className={adminStyles.stats}><div><span>Total shown</span><b>{apps.length}</b></div><div><span>Pending</span><b>{apps.filter((a) => a.status === "pending").length}</b></div><div><span>Shortlisted</span><b>{apps.filter((a) => a.status === "shortlisted").length}</b></div><div><span>Hired</span><b>{apps.filter((a) => a.status === "hired").length}</b></div></section>
    <div className={adminStyles.toolbar}><input placeholder="Search name, phone or reference" value={search} onChange={(e) => setSearch(e.target.value)} /><select value={status} onChange={(e) => setStatus(e.target.value)}><option value="all">All statuses</option>{statuses.map((s) => <option key={s} value={s}>{label(s)}</option>)}</select><button onClick={() => load().catch((e) => setError(e.message))}>Refresh ↻</button></div>
    <div className={adminStyles.contentGrid}><section className={adminStyles.tableWrap}><div className={adminStyles.tableTitle}>Latest applications <span>{apps.length} records · up to 200</span></div>{apps.length ? <div className={adminStyles.appList}>{apps.map((a) => <button key={a.id} className={`${adminStyles.appRow} ${selected?.id === a.id ? adminStyles.activeRow : ""}`} onClick={() => openApplicant(a.id)}><span className={adminStyles.appInitial}>{a.full_name?.charAt(0)?.toUpperCase()}</span><span className={adminStyles.appInfo}><b>{a.full_name}</b><small>{a.application_number} · {a.position}</small><small>{a.city}, {a.state}</small></span><span className={adminStyles.status}>{label(a.status)}</span></button>)}</div> : <p className={adminStyles.empty}>No applications found.</p>}</section>
      <section className={adminStyles.detailPanel}>{selected ? <><div className={adminStyles.detailTop}><div><span className={styles.kicker}>APPLICANT PROFILE</span><h2>{selected.full_name}</h2><small>{selected.application_number}</small></div><button onClick={() => setSelected(null)}>✕</button></div><div className={adminStyles.detailFacts}><div><span>Mobile</span><b>{selected.phone}</b></div><div><span>Email</span><b>{selected.email || "Not provided"}</b></div><div><span>Category</span><b>{label(selected.applicant_type)}</b></div><div><span>Position</span><b>{selected.position}</b></div><div><span>Location</span><b>{selected.city}, {selected.state} · {selected.pincode}</b></div><div><span>Experience</span><b>{selected.experience || "Not provided"}</b></div><div><span>Availability</span><b>{selected.availability || "Not provided"}</b></div><div><span>Applied</span><b>{new Date(selected.created_at).toLocaleString("en-IN")}</b></div></div><div className={adminStyles.docs}><b>Uploaded documents</b>{[["Aadhaar", selected.aadhaar_file_path],["PAN", selected.pan_file_path],["Photo", selected.photo_file_path]].map(([name,path]) => <div key={name}><span>{name}</span>{path ? <button onClick={() => viewDocument(path)}>Open securely ↗</button> : <small>Not uploaded</small>}</div>)}</div><label className={adminStyles.adminLabel}>Application status<select value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>{statuses.map((s) => <option key={s} value={s}>{label(s)}</option>)}</select></label><label className={adminStyles.adminLabel}>Internal HR notes<textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add interview feedback or follow-up notes" /></label><button className={styles.primaryButton} onClick={saveApplicant} disabled={busy}>{busy ? "Saving…" : "Save changes"} <span>↗</span></button></> : <div className={adminStyles.detailEmpty}><span>←</span><b>Select an applicant</b><p>Choose an application from the list to review details and manage its status.</p></div>}</section></div>
    <p className={adminStyles.notice}>Sensitive applicant information. Keep this dashboard restricted to authorized HR personnel. Document links expire after 60 seconds.</p>
  </main>;
}
