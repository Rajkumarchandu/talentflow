"use client";
import Link from "next/link";
import { Zap, TrendingUp, ArrowUp, ArrowDown, Minus } from "lucide-react";

const trendData = [
  { skill: "AI/ML", demand: 98, change: +34, trend: "up" },
  { skill: "React", demand: 92, change: +8, trend: "up" },
  { skill: "TypeScript", demand: 89, change: +15, trend: "up" },
  { skill: "Rust", demand: 72, change: +28, trend: "up" },
  { skill: "Next.js", demand: 85, change: +22, trend: "up" },
  { skill: "Python", demand: 95, change: +10, trend: "up" },
  { skill: "Go", demand: 75, change: +12, trend: "up" },
  { skill: "Kubernetes", demand: 80, change: +5, trend: "up" },
  { skill: "Java", demand: 70, change: -5, trend: "down" },
  { skill: "PHP", demand: 45, change: -12, trend: "down" },
  { skill: "Angular", demand: 60, change: -3, trend: "down" },
  { skill: "Ruby", demand: 40, change: -8, trend: "down" },
];

const salaryByRole = [
  { role: "AI/ML Engineer", avg: 230, min: 180, max: 280 },
  { role: "Platform Engineer", avg: 210, min: 170, max: 280 },
  { role: "Security Engineer", avg: 185, min: 150, max: 230 },
  { role: "Senior Frontend", avg: 175, min: 140, max: 220 },
  { role: "DevOps Engineer", avg: 160, min: 130, max: 200 },
  { role: "Full Stack Engineer", avg: 155, min: 120, max: 195 },
  { role: "Data Scientist", avg: 165, min: 130, max: 210 },
  { role: "Product Manager", avg: 145, min: 110, max: 185 },
];

export default function TrendsPage() {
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

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <TrendingUp size={24} style={{ color: "var(--accent)" }} />
            <h1 style={{ fontSize: 32, fontWeight: 800, color: "var(--text-primary)" }}>Market Trends</h1>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: 16 }}>Real-time insights on skill demand, salaries, and hiring trends in tech.</p>
        </div>

        {/* Top skills */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, marginBottom: 40 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, padding: 28 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24, color: "var(--text-primary)" }}>Skill Demand Index</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {trendData.sort((a, b) => b.demand - a.demand).map(item => (
                <div key={item.skill}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{item.skill}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 12, color: item.trend === "up" ? "var(--green)" : "var(--red)", display: "flex", alignItems: "center", gap: 3 }}>
                        {item.trend === "up" ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
                        {Math.abs(item.change)}%
                      </span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text-secondary)" }}>{item.demand}</span>
                    </div>
                  </div>
                  <div style={{ height: 6, background: "var(--border)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${item.demand}%`, background: `linear-gradient(90deg, var(--accent), var(--accent-2))`, borderRadius: 3, transition: "width 0.8s ease" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, padding: 28 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24, color: "var(--text-primary)" }}>Average Salaries by Role</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {salaryByRole.map(item => (
                <div key={item.role}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{item.role}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "var(--accent-2)" }}>${item.avg}k avg</span>
                  </div>
                  <div style={{ height: 6, background: "var(--border)", borderRadius: 3, position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", left: `${(item.min / 300) * 100}%`, width: `${((item.max - item.min) / 300) * 100}%`, height: "100%", background: "var(--accent-2)", opacity: 0.4, borderRadius: 3 }} />
                    <div style={{ position: "absolute", left: `${(item.avg / 300) * 100}%`, width: 3, height: "100%", background: "var(--accent-2)", borderRadius: 3 }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
                    <span style={{ fontSize: 10, color: "var(--text-muted)" }}>${item.min}k</span>
                    <span style={{ fontSize: 10, color: "var(--text-muted)" }}>${item.max}k</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          {[
            { label: "Fastest Growing Skill", value: "AI/ML", sub: "+34% YoY", color: "var(--accent)" },
            { label: "Highest Paying Role", value: "Platform Eng", sub: "$280k max", color: "var(--accent-2)" },
            { label: "Most Remote-Friendly", value: "DevOps", sub: "78% remote", color: "var(--green)" },
            { label: "Most In-Demand", value: "Python", sub: "95/100 index", color: "var(--text-secondary)" },
          ].map(stat => (
            <div key={stat.label} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
              <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8, fontFamily: "Syne, sans-serif", textTransform: "uppercase", letterSpacing: "0.08em" }}>{stat.label}</p>
              <p style={{ fontSize: 22, fontWeight: 800, color: stat.color, fontFamily: "Syne, sans-serif", marginBottom: 4 }}>{stat.value}</p>
              <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
