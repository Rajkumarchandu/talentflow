"use client";
import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Zap, User, Mail, Bookmark, Briefcase, Settings, LogOut, Edit2, CheckCircle, Clock, XCircle, ArrowRight, MapPin, DollarSign } from "lucide-react";
import { jobs } from "@/data/jobs";

const mockApplications = [
  { id: "1", jobId: "1", status: "Interview", date: "2024-01-15", notes: "Phone screen scheduled for Jan 20" },
  { id: "2", jobId: "4", status: "Applied", date: "2024-01-18", notes: "Application submitted" },
  { id: "3", jobId: "8", status: "Rejected", date: "2024-01-10", notes: "Not a fit at this time" },
  { id: "4", jobId: "16", status: "Offer", date: "2024-01-20", notes: "Offer received! $220k base" },
];

const statusConfig: Record<string, { color: string; bg: string; icon: any }> = {
  Applied: { color: "var(--accent)", bg: "var(--accent-glow)", icon: <Clock size={12} /> },
  Interview: { color: "var(--accent-2)", bg: "rgba(245,158,11,0.1)", icon: <CheckCircle size={12} /> },
  Offer: { color: "var(--green)", bg: "rgba(16,185,129,0.1)", icon: <CheckCircle size={12} /> },
  Rejected: { color: "var(--red)", bg: "rgba(239,68,68,0.1)", icon: <XCircle size={12} /> },
};

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "saved" | "applications" | "settings">("overview");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    const u = localStorage.getItem("tf_user");
    if (!u) { router.push("/auth/signin"); return; }
    const parsed = JSON.parse(u);
    setUser(parsed);
    setName(parsed.name);
    const s = localStorage.getItem("savedJobs");
    if (s) setSavedIds(JSON.parse(s));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("tf_user");
    toast.success("👋 Signed out!");
    setTimeout(() => router.push("/auth/signin"), 800);
  };

  const saveName = () => {
    const updated = { ...user, name };
    localStorage.setItem("tf_user", JSON.stringify(updated));
    setUser(updated);
    setEditing(false);
    toast.success("✅ Name updated!");
  };

  if (!user) return null;

  const savedJobs = jobs.filter(j => savedIds.includes(j.id));

  const logoColors: [string, string][] = [["#6366f1","#e0e7ff"],["#f59e0b","#fef3c7"],["#10b981","#d1fae5"],["#ef4444","#fee2e2"],["#8b5cf6","#ede9fe"],["#06b6d4","#cffafe"]];
  const getColor = (company: string) => logoColors[company.charCodeAt(0) % logoColors.length];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {/* Nav */}
      <nav style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-card)", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Zap size={15} color="white" />
          </div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>TalentFlow</span>
        </Link>
        <button onClick={handleLogout} className="btn-secondary" style={{ fontSize: 13, padding: "7px 14px" }}>
          <LogOut size={14} /> Sign Out
        </button>
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px", display: "flex", gap: 28, alignItems: "flex-start", flexWrap: "wrap" }}>
        {/* Sidebar */}
        <div style={{ width: 260, flexShrink: 0 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, padding: 24, marginBottom: 16, textAlign: "center" }}>
            <div style={{ width: 72, height: 72, borderRadius: "50%", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 28, fontWeight: 700, color: "white", fontFamily: "Syne, sans-serif" }}>
              {user.name?.[0]?.toUpperCase()}
            </div>
            {editing ? (
              <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                <input className="search-input" value={name} onChange={e => setName(e.target.value)} style={{ fontSize: 13 }} />
                <button className="btn-primary" style={{ padding: "8px 12px", fontSize: 12 }} onClick={saveName}>Save</button>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 4 }}>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)" }}>{user.name}</h2>
                <Edit2 size={13} style={{ color: "var(--text-muted)", cursor: "pointer" }} onClick={() => setEditing(true)} />
              </div>
            )}
            <p style={{ fontSize: 13, color: "var(--text-secondary)" }}>{user.email}</p>
            <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 16 }}>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: 20, fontWeight: 800, color: "var(--text-primary)", fontFamily: "Syne, sans-serif" }}>{mockApplications.length}</p>
                <p style={{ fontSize: 11, color: "var(--text-muted)" }}>Applied</p>
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: 20, fontWeight: 800, color: "var(--text-primary)", fontFamily: "Syne, sans-serif" }}>{savedIds.length}</p>
                <p style={{ fontSize: 11, color: "var(--text-muted)" }}>Saved</p>
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: 20, fontWeight: 800, color: "var(--green)", fontFamily: "Syne, sans-serif" }}>1</p>
                <p style={{ fontSize: 11, color: "var(--text-muted)" }}>Offers</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
            {[
              { id: "overview", icon: <User size={15} />, label: "Overview" },
              { id: "applications", icon: <Briefcase size={15} />, label: "Applications" },
              { id: "saved", icon: <Bookmark size={15} />, label: "Saved Jobs" },
              { id: "settings", icon: <Settings size={15} />, label: "Settings" },
            ].map((item, i) => (
              <button key={item.id} onClick={() => setActiveTab(item.id as any)}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", border: "none", borderBottom: i < 3 ? "1px solid var(--border)" : "none", background: activeTab === item.id ? "var(--accent-glow)" : "transparent", color: activeTab === item.id ? "var(--accent)" : "var(--text-secondary)", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "Syne, sans-serif", textAlign: "left", transition: "all 0.15s" }}>
                {item.icon}{item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Overview */}
          {activeTab === "overview" && (
            <div className="fade-in">
              <h2 style={{ fontSize: 22, fontWeight: 800, color: "var(--text-primary)", marginBottom: 24 }}>Welcome back, {user.name.split(" ")[0]}! 👋</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
                {[
                  { label: "Total Applications", value: mockApplications.length, color: "var(--accent)" },
                  { label: "Interviews", value: mockApplications.filter(a => a.status === "Interview").length, color: "var(--accent-2)" },
                  { label: "Offers", value: mockApplications.filter(a => a.status === "Offer").length, color: "var(--green)" },
                  { label: "Saved Jobs", value: savedIds.length, color: "var(--text-secondary)" },
                ].map(stat => (
                  <div key={stat.label} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
                    <p style={{ fontSize: 32, fontWeight: 800, color: stat.color, fontFamily: "Syne, sans-serif" }}>{stat.value}</p>
                    <p style={{ fontSize: 13, color: "var(--text-muted)" }}>{stat.label}</p>
                  </div>
                ))}
              </div>

              <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 24 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: "var(--text-primary)" }}>Recent Activity</h3>
                {mockApplications.slice(0, 3).map(app => {
                  const job = jobs.find(j => j.id === app.jobId);
                  if (!job) return null;
                  const status = statusConfig[app.status];
                  return (
                    <div key={app.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                      <div>
                        <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{job.title}</p>
                        <p style={{ fontSize: 12, color: "var(--text-secondary)" }}>{job.company} · {app.date}</p>
                      </div>
                      <span style={{ display: "flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 6, background: status.bg, color: status.color, fontSize: 12, fontWeight: 600 }}>
                        {status.icon}{app.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Applications */}
          {activeTab === "applications" && (
            <div className="fade-in">
              <h2 style={{ fontSize: 22, fontWeight: 800, color: "var(--text-primary)", marginBottom: 24 }}>My Applications</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {mockApplications.map(app => {
                  const job = jobs.find(j => j.id === app.jobId);
                  if (!job) return null;
                  const status = statusConfig[app.status];
                  const [bg, fg] = getColor(job.company);
                  return (
                    <div key={app.id} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
                      <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                        <div style={{ width: 44, height: 44, borderRadius: 10, background: bg, color: fg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, flexShrink: 0 }}>{job.logo}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                            <div>
                              <p style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)" }}>{job.title}</p>
                              <p style={{ fontSize: 13, color: "var(--text-secondary)" }}>{job.company} · Applied {app.date}</p>
                            </div>
                            <span style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 12px", borderRadius: 8, background: status.bg, color: status.color, fontSize: 12, fontWeight: 700, fontFamily: "Syne, sans-serif" }}>
                              {status.icon}{app.status}
                            </span>
                          </div>
                          {app.notes && <p style={{ fontSize: 12, color: "var(--text-muted)", background: "var(--tag-bg)", padding: "6px 10px", borderRadius: 6, marginTop: 8 }}>📝 {app.notes}</p>}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Saved */}
          {activeTab === "saved" && (
            <div className="fade-in">
              <h2 style={{ fontSize: 22, fontWeight: 800, color: "var(--text-primary)", marginBottom: 24 }}>Saved Jobs ({savedJobs.length})</h2>
              {savedJobs.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
                  <Bookmark size={40} style={{ margin: "0 auto 16px", opacity: 0.3 }} />
                  <p style={{ fontSize: 16, marginBottom: 8, color: "var(--text-secondary)" }}>No saved jobs yet</p>
                  <Link href="/" style={{ color: "var(--accent)", textDecoration: "none", fontSize: 14 }}>Browse jobs →</Link>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {savedJobs.map(job => {
                    const [bg, fg] = getColor(job.company);
                    return (
                      <div key={job.id} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20, display: "flex", gap: 14, alignItems: "center" }}>
                        <div style={{ width: 44, height: 44, borderRadius: 10, background: bg, color: fg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, flexShrink: 0 }}>{job.logo}</div>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)", marginBottom: 2 }}>{job.title}</p>
                          <p style={{ fontSize: 13, color: "var(--text-secondary)" }}>{job.company}</p>
                          <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                            <span className="tag" style={{ fontSize: 11 }}><MapPin size={10} />{job.location}</span>
                            <span className="tag" style={{ fontSize: 11 }}><DollarSign size={10} />{job.salary}</span>
                          </div>
                        </div>
                        <Link href={`/?job=${job.id}`} style={{ textDecoration: "none" }}>
                          <button className="btn-primary" style={{ padding: "8px 14px", fontSize: 12 }}>View <ArrowRight size={12} /></button>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Settings */}
          {activeTab === "settings" && (
            <div className="fade-in">
              <h2 style={{ fontSize: 22, fontWeight: 800, color: "var(--text-primary)", marginBottom: 24 }}>Account Settings</h2>
              <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 24, marginBottom: 16 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: "var(--text-primary)" }}>Profile</h3>
                {[
                  { label: "Full Name", value: user.name },
                  { label: "Email", value: user.email },
                ].map(f => (
                  <div key={f.label} style={{ marginBottom: 16 }}>
                    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>{f.label}</label>
                    <input className="search-input" defaultValue={f.value} />
                  </div>
                ))}
                <button className="btn-primary" onClick={() => toast.success("✅ Settings saved!")}>Save Changes</button>
              </div>

              <div style={{ background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 16, padding: 24 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8, color: "var(--red)" }}>Danger Zone</h3>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 16 }}>Once you delete your account, there is no going back.</p>
                <button style={{ background: "var(--red)", color: "white", border: "none", borderRadius: 10, padding: "10px 20px", fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Delete Account</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
