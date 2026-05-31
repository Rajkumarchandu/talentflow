"use client";
import Link from "next/link";
import { Zap, Users, MapPin, Briefcase } from "lucide-react";
import { jobs } from "@/data/jobs";

const companies = Array.from(new Set(jobs.map(j => j.company))).map(name => {
  const companyJobs = jobs.filter(j => j.company === name);
  const job = companyJobs[0];
  return { name, logo: job.logo, description: job.companyDescription, size: job.companySize, location: job.location, openRoles: companyJobs.length, category: job.category };
});

const logoColors: [string,string][] = [["#6366f1","#e0e7ff"],["#f59e0b","#fef3c7"],["#10b981","#d1fae5"],["#ef4444","#fee2e2"],["#8b5cf6","#ede9fe"],["#06b6d4","#cffafe"],["#ec4899","#fce7f3"],["#f97316","#ffedd5"]];
const getColor = (c: string): [string,string] => logoColors[c.charCodeAt(0) % logoColors.length];

export default function CompaniesPage() {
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
          <h1 style={{ fontSize: 32, fontWeight: 800, color: "var(--text-primary)", marginBottom: 12 }}>Top Companies Hiring</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 16 }}>Explore {companies.length} companies actively hiring on TalentFlow.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
          {companies.map(company => {
            const [bg, fg] = getColor(company.name);
            return (
              <div key={company.name} className="job-card" style={{ cursor: "default" }}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 14 }}>
                  <div className="company-logo" style={{ background: bg, color: fg, width: 52, height: 52, fontSize: 20 }}>{company.logo}</div>
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>{company.name}</h3>
                    <div style={{ display: "flex", gap: 6 }}>
                      <span className="tag" style={{ fontSize: 11 }}><MapPin size={10} />{company.location.split(",")[0]}</span>
                      <span className="tag" style={{ fontSize: 11 }}><Users size={10} />{company.size}</span>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 16 }}>{company.description}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--accent)", fontWeight: 600 }}>
                    <Briefcase size={13} />{company.openRoles} open role{company.openRoles > 1 ? "s" : ""}
                  </span>
                  <Link href={`/?search=${encodeURIComponent(company.name)}`} style={{ textDecoration: "none" }}>
                    <button className="btn-primary" style={{ padding: "6px 14px", fontSize: 12 }}>View Jobs</button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
