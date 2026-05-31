"use client";
import { toast } from "react-toastify";
import { useState } from "react";
import Link from "next/link";
import { Zap, CheckCircle, Briefcase, DollarSign, MapPin, Users } from "lucide-react";

export default function PostJobPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "", company: "", location: "", type: "Full-time", category: "Engineering",
    salaryMin: "", salaryMax: "", description: "", requirements: "", skills: "",
    benefits: "", companyDescription: "", experience: "Mid-level (3-5 years)", remote: false,
  });
  const update = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    setLoading(true);
    toast.info("Publishing your job listing...", { autoClose: 1800 });
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
    toast.success("🚀 Job posted successfully!");
  };

  if (submitted) return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(16,185,129,0.1)", border: "2px solid var(--green)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
          <CheckCircle size={36} style={{ color: "var(--green)" }} />
        </div>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: "var(--text-primary)", marginBottom: 12 }}>Job Posted! 🎉</h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: 32 }}>Your job listing for <strong style={{ color: "var(--text-primary)" }}>{form.title}</strong> at <strong style={{ color: "var(--accent)" }}>{form.company}</strong> is now live and will start appearing to candidates shortly.</p>
        <Link href="/" style={{ textDecoration: "none" }}>
          <button className="btn-primary">View Job Board</button>
        </Link>
      </div>
    </div>
  );

  const steps = ["Job Details", "Requirements", "Company Info", "Preview"];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <nav style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-card)", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Zap size={15} color="white" />
          </div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>TalentFlow</span>
        </Link>
        <Link href="/" style={{ textDecoration: "none" }}>
          <button className="btn-secondary" style={{ fontSize: 13, padding: "7px 14px" }}>← Back to Jobs</button>
        </Link>
      </nav>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 24px" }}>
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "var(--text-primary)", marginBottom: 8 }}>Post a Job</h1>
          <p style={{ color: "var(--text-secondary)" }}>Reach thousands of qualified candidates on TalentFlow.</p>
        </div>

        {/* Progress */}
        <div style={{ display: "flex", gap: 0, marginBottom: 36 }}>
          {steps.map((s, i) => (
            <div key={s} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, position: "relative" }}>
              {i > 0 && <div style={{ position: "absolute", top: 14, right: "50%", width: "100%", height: 2, background: i <= step - 1 ? "var(--accent)" : "var(--border)", zIndex: 0 }} />}
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: i < step ? "var(--accent)" : i === step - 1 ? "var(--accent)" : "var(--tag-bg)", border: `2px solid ${i <= step - 1 ? "var(--accent)" : "var(--border)"}`, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, fontSize: 12, fontWeight: 700, color: i <= step - 1 ? "white" : "var(--text-muted)", fontFamily: "Syne, sans-serif" }}>
                {i < step - 1 ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: 11, color: i === step - 1 ? "var(--accent)" : "var(--text-muted)", fontWeight: 600, fontFamily: "Syne, sans-serif" }}>{s}</span>
            </div>
          ))}
        </div>

        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, padding: 32 }}>
          {/* Step 1 */}
          {step === 1 && (
            <div className="fade-in">
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: "var(--text-primary)" }}>Job Details</h3>
              {[
                { key: "title", label: "Job Title", placeholder: "e.g. Senior Frontend Engineer" },
                { key: "company", label: "Company Name", placeholder: "e.g. Acme Corp" },
                { key: "location", label: "Location", placeholder: "e.g. San Francisco, CA or Remote" },
              ].map(f => (
                <div key={f.key} style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>{f.label}</label>
                  <input className="search-input" placeholder={f.placeholder} value={(form as any)[f.key]} onChange={e => update(f.key, e.target.value)} />
                </div>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Job Type</label>
                  <select className="filter-select" style={{ width: "100%" }} value={form.type} onChange={e => update("type", e.target.value)}>
                    {["Full-time", "Part-time", "Contract", "Remote", "Internship"].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Category</label>
                  <select className="filter-select" style={{ width: "100%" }} value={form.category} onChange={e => update("category", e.target.value)}>
                    {["Engineering", "Design", "AI/ML", "Data", "DevOps", "Mobile", "Security", "Marketing", "Product", "Web3", "Writing"].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Min Salary ($)</label>
                  <input className="search-input" type="number" placeholder="80000" value={form.salaryMin} onChange={e => update("salaryMin", e.target.value)} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Max Salary ($)</label>
                  <input className="search-input" type="number" placeholder="120000" value={form.salaryMax} onChange={e => update("salaryMax", e.target.value)} />
                </div>
              </div>
              <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", marginBottom: 16 }}>
                <input type="checkbox" checked={form.remote} onChange={e => update("remote", e.target.checked)} style={{ accentColor: "var(--accent)", width: 16, height: 16 }} />
                <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>This is a remote-friendly role</span>
              </label>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Job Description</label>
                <textarea className="search-input" style={{ minHeight: 140, resize: "vertical" }} placeholder="Describe the role, team, and what the candidate will work on..." value={form.description} onChange={e => update("description", e.target.value)} />
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="fade-in">
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: "var(--text-primary)" }}>Requirements & Skills</h3>
              {[
                { key: "requirements", label: "Requirements", placeholder: "One requirement per line\ne.g. 5+ years React experience\nTypeScript proficiency" },
                { key: "skills", label: "Required Skills (comma separated)", placeholder: "React, TypeScript, GraphQL, Node.js" },
                { key: "benefits", label: "Benefits (comma separated)", placeholder: "Health insurance, 401k, Remote work, Stock options" },
              ].map(f => (
                <div key={f.key} style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>{f.label}</label>
                  <textarea className="search-input" style={{ minHeight: f.key === "requirements" ? 140 : 80, resize: "vertical" }} placeholder={f.placeholder} value={(form as any)[f.key]} onChange={e => update(f.key, e.target.value)} />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Experience Level</label>
                <select className="filter-select" style={{ width: "100%" }} value={form.experience} onChange={e => update("experience", e.target.value)}>
                  {["Intern (0-1 years)", "Junior (1-3 years)", "Mid-level (3-5 years)", "Senior (5+ years)"].map(e => <option key={e}>{e}</option>)}
                </select>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="fade-in">
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: "var(--text-primary)" }}>Company Information</h3>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Company Description</label>
                <textarea className="search-input" style={{ minHeight: 120, resize: "vertical" }} placeholder="Brief description of your company, mission, and culture..." value={form.companyDescription} onChange={e => update("companyDescription", e.target.value)} />
              </div>
            </div>
          )}

          {/* Step 4 - Preview */}
          {step === 4 && (
            <div className="fade-in">
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: "var(--text-primary)" }}>Preview & Submit</h3>
              <div style={{ background: "var(--tag-bg)", borderRadius: 14, padding: 20, marginBottom: 20 }}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--accent)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, fontFamily: "Syne, sans-serif" }}>{form.company?.[0] || "?"}</div>
                  <div>
                    <h4 style={{ fontSize: 17, fontWeight: 700, color: "var(--text-primary)", marginBottom: 2 }}>{form.title || "Job Title"}</h4>
                    <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>{form.company || "Company"}</p>
                  </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  <span className="tag"><MapPin size={11} />{form.location || "Location"}</span>
                  <span className="tag"><Briefcase size={11} />{form.type}</span>
                  {form.salaryMin && form.salaryMax && <span className="tag"><DollarSign size={11} />${Math.round(Number(form.salaryMin)/1000)}k - ${Math.round(Number(form.salaryMax)/1000)}k</span>}
                  {form.remote && <span className="tag green">Remote</span>}
                </div>
              </div>
              <div style={{ background: "var(--accent-glow)", borderRadius: 12, padding: 16, border: "1px solid rgba(99,102,241,0.2)" }}>
                <p style={{ fontSize: 13, color: "var(--accent)" }}>✦ Your job listing will go live immediately after submission and will be visible to all candidates on TalentFlow.</p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28, paddingTop: 20, borderTop: "1px solid var(--border)" }}>
            <button className="btn-secondary" onClick={() => step > 1 ? setStep(s => s - 1) : null} style={{ opacity: step === 1 ? 0 : 1 }}>← Previous</button>
            {step < 4 ? (
              <button className="btn-primary" onClick={() => setStep(s => s + 1)}>Continue →</button>
            ) : (
              <button className="btn-primary" onClick={handleSubmit} disabled={loading} style={{ minWidth: 160, justifyContent: "center" }}>
                {loading ? "Publishing..." : "Publish Job ✦"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
