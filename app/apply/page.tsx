"use client";
import { toast } from "react-toastify";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Zap, ArrowLeft, Upload, CheckCircle, User, Mail, Phone, Globe, FileText, Sparkles } from "lucide-react";
import { Suspense } from "react";

function ApplyForm() {
  const router = useRouter();
  const params = useSearchParams();
  const jobTitle = params.get("title") || "Software Engineer";
  const company = params.get("company") || "Company";

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", linkedin: "", portfolio: "",
    coverLetter: "", experience: "", whyUs: "", salary: "",
  });

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    setLoading(true);
    toast.info("Submitting your application...", { autoClose: 2000 });
    await new Promise(r => setTimeout(r, 2000));
    setLoading(false);
    setSubmitted(true);
    toast.success("🎉 Application submitted successfully!");
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "60px 20px" }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(16,185,129,0.1)", border: "2px solid var(--green)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
          <CheckCircle size={36} style={{ color: "var(--green)" }} />
        </div>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: "var(--text-primary)", marginBottom: 12 }}>Application Submitted!</h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: 8, fontSize: 16 }}>Your application for <strong style={{ color: "var(--text-primary)" }}>{jobTitle}</strong> at <strong style={{ color: "var(--accent)" }}>{company}</strong> has been sent.</p>
        <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 32 }}>You'll receive a confirmation email shortly. The team typically responds within 5-7 business days.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => router.push("/")}>Browse More Jobs</button>
          <button className="btn-secondary" onClick={() => router.push("/profile")}>View Applications</button>
        </div>
      </div>
    );
  }

  const steps = ["Personal Info", "Experience", "Cover Letter", "Review"];

  return (
    <div>
      {/* Progress */}
      <div style={{ display: "flex", gap: 0, marginBottom: 32 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, position: "relative" }}>
            {i > 0 && <div style={{ position: "absolute", top: 14, right: "50%", width: "100%", height: 2, background: i <= step - 1 ? "var(--accent)" : "var(--border)", zIndex: 0 }} />}
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: i < step ? "var(--accent)" : i === step - 1 ? "var(--accent)" : "var(--tag-bg)", border: `2px solid ${i < step || i === step - 1 ? "var(--accent)" : "var(--border)"}`, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, fontSize: 12, fontWeight: 700, color: i < step || i === step - 1 ? "white" : "var(--text-muted)", fontFamily: "Syne, sans-serif" }}>
              {i < step - 1 ? "✓" : i + 1}
            </div>
            <span style={{ fontSize: 11, color: i === step - 1 ? "var(--accent)" : "var(--text-muted)", fontWeight: 600, fontFamily: "Syne, sans-serif", textAlign: "center" }}>{s}</span>
          </div>
        ))}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className="fade-in">
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: "var(--text-primary)" }}>Personal Information</h3>
          {[
            { key: "name", label: "Full Name", icon: <User size={14} />, placeholder: "John Doe", type: "text" },
            { key: "email", label: "Email Address", icon: <Mail size={14} />, placeholder: "john@example.com", type: "email" },
            { key: "phone", label: "Phone Number", icon: <Phone size={14} />, placeholder: "+1 (555) 000-0000", type: "tel" },
            { key: "linkedin", label: "LinkedIn URL", icon: <Globe size={14} />, placeholder: "linkedin.com/in/yourname", type: "url" },
            { key: "portfolio", label: "Portfolio / GitHub", icon: <Globe size={14} />, placeholder: "github.com/yourname", type: "url" },
          ].map(field => (
            <div key={field.key} style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>{field.label}</label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>{field.icon}</span>
                <input className="search-input" style={{ paddingLeft: 42 }} type={field.type} placeholder={field.placeholder} value={(form as any)[field.key]} onChange={e => update(field.key, e.target.value)} />
              </div>
            </div>
          ))}

          {/* Resume upload */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Resume / CV</label>
            <div style={{ border: "2px dashed var(--border)", borderRadius: 12, padding: "28px", textAlign: "center", cursor: "pointer", transition: "border-color 0.2s" }}
              onMouseOver={e => (e.currentTarget.style.borderColor = "var(--accent)")}
              onMouseOut={e => (e.currentTarget.style.borderColor = "var(--border)")}
            >
              <Upload size={24} style={{ color: "var(--text-muted)", margin: "0 auto 8px" }} />
              <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 4 }}>Drop your resume here or <span style={{ color: "var(--accent)" }}>browse</span></p>
              <p style={{ color: "var(--text-muted)", fontSize: 12 }}>PDF, DOC up to 5MB</p>
            </div>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="fade-in">
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: "var(--text-primary)" }}>Experience & Details</h3>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Years of Experience</label>
            <select className="filter-select" style={{ width: "100%" }} value={form.experience} onChange={e => update("experience", e.target.value)}>
              <option value="">Select experience level</option>
              <option>Less than 1 year</option>
              <option>1-2 years</option>
              <option>3-5 years</option>
              <option>5-8 years</option>
              <option>8+ years</option>
            </select>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Expected Salary</label>
            <select className="filter-select" style={{ width: "100%" }} value={form.salary} onChange={e => update("salary", e.target.value)}>
              <option value="">Select salary range</option>
              <option>$60k - $80k</option>
              <option>$80k - $100k</option>
              <option>$100k - $130k</option>
              <option>$130k - $160k</option>
              <option>$160k - $200k</option>
              <option>$200k+</option>
            </select>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Why do you want to join {company}?</label>
            <textarea className="search-input" style={{ minHeight: 120, resize: "vertical" }} placeholder={`What excites you about working at ${company}?`} value={form.whyUs} onChange={e => update("whyUs", e.target.value)} />
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="fade-in">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)" }}>Cover Letter</h3>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--accent)" }}>
              <Sparkles size={13} />
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 600 }}>AI Generated</span>
            </div>
          </div>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 16 }}>Your cover letter has been pre-filled. Edit it to make it more personal.</p>
          <textarea
            className="search-input"
            style={{ minHeight: 280, resize: "vertical", lineHeight: 1.7, fontSize: 13 }}
            placeholder="Write your cover letter here, or use the AI Cover Letter generator on the job page first and paste it here..."
            value={form.coverLetter}
            onChange={e => update("coverLetter", e.target.value)}
          />
        </div>
      )}

      {/* Step 4 - Review */}
      {step === 4 && (
        <div className="fade-in">
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: "var(--text-primary)" }}>Review Your Application</h3>
          <div style={{ background: "var(--tag-bg)", borderRadius: 14, padding: 20, marginBottom: 20 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)", marginBottom: 16, fontFamily: "Syne, sans-serif" }}>APPLYING FOR</p>
            <p style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>{jobTitle}</p>
            <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>{company}</p>
          </div>
          {[
            { label: "Name", value: form.name || "—" },
            { label: "Email", value: form.email || "—" },
            { label: "Phone", value: form.phone || "—" },
            { label: "Experience", value: form.experience || "—" },
            { label: "Expected Salary", value: form.salary || "—" },
          ].map(row => (
            <div key={row.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{row.label}</span>
              <span style={{ fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>{row.value}</span>
            </div>
          ))}
          <div style={{ marginTop: 20, padding: 16, background: "var(--accent-glow)", borderRadius: 12, border: "1px solid rgba(99,102,241,0.2)" }}>
            <p style={{ fontSize: 13, color: "var(--accent)" }}>✦ By submitting you confirm all information is accurate and agree to our terms.</p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28, paddingTop: 20, borderTop: "1px solid var(--border)" }}>
        <button className="btn-secondary" onClick={() => step > 1 ? setStep(s => s - 1) : router.back()} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <ArrowLeft size={14} /> {step === 1 ? "Back to Jobs" : "Previous"}
        </button>
        {step < 4 ? (
          <button className="btn-primary" onClick={() => setStep(s => s + 1)}>
            Continue <ArrowLeft size={14} style={{ transform: "rotate(180deg)" }} />
          </button>
        ) : (
          <button className="btn-primary" onClick={handleSubmit} disabled={loading} style={{ minWidth: 140, justifyContent: "center" }}>
            {loading ? "Submitting..." : "Submit Application ✦"}
          </button>
        )}
      </div>
    </div>
  );
}

export default function ApplyPage() {
  const searchParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", padding: "40px 24px" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <Link href="/" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Zap size={15} color="white" />
          </div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>TalentFlow</span>
        </Link>
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, padding: 32 }}>
          <Suspense fallback={<div style={{ color: "var(--text-muted)" }}>Loading...</div>}>
            <ApplyForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
