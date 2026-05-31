"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";
import { Zap, Mail, Lock, Eye, EyeOff, User, GitBranch, Globe, ArrowRight, CheckCircle } from "lucide-react";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const u = localStorage.getItem("tf_user");
    if (u) router.replace("/");
  }, []);

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const passwordChecks = [
    { label: "At least 8 characters", ok: form.password.length >= 8 },
    { label: "Contains a number", ok: /\d/.test(form.password) },
    { label: "Passwords match", ok: form.password === form.confirm && form.confirm.length > 0 },
  ];

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    // ── Validation with toasts ──
    if (!form.name.trim()) { toast.error("Please enter your full name"); return; }
    if (form.name.trim().length < 2) { toast.error("Name must be at least 2 characters"); return; }
    if (!form.email) { toast.error("Please enter your email address"); return; }
    if (!/\S+@\S+\.\S+/.test(form.email)) { toast.error("Please enter a valid email address"); return; }
    if (!form.password) { toast.error("Please enter a password"); return; }
    if (form.password.length < 8) { toast.error("Password must be at least 8 characters"); return; }
    if (!/\d/.test(form.password)) { toast.error("Password must contain at least one number"); return; }
    if (form.password !== form.confirm) { toast.error("Passwords do not match"); return; }

    setLoading(true);

    // ── Check if email already exists ──
    const registeredRaw = localStorage.getItem("tf_registered_users");
    const registeredUsers = registeredRaw ? JSON.parse(registeredRaw) : [];
    const alreadyExists = registeredUsers.find((u: any) => u.email === form.email);
    const isMockUser = ["demo@talentflow.com", "test@test.com"].includes(form.email);

    if (alreadyExists || isMockUser) {
      setLoading(false);
      toast.error("❌ An account with this email already exists. Please sign in.");
      return;
    }

    toast.info("Creating your account...", { autoClose: 1500 });
    await new Promise(r => setTimeout(r, 1400));

    // ── Save new user to localStorage "DB" ──
    const newUser = { email: form.email, password: form.password, name: form.name.trim() };
    registeredUsers.push(newUser);
    localStorage.setItem("tf_registered_users", JSON.stringify(registeredUsers));

    // ── Auto login ──
    localStorage.setItem("tf_user", JSON.stringify({
      email: newUser.email,
      name: newUser.name,
      avatar: newUser.name[0].toUpperCase(),
    }));

    setLoading(false);
    toast.success(`🎉 Account created! Welcome to TalentFlow, ${newUser.name.split(" ")[0]}!`);
    await new Promise(r => setTimeout(r, 900));
    router.push("/");
  };

  const handleSocialRegister = async (provider: string) => {
    toast.info(`Connecting to ${provider}...`, { autoClose: 1500 });
    await new Promise(r => setTimeout(r, 1200));
    const name = provider === "GitHub" ? "GitHub User" : "Google User";
    localStorage.setItem("tf_user", JSON.stringify({ email: `user@${provider.toLowerCase()}.com`, name, avatar: name[0] }));
    toast.success(`✅ Registered with ${provider}!`);
    await new Promise(r => setTimeout(r, 600));
    router.push("/");
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 460 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Link href="/" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Zap size={20} color="white" />
            </div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, color: "var(--text-primary)" }}>TalentFlow</span>
          </Link>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "var(--text-primary)", marginBottom: 8 }}>Create your account</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 15 }}>Join thousands of job seekers using AI to land their dream job</p>
        </div>

        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, padding: 32 }}>
          {/* Social */}
          <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
            {[{ icon: <GitBranch size={16} />, label: "GitHub" }, { icon: <Globe size={16} />, label: "Google" }].map(btn => (
              <button key={btn.label} onClick={() => handleSocialRegister(btn.label)}
                style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "11px", borderRadius: 10, border: "1px solid var(--border)", background: "var(--tag-bg)", color: "var(--text-primary)", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "Syne, sans-serif", transition: "all 0.2s" }}
                onMouseOver={e => (e.currentTarget.style.borderColor = "var(--accent)")}
                onMouseOut={e => (e.currentTarget.style.borderColor = "var(--border)")}
              >
                {btn.icon} {btn.label}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>or register with email</span>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          </div>

          <form onSubmit={handleRegister}>
            {[
              { key: "name", label: "Full Name", icon: <User size={15} />, type: "text", placeholder: "John Doe" },
              { key: "email", label: "Email", icon: <Mail size={15} />, type: "email", placeholder: "you@example.com" },
            ].map(field => (
              <div key={field.key} style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>{field.label}</label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>{field.icon}</span>
                  <input className="search-input" style={{ paddingLeft: 42 }} type={field.type} placeholder={field.placeholder} value={(form as any)[field.key]} onChange={e => update(field.key, e.target.value)} />
                </div>
              </div>
            ))}

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={15} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                <input className="search-input" style={{ paddingLeft: 42, paddingRight: 42 }} type={showPassword ? "text" : "password"} placeholder="Min. 8 characters + a number" value={form.password} onChange={e => update("password", e.target.value)} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Confirm Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={15} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                <input className="search-input" style={{ paddingLeft: 42 }} type="password" placeholder="Repeat your password" value={form.confirm} onChange={e => update("confirm", e.target.value)} />
              </div>
            </div>

            {/* Live password checks */}
            {form.password.length > 0 && (
              <div style={{ marginBottom: 20, display: "flex", flexDirection: "column", gap: 6, padding: "12px", background: "var(--tag-bg)", borderRadius: 10 }}>
                {passwordChecks.map(check => (
                  <div key={check.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <CheckCircle size={13} style={{ color: check.ok ? "var(--green)" : "var(--text-muted)", transition: "color 0.2s" }} />
                    <span style={{ fontSize: 12, color: check.ok ? "var(--green)" : "var(--text-muted)", transition: "color 0.2s" }}>{check.label}</span>
                  </div>
                ))}
              </div>
            )}

            <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: 15 }} disabled={loading}>
              {loading ? "Creating account..." : <><span>Create Account</span><ArrowRight size={15} /></>}
            </button>

            <p style={{ textAlign: "center", marginTop: 16, fontSize: 12, color: "var(--text-muted)", lineHeight: 1.6 }}>
              By creating an account you agree to our{" "}
              <span style={{ color: "var(--accent)", cursor: "pointer" }} onClick={() => toast.info("Terms of Service — coming soon!")}>Terms of Service</span> and{" "}
              <span style={{ color: "var(--accent)", cursor: "pointer" }} onClick={() => toast.info("Privacy Policy — coming soon!")}>Privacy Policy</span>
            </p>
          </form>
        </div>

        <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "var(--text-secondary)" }}>
          Already have an account?{" "}
          <Link href="/auth/signin" style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "none" }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
