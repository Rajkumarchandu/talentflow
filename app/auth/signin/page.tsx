"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";
import { Zap, Mail, Lock, Eye, EyeOff, GitBranch, Globe, ArrowRight } from "lucide-react";

// ─── Mock user database ───────────────────────────────────────────────
const MOCK_USERS = [
  { email: "demo@talentflow.com", password: "demo1234", name: "Demo User" },
  { email: "test@test.com", password: "test1234", name: "Test User" },
];

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const u = localStorage.getItem("tf_user");
    if (u) router.replace("/");
  }, []);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();

    // ── Validation ──
    if (!email) { toast.error("Please enter your email address"); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { toast.error("Please enter a valid email address"); return; }
    if (!password) { toast.error("Please enter your password"); return; }
    if (password.length < 6) { toast.error("Password must be at least 6 characters"); return; }

    setLoading(true);
    toast.info("Signing you in...", { autoClose: 1500 });

    await new Promise(r => setTimeout(r, 1200));

    // ── Auth check ──
    // Check mock DB first
    const mockUser = MOCK_USERS.find(u => u.email === email && u.password === password);
    // Also check registered users from localStorage
    const registeredRaw = localStorage.getItem("tf_registered_users");
    const registeredUsers = registeredRaw ? JSON.parse(registeredRaw) : [];
    const registeredUser = registeredUsers.find((u: any) => u.email === email && u.password === password);

    const foundUser = mockUser || registeredUser;

    if (!foundUser) {
      setLoading(false);
      // Specific error messages
      const emailExists = MOCK_USERS.find(u => u.email === email) || registeredUsers.find((u: any) => u.email === email);
      if (emailExists) {
        toast.error("❌ Incorrect password. Please try again.");
      } else {
        toast.error("❌ No account found with this email. Please register first.");
      }
      return;
    }

    // ── Success ──
    localStorage.setItem("tf_user", JSON.stringify({
      email: foundUser.email,
      name: foundUser.name,
      avatar: foundUser.name[0].toUpperCase(),
    }));

    setLoading(false);
    toast.success(`👋 Welcome back, ${foundUser.name.split(" ")[0]}!`);
    await new Promise(r => setTimeout(r, 800));
    router.push("/");
  };

  const handleSocialLogin = async (provider: string) => {
    toast.info(`Connecting to ${provider}...`, { autoClose: 1500 });
    await new Promise(r => setTimeout(r, 1200));
    const name = provider === "GitHub" ? "GitHub User" : "Google User";
    localStorage.setItem("tf_user", JSON.stringify({ email: `user@${provider.toLowerCase()}.com`, name, avatar: name[0] }));
    toast.success(`✅ Signed in with ${provider}!`);
    await new Promise(r => setTimeout(r, 600));
    router.push("/");
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 440 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Link href="/" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Zap size={20} color="white" />
            </div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, color: "var(--text-primary)" }}>TalentFlow</span>
          </Link>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "var(--text-primary)", marginBottom: 8 }}>Welcome back</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 15 }}>Sign in to access your saved jobs & AI tools</p>
        </div>

        {/* Demo credentials hint */}
        <div style={{ background: "var(--accent-glow)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 12, padding: "12px 16px", marginBottom: 24, textAlign: "center" }}>
          <p style={{ fontSize: 12, color: "var(--accent)", fontWeight: 600, marginBottom: 4 }}>✦ Demo Credentials</p>
          <p style={{ fontSize: 12, color: "var(--text-secondary)" }}>Email: <strong>demo@talentflow.com</strong> · Password: <strong>demo1234</strong></p>
        </div>

        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, padding: 32 }}>
          {/* Social */}
          <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
            {[{ icon: <GitBranch size={16} />, label: "GitHub" }, { icon: <Globe size={16} />, label: "Google" }].map(btn => (
              <button key={btn.label} onClick={() => handleSocialLogin(btn.label)}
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
            <span style={{ fontSize: 12, color: "var(--text-muted)", whiteSpace: "nowrap" }}>or continue with email</span>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          </div>

          <form onSubmit={handleSignIn}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, fontFamily: "Syne, sans-serif" }}>Email</label>
              <div style={{ position: "relative" }}>
                <Mail size={15} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                <input className="search-input" style={{ paddingLeft: 42 }} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", fontFamily: "Syne, sans-serif" }}>Password</label>
                <span style={{ fontSize: 12, color: "var(--accent)", cursor: "pointer" }} onClick={() => toast.info("Password reset — coming soon!")}>Forgot password?</span>
              </div>
              <div style={{ position: "relative" }}>
                <Lock size={15} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                <input className="search-input" style={{ paddingLeft: 42, paddingRight: 42 }} type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: 15 }} disabled={loading}>
              {loading ? "Signing in..." : <><span>Sign In</span><ArrowRight size={15} /></>}
            </button>
          </form>
        </div>

        <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "var(--text-secondary)" }}>
          Don't have an account?{" "}
          <Link href="/auth/register" style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "none" }}>Create one free</Link>
        </p>
      </div>
    </div>
  );
}
