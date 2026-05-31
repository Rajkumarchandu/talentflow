"use client";
import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";
import { jobs, categories, jobTypes, Job } from "@/data/jobs";
import {
  Search, MapPin, Clock, DollarSign, Bookmark, BookmarkCheck,
  Sparkles, X, Moon, Sun, Filter, Briefcase,
  TrendingUp, Users, Zap, Star, ArrowRight, Brain, FileText,
  MessageSquare, Target, AlertCircle, CheckCircle, ChevronDown,
  Building, Globe, LogOut, ChevronRight
} from "lucide-react";

const logoColors: [string, string][] = [
  ["#6366f1","#e0e7ff"],["#f59e0b","#fef3c7"],["#10b981","#d1fae5"],
  ["#ef4444","#fee2e2"],["#8b5cf6","#ede9fe"],["#06b6d4","#cffafe"],
  ["#ec4899","#fce7f3"],["#f97316","#ffedd5"]
];
function getLogoColor(company: string): [string,string] {
  return logoColors[company.charCodeAt(0) % logoColors.length];
}

type AIMode = "match"|"cover_letter"|"interview_prep"|"skill_gap"|"salary"|null;

export default function Home() {
  const router = useRouter();
  const [theme, setTheme] = useState("dark");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [salaryMin, setSalaryMin] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job|null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [aiMode, setAiMode] = useState<AIMode>(null);
  const [userSkills, setUserSkills] = useState("");
  const [userExperience, setUserExperience] = useState("");
  const [aiResult, setAiResult] = useState<any>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [activeTab, setActiveTab] = useState<"listings"|"saved">("listings");
  const [user, setUser] = useState<any>(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const s = localStorage.getItem("savedJobs");
    if (s) setSaved(JSON.parse(s));
    const u = localStorage.getItem("tf_user");
    if (u) {
      setUser(JSON.parse(u));
    } else {
      // Not logged in — redirect to sign in
      router.replace("/auth/signin");
      return;
    }
    setAuthChecked(true);
  }, []);

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const job = jobs.find(j => j.id === id);
    const isSavedNow = saved.includes(id);
    setSaved(prev => {
      const next = isSavedNow ? prev.filter(x => x !== id) : [...prev, id];
      localStorage.setItem("savedJobs", JSON.stringify(next));
      return next;
    });
    // Toast outside setSaved to avoid setState-during-render React error
    if (isSavedNow) {
      toast.info(`Removed ${job?.title} from saved`);
    } else {
      toast.success(`✅ Saved ${job?.title}!`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("tf_user");
    setUser(null);
    toast.success("👋 Signed out successfully!");
    setTimeout(() => router.push("/auth/signin"), 800);
  };

  const filtered = useMemo(() => {
    let list = activeTab === "saved" ? jobs.filter(j=>saved.includes(j.id)) : jobs;
    if (search) list = list.filter(j =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.skills.some(s=>s.toLowerCase().includes(search.toLowerCase()))
    );
    if (categoryFilter !== "All") list = list.filter(j=>j.category===categoryFilter);
    if (typeFilter !== "All") list = list.filter(j=>j.type===typeFilter);
    if (remoteOnly) list = list.filter(j=>j.remote);
    if (salaryMin > 0) list = list.filter(j=>j.salaryMin>=salaryMin);
    return list;
  }, [search, categoryFilter, typeFilter, remoteOnly, salaryMin, saved, activeTab]);

  const runAI = async (mode: AIMode) => {
    if (!selectedJob || !userSkills) return;
    setAiLoading(true);
    setAiError("");
    setAiResult(null);
    setAiMode(mode);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({type:mode, job:selectedJob, userSkills, userExperience}),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setAiResult(data.result);
      const labels: Record<string,string> = {match:"Match Score",cover_letter:"Cover Letter",interview_prep:"Interview Prep",skill_gap:"Skill Gap Analysis",salary:"Salary Prediction"};
      toast.success(`✨ ${labels[mode as string] || "AI"} ready!`);
    } catch(e:any) {
      setAiError(e.message||"AI request failed");
      toast.error("AI request failed. Check your API key.");
    } finally {
      setAiLoading(false);
    }
  };

  const scoreColor = (s:number) => s>=80?"var(--green)":s>=60?"var(--accent-2)":"var(--red)";

  const stats = {
    total: jobs.length,
    remote: jobs.filter(j=>j.remote).length,
    featured: jobs.filter(j=>j.featured).length,
    avgSalary: Math.round(jobs.reduce((a,j)=>a+(j.salaryMin+j.salaryMax)/2,0)/jobs.length/1000),
  };

  // Show loading spinner while checking auth
  if (!authChecked) {
    return (
      <div style={{minHeight:"100vh",background:"var(--bg)",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:16}}>
        <div style={{width:44,height:44,borderRadius:12,background:"var(--accent)",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <Zap size={22} color="white"/>
        </div>
        <p style={{color:"var(--text-muted)",fontSize:14,fontFamily:"Syne, sans-serif"}}>Loading TalentFlow...</p>
      </div>
    );
  }

  return (
    <div style={{minHeight:"100vh",background:"var(--bg)"}}>
      {/* Navbar */}
      <nav style={{borderBottom:"1px solid var(--border)",background:"var(--bg-card)",position:"sticky",top:0,zIndex:40,backdropFilter:"blur(12px)"}}>
        <div style={{maxWidth:1280,margin:"0 auto",padding:"0 24px",height:64,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <Link href="/" style={{textDecoration:"none",display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:36,height:36,borderRadius:10,background:"var(--accent)",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <Zap size={18} color="white"/>
            </div>
            <span style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:20,color:"var(--text-primary)"}}>
              Talent<span className="gradient-text">Flow</span>
            </span>
          </Link>

          <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
            <Link href="/trends" style={{textDecoration:"none"}}>
              <button style={{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",borderRadius:8,border:"1px solid var(--border)",background:"transparent",color:"var(--text-secondary)",fontSize:13,cursor:"pointer",fontFamily:"DM Sans, sans-serif",transition:"all 0.2s"}}
                onMouseOver={e=>(e.currentTarget.style.borderColor="var(--accent)")}
                onMouseOut={e=>(e.currentTarget.style.borderColor="var(--border)")}
              ><TrendingUp size={14}/>Market Trends</button>
            </Link>
            <Link href="/companies" style={{textDecoration:"none"}}>
              <button style={{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",borderRadius:8,border:"1px solid var(--border)",background:"transparent",color:"var(--text-secondary)",fontSize:13,cursor:"pointer",fontFamily:"DM Sans, sans-serif",transition:"all 0.2s"}}
                onMouseOver={e=>(e.currentTarget.style.borderColor="var(--accent)")}
                onMouseOut={e=>(e.currentTarget.style.borderColor="var(--border)")}
              ><Building size={14}/>Companies</button>
            </Link>
            <Link href="/post-job" style={{textDecoration:"none"}}>
              <button style={{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",borderRadius:8,border:"1px solid var(--border)",background:"transparent",color:"var(--text-secondary)",fontSize:13,cursor:"pointer",fontFamily:"DM Sans, sans-serif",transition:"all 0.2s"}}
                onMouseOver={e=>(e.currentTarget.style.borderColor="var(--accent)")}
                onMouseOut={e=>(e.currentTarget.style.borderColor="var(--border)")}
              ><Briefcase size={14}/>Post a Job</button>
            </Link>

            <button onClick={()=>setTheme(t=>t==="dark"?"light":"dark")} style={{width:36,height:36,borderRadius:10,border:"1px solid var(--border)",background:"var(--bg-card)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"var(--text-secondary)"}}>
              {theme==="dark"?<Sun size={16}/>:<Moon size={16}/>}
            </button>

            {user && (
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <Link href="/profile" style={{textDecoration:"none"}}>
                  <button style={{display:"flex",alignItems:"center",gap:8,padding:"6px 14px",borderRadius:10,border:"1px solid var(--border)",background:"var(--tag-bg)",color:"var(--text-primary)",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"Syne, sans-serif",transition:"all 0.2s"}}
                    onMouseOver={e=>(e.currentTarget.style.borderColor="var(--accent)")}
                    onMouseOut={e=>(e.currentTarget.style.borderColor="var(--border)")}
                  >
                    <div style={{width:24,height:24,borderRadius:"50%",background:"var(--accent)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"white"}}>{user.name?.[0]?.toUpperCase()}</div>
                    {user.name}
                  </button>
                </Link>
                <button onClick={handleLogout} title="Sign Out" style={{width:34,height:34,borderRadius:9,border:"1px solid var(--border)",background:"transparent",cursor:"pointer",color:"var(--text-muted)",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s"}}
                  onMouseOver={e=>(e.currentTarget.style.color="var(--red)")}
                  onMouseOut={e=>(e.currentTarget.style.color="var(--text-muted)")}
                ><LogOut size={14}/></button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div style={{background:"linear-gradient(180deg, rgba(99,102,241,0.06) 0%, transparent 100%)",borderBottom:"1px solid var(--border)",padding:"56px 24px 48px"}}>
        <div style={{maxWidth:1280,margin:"0 auto"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16}}>
            <div className="glow-dot"/>
            <span style={{fontSize:13,color:"var(--text-secondary)"}}>{stats.total} jobs live right now</span>
          </div>
          <h1 style={{fontSize:"clamp(36px, 5vw, 60px)",fontWeight:800,lineHeight:1.1,marginBottom:16,color:"var(--text-primary)"}}>
            Find Jobs That <span className="gradient-text">Actually Fit</span><br/>With AI Matching
          </h1>
          <p style={{fontSize:17,color:"var(--text-secondary)",maxWidth:540,marginBottom:36,lineHeight:1.6}}>
            AI-powered job matching, instant cover letters, interview prep & skill gap analysis — all in one place.
          </p>

          <div style={{display:"flex",gap:12,flexWrap:"wrap",maxWidth:800}}>
            <div style={{flex:1,minWidth:260,position:"relative"}}>
              <Search size={16} style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",color:"var(--text-muted)"}}/>
              <input className="search-input" style={{paddingLeft:42}} placeholder="Search jobs, companies, skills..." value={search} onChange={e=>setSearch(e.target.value)}/>
            </div>
            <select className="filter-select" value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)} style={{minWidth:150}}>
              <option value="All">All Categories</option>
              {categories.map(c=><option key={c}>{c}</option>)}
            </select>
            <button className="btn-primary" onClick={()=>setShowFilters(!showFilters)}>
              <Filter size={14}/> Filters {showFilters?<ChevronDown size={14}/>:<ChevronRight size={14}/>}
            </button>
          </div>

          {showFilters && (
            <div className="fade-in" style={{marginTop:16,display:"flex",gap:12,flexWrap:"wrap",alignItems:"center",padding:"16px",background:"var(--bg-card)",borderRadius:12,border:"1px solid var(--border)"}}>
              <select className="filter-select" value={typeFilter} onChange={e=>setTypeFilter(e.target.value)}>
                <option value="All">All Types</option>
                {jobTypes.map(t=><option key={t}>{t}</option>)}
              </select>
              <label style={{display:"flex",alignItems:"center",gap:8,color:"var(--text-secondary)",fontSize:14,cursor:"pointer"}}>
                <input type="checkbox" checked={remoteOnly} onChange={e=>setRemoteOnly(e.target.checked)} style={{accentColor:"var(--accent)"}}/>
                Remote Only
              </label>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{color:"var(--text-secondary)",fontSize:14}}>Min Salary:</span>
                <select className="filter-select" value={salaryMin} onChange={e=>setSalaryMin(Number(e.target.value))}>
                  <option value={0}>Any</option>
                  <option value={80000}>$80k+</option>
                  <option value={100000}>$100k+</option>
                  <option value={130000}>$130k+</option>
                  <option value={150000}>$150k+</option>
                  <option value={180000}>$180k+</option>
                </select>
              </div>
              <button className="btn-secondary" onClick={()=>{setCategoryFilter("All");setTypeFilter("All");setRemoteOnly(false);setSalaryMin(0);setSearch("");}} style={{fontSize:13,padding:"8px 14px"}}>
                <X size={14}/> Clear All
              </button>
            </div>
          )}

          <div style={{display:"flex",gap:24,marginTop:36,flexWrap:"wrap"}}>
            {[
              {label:"Total Jobs",value:stats.total,icon:<Briefcase size={14}/>},
              {label:"Remote Roles",value:stats.remote,icon:<Globe size={14}/>},
              {label:"Featured",value:stats.featured,icon:<Star size={14}/>},
              {label:"Avg Salary",value:`$${stats.avgSalary}k`,icon:<DollarSign size={14}/>},
            ].map(s=>(
              <div key={s.label} style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{color:"var(--accent)"}}>{s.icon}</span>
                <span style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:16,color:"var(--text-primary)"}}>{s.value}</span>
                <span style={{color:"var(--text-muted)",fontSize:13}}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{maxWidth:1280,margin:"0 auto",padding:"32px 24px"}}>
        <div style={{display:"flex",gap:4,marginBottom:24,background:"var(--bg-card)",padding:4,borderRadius:12,border:"1px solid var(--border)",width:"fit-content"}}>
          {[{id:"listings",label:`All Jobs (${jobs.length})`},{id:"saved",label:`Saved (${saved.length})`}].map(tab=>(
            <button key={tab.id} onClick={()=>setActiveTab(tab.id as any)} style={{padding:"8px 20px",borderRadius:8,border:"none",cursor:"pointer",fontFamily:"Syne, sans-serif",fontWeight:600,fontSize:14,background:activeTab===tab.id?"var(--accent)":"transparent",color:activeTab===tab.id?"white":"var(--text-secondary)",transition:"all 0.2s"}}>
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{display:"flex",gap:24,alignItems:"flex-start"}}>
          {/* Job list */}
          <div style={{flex:1,minWidth:0}}>
            <div style={{marginBottom:20}}>
              <p style={{color:"var(--text-secondary)",fontSize:14}}>
                Showing <strong style={{color:"var(--text-primary)"}}>{filtered.length}</strong> jobs
              </p>
            </div>

            {filtered.length===0 ? (
              <div style={{textAlign:"center",padding:"60px 20px",color:"var(--text-muted)"}}>
                <Briefcase size={40} style={{margin:"0 auto 16px",opacity:0.3}}/>
                <p style={{fontSize:16,marginBottom:8,color:"var(--text-secondary)"}}>No jobs found</p>
                <p style={{fontSize:14}}>Try adjusting your filters</p>
              </div>
            ) : (
              <div style={{display:"flex",flexDirection:"column",gap:12}}>
                {filtered.map((job,i)=>{
                  const [bg,fg]=getLogoColor(job.company);
                  const isSaved=saved.includes(job.id);
                  const isSelected=selectedJob?.id===job.id;
                  return (
                    <div key={job.id} className={`job-card${job.featured?" featured":""} fade-in`} style={{animationDelay:`${i*0.04}s`,outline:isSelected?"2px solid var(--accent)":"none",outlineOffset:2}} onClick={()=>{setSelectedJob(job);setAiResult(null);setAiMode(null);}}>
                      <div style={{display:"flex",gap:14,alignItems:"flex-start"}}>
                        <div className="company-logo" style={{background:bg,color:fg}}>{job.logo}</div>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8,marginBottom:6}}>
                            <div>
                              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:2}}>
                                <h3 style={{fontSize:16,fontWeight:700,color:"var(--text-primary)"}}>{job.title}</h3>
                                {job.featured&&<span className="tag amber"><Star size={10}/>Featured</span>}
                              </div>
                              <p style={{fontSize:14,color:"var(--text-secondary)"}}>{job.company}</p>
                            </div>
                            <button onClick={e=>toggleSave(job.id,e)} style={{background:"none",border:"none",cursor:"pointer",color:isSaved?"var(--accent)":"var(--text-muted)",flexShrink:0,padding:4}}>
                              {isSaved?<BookmarkCheck size={18}/>:<Bookmark size={18}/>}
                            </button>
                          </div>
                          <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:10}}>
                            <span className="tag"><MapPin size={11}/>{job.location}</span>
                            <span className="tag"><Clock size={11}/>{job.type}</span>
                            <span className="tag"><DollarSign size={11}/>{job.salary}</span>
                            {job.remote&&<span className="tag green"><Globe size={11}/>Remote</span>}
                          </div>
                          <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:10}}>
                            {job.skills.slice(0,4).map(s=><span key={s} className="tag accent" style={{fontSize:11}}>{s}</span>)}
                            {job.skills.length>4&&<span className="tag" style={{fontSize:11}}>+{job.skills.length-4}</span>}
                          </div>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                            <span style={{fontSize:12,color:"var(--text-muted)"}}>Posted {job.posted}</span>
                            <div style={{display:"flex",gap:8}}>
                              <button className="btn-secondary" style={{padding:"6px 12px",fontSize:12}} onClick={e=>{e.stopPropagation();toggleSave(job.id,e);}}>
                                {isSaved?<BookmarkCheck size={12}/>:<Bookmark size={12}/>}
                              </button>
                              <button className="btn-primary" style={{padding:"6px 14px",fontSize:12}} onClick={e=>{e.stopPropagation();router.push(`/apply?title=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}`);}}>
                                Apply Now <ArrowRight size={12}/>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Job detail panel */}
          {selectedJob && (
            <div style={{width:420,flexShrink:0,position:"sticky",top:84,maxHeight:"calc(100vh - 100px)",overflowY:"auto"}} className="fade-in">
              <div style={{background:"var(--bg-card)",border:"1px solid var(--border)",borderRadius:20,overflow:"hidden"}}>
                <div style={{padding:"24px 24px 20px",borderBottom:"1px solid var(--border)"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
                    <div style={{display:"flex",gap:12,alignItems:"center"}}>
                      {(()=>{const[bg,fg]=getLogoColor(selectedJob.company);return<div className="company-logo" style={{background:bg,color:fg,width:52,height:52,fontSize:20}}>{selectedJob.logo}</div>;})()}
                      <div>
                        <h2 style={{fontSize:18,fontWeight:700,color:"var(--text-primary)",marginBottom:2}}>{selectedJob.title}</h2>
                        <p style={{color:"var(--text-secondary)",fontSize:14}}>{selectedJob.company}</p>
                      </div>
                    </div>
                    <button onClick={()=>{setSelectedJob(null);setAiResult(null);}} style={{background:"none",border:"none",cursor:"pointer",color:"var(--text-muted)",padding:4}}><X size={18}/></button>
                  </div>
                  <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:16}}>
                    <span className="tag"><MapPin size={11}/>{selectedJob.location}</span>
                    <span className="tag"><Clock size={11}/>{selectedJob.type}</span>
                    <span className="tag"><DollarSign size={11}/>{selectedJob.salary}</span>
                    <span className="tag"><Users size={11}/>{selectedJob.companySize}</span>
                  </div>
                  <div style={{display:"flex",gap:8}}>
                    <button className="btn-primary" style={{flex:1,justifyContent:"center"}} onClick={()=>router.push(`/apply?title=${encodeURIComponent(selectedJob.title)}&company=${encodeURIComponent(selectedJob.company)}`)}>
                      Apply Now <ArrowRight size={14}/>
                    </button>
                    <button onClick={e=>toggleSave(selectedJob.id,e)} className="btn-secondary" style={{padding:"10px 14px"}}>
                      {saved.includes(selectedJob.id)?<BookmarkCheck size={16}/>:<Bookmark size={16}/>}
                    </button>
                  </div>
                </div>

                {/* AI Tools */}
                <div style={{padding:"20px 24px",borderBottom:"1px solid var(--border)"}}>
                  <p style={{fontSize:12,fontWeight:600,color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12,fontFamily:"Syne, sans-serif"}}>✦ AI Tools</p>
                  <input className="search-input" placeholder="Your skills (e.g. React, Python, 3 yrs exp...)" value={userSkills} onChange={e=>setUserSkills(e.target.value)} style={{marginBottom:8}}/>
                  <input className="search-input" placeholder="Your experience summary (optional)" value={userExperience} onChange={e=>setUserExperience(e.target.value)} style={{marginBottom:12}}/>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                    {([
                      {mode:"match" as AIMode,icon:<Target size={13}/>,label:"Match Score"},
                      {mode:"cover_letter" as AIMode,icon:<FileText size={13}/>,label:"Cover Letter"},
                      {mode:"interview_prep" as AIMode,icon:<MessageSquare size={13}/>,label:"Interview Prep"},
                      {mode:"skill_gap" as AIMode,icon:<Brain size={13}/>,label:"Skill Gap"},
                    ] as {mode:AIMode,icon:any,label:string}[]).map(({mode,icon,label})=>(
                      <button key={mode as string} onClick={()=>runAI(mode)} disabled={!userSkills||aiLoading} style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:"9px 12px",borderRadius:10,border:"1px solid",borderColor:aiMode===mode&&aiResult?"rgba(99,102,241,0.3)":"var(--border)",background:aiMode===mode&&aiResult?"var(--accent-glow)":"var(--tag-bg)",color:aiMode===mode&&aiResult?"var(--accent)":"var(--text-secondary)",fontSize:12,fontWeight:600,cursor:!userSkills||aiLoading?"not-allowed":"pointer",opacity:!userSkills||aiLoading?0.5:1,fontFamily:"Syne, sans-serif",transition:"all 0.2s"}}>
                        {icon}{label}
                      </button>
                    ))}
                  </div>
                  <button onClick={()=>runAI("salary")} disabled={!userSkills||aiLoading} style={{width:"100%",marginTop:8,display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:"9px",borderRadius:10,border:"1px solid",borderColor:aiMode==="salary"&&aiResult?"rgba(245,158,11,0.3)":"var(--border)",background:aiMode==="salary"&&aiResult?"rgba(245,158,11,0.1)":"var(--tag-bg)",color:aiMode==="salary"&&aiResult?"var(--accent-2)":"var(--text-secondary)",fontSize:12,fontWeight:600,cursor:!userSkills||aiLoading?"not-allowed":"pointer",opacity:!userSkills||aiLoading?0.5:1,fontFamily:"Syne, sans-serif"}}>
                    <DollarSign size={13}/>{aiLoading&&aiMode==="salary"?"Analyzing...":"Salary Predictor"}
                  </button>
                  {!userSkills&&<p style={{fontSize:11,color:"var(--text-muted)",marginTop:8,textAlign:"center"}}>Enter your skills above to use AI tools</p>}
                </div>

                {/* AI Result */}
                {(aiLoading||aiResult||aiError)&&(
                  <div style={{padding:"20px 24px",borderBottom:"1px solid var(--border)"}}>
                    {aiLoading&&(
                      <div style={{display:"flex",alignItems:"center",gap:10}}>
                        <Sparkles size={16} style={{color:"var(--accent)"}}/>
                        <span style={{color:"var(--text-secondary)",fontSize:14}}>AI is thinking...</span>
                        <div className="skeleton" style={{flex:1,height:14}}/>
                      </div>
                    )}
                    {aiError&&<div style={{display:"flex",gap:8,color:"var(--red)",fontSize:13}}><AlertCircle size={16}/>{aiError}</div>}
                    {aiResult&&!aiLoading&&(
                      <div className="ai-result fade-in">
                        <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:14}}>
                          <Sparkles size={14} style={{color:"var(--accent)"}}/>
                          <span style={{fontSize:12,fontWeight:700,color:"var(--accent)",fontFamily:"Syne, sans-serif",textTransform:"uppercase",letterSpacing:"0.08em"}}>AI {(aiMode||"").replace("_"," ")}</span>
                        </div>
                        {aiMode==="match"&&(
                          <div>
                            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                              <div style={{width:60,height:60,borderRadius:"50%",border:`3px solid ${scoreColor(aiResult.score)}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                                <span style={{fontSize:18,fontWeight:800,color:scoreColor(aiResult.score),fontFamily:"Syne, sans-serif"}}>{aiResult.score}</span>
                              </div>
                              <div>
                                <p style={{fontWeight:700,fontSize:15,color:"var(--text-primary)"}}>{aiResult.verdict}</p>
                                <p style={{fontSize:12,color:"var(--text-secondary)"}}>match score</p>
                              </div>
                            </div>
                            <p style={{fontSize:12,fontWeight:600,color:"var(--green)",marginBottom:6}}>✓ Strengths</p>
                            {aiResult.strengths?.map((s:string,i:number)=><p key={i} style={{fontSize:12,color:"var(--text-secondary)",marginBottom:3}}>• {s}</p>)}
                            {aiResult.gaps?.length>0&&<><p style={{fontSize:12,fontWeight:600,color:"var(--accent-2)",margin:"10px 0 6px"}}>⚠ Gaps</p>{aiResult.gaps?.map((g:string,i:number)=><p key={i} style={{fontSize:12,color:"var(--text-secondary)",marginBottom:3}}>• {g}</p>)}</>}
                            <div style={{background:"var(--tag-bg)",borderRadius:8,padding:"10px 12px",marginTop:10}}><p style={{fontSize:12,color:"var(--text-secondary)"}}>💡 {aiResult.tip}</p></div>
                          </div>
                        )}
                        {aiMode==="cover_letter"&&(
                          <div>
                            <div style={{background:"var(--tag-bg)",borderRadius:10,padding:14,marginBottom:10,maxHeight:260,overflowY:"auto"}}>
                              <p style={{fontSize:13,color:"var(--text-secondary)",lineHeight:1.7,whiteSpace:"pre-line"}}>{aiResult}</p>
                            </div>
                            <button className="btn-secondary" style={{width:"100%",justifyContent:"center",fontSize:12}} onClick={()=>navigator.clipboard.writeText(aiResult)}>Copy Cover Letter</button>
                          </div>
                        )}
                        {aiMode==="interview_prep"&&(
                          <div>
                            <p style={{fontSize:12,fontWeight:700,color:"var(--accent)",marginBottom:8,fontFamily:"Syne, sans-serif"}}>Technical Questions</p>
                            {aiResult.technical?.map((q:string,i:number)=><div key={i} style={{background:"var(--tag-bg)",borderRadius:8,padding:"8px 12px",marginBottom:6}}><p style={{fontSize:12,color:"var(--text-secondary)"}}>Q{i+1}. {q}</p></div>)}
                            <p style={{fontSize:12,fontWeight:700,color:"var(--accent-2)",margin:"12px 0 8px",fontFamily:"Syne, sans-serif"}}>Behavioral Questions</p>
                            {aiResult.behavioral?.map((q:string,i:number)=><div key={i} style={{background:"var(--tag-bg)",borderRadius:8,padding:"8px 12px",marginBottom:6}}><p style={{fontSize:12,color:"var(--text-secondary)"}}>Q{i+1}. {q}</p></div>)}
                            <p style={{fontSize:12,fontWeight:700,color:"var(--green)",margin:"12px 0 8px",fontFamily:"Syne, sans-serif"}}>Pro Tips</p>
                            {aiResult.tips?.map((t:string,i:number)=><p key={i} style={{fontSize:12,color:"var(--text-secondary)",marginBottom:4}}>• {t}</p>)}
                          </div>
                        )}
                        {aiMode==="skill_gap"&&(
                          <div>
                            <div style={{display:"flex",gap:10,marginBottom:14}}>
                              <div style={{flex:1,background:"rgba(16,185,129,0.08)",border:"1px solid rgba(16,185,129,0.2)",borderRadius:10,padding:12}}>
                                <p style={{fontSize:11,fontWeight:700,color:"var(--green)",marginBottom:8,fontFamily:"Syne, sans-serif"}}>YOU HAVE</p>
                                {aiResult.has?.map((s:string,i:number)=><p key={i} style={{fontSize:11,color:"var(--text-secondary)",marginBottom:3}}>✓ {s}</p>)}
                              </div>
                              <div style={{flex:1,background:"rgba(239,68,68,0.08)",border:"1px solid rgba(239,68,68,0.2)",borderRadius:10,padding:12}}>
                                <p style={{fontSize:11,fontWeight:700,color:"var(--red)",marginBottom:8,fontFamily:"Syne, sans-serif"}}>MISSING</p>
                                {aiResult.missing?.map((s:string,i:number)=><p key={i} style={{fontSize:11,color:"var(--text-secondary)",marginBottom:3}}>✗ {s}</p>)}
                              </div>
                            </div>
                            {aiResult.resources?.map((r:any,i:number)=><div key={i} style={{background:"var(--tag-bg)",borderRadius:8,padding:"8px 12px",marginBottom:6}}><p style={{fontSize:12,fontWeight:600,color:"var(--text-primary)"}}>{r.skill}</p><p style={{fontSize:11,color:"var(--text-secondary)"}}>{r.resource} · {r.time}</p></div>)}
                            {aiResult.readyIn&&<div style={{background:"var(--accent-glow)",borderRadius:8,padding:"10px 12px",marginTop:10}}><p style={{fontSize:12,color:"var(--accent)"}}>🎯 Ready in: <strong>{aiResult.readyIn}</strong></p></div>}
                          </div>
                        )}
                        {aiMode==="salary"&&(
                          <div>
                            <div style={{textAlign:"center",marginBottom:16}}>
                              <p style={{fontSize:28,fontWeight:800,color:"var(--accent-2)",fontFamily:"Syne, sans-serif"}}>{aiResult.estimate}</p>
                              <p style={{fontSize:13,color:"var(--text-secondary)"}}>Estimated for your profile</p>
                            </div>
                            {aiResult.factors?.map((f:string,i:number)=><p key={i} style={{fontSize:12,color:"var(--text-secondary)",marginBottom:4}}>• {f}</p>)}
                            <div style={{background:"rgba(245,158,11,0.1)",borderRadius:8,padding:"10px 12px",marginTop:10}}><p style={{fontSize:12,color:"var(--accent-2)"}}>💬 {aiResult.negotiationTip}</p></div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Job description */}
                <div style={{padding:"20px 24px"}}>
                  <h4 style={{fontSize:14,fontWeight:700,marginBottom:10,color:"var(--text-primary)"}}>About the Role</h4>
                  <p style={{fontSize:13,color:"var(--text-secondary)",lineHeight:1.7,marginBottom:16}}>{selectedJob.description}</p>
                  <h4 style={{fontSize:14,fontWeight:700,marginBottom:10,color:"var(--text-primary)"}}>Requirements</h4>
                  {selectedJob.requirements.map((r,i)=>(
                    <div key={i} style={{display:"flex",gap:8,marginBottom:6,alignItems:"flex-start"}}>
                      <CheckCircle size={13} style={{color:"var(--green)",flexShrink:0,marginTop:2}}/>
                      <p style={{fontSize:13,color:"var(--text-secondary)"}}>{r}</p>
                    </div>
                  ))}
                  <h4 style={{fontSize:14,fontWeight:700,margin:"16px 0 10px",color:"var(--text-primary)"}}>Benefits</h4>
                  <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                    {selectedJob.benefits.map(b=><span key={b} className="tag green" style={{fontSize:11}}>{b}</span>)}
                  </div>
                  <div style={{marginTop:20}}>
                    <button className="btn-primary" style={{width:"100%",justifyContent:"center"}} onClick={()=>router.push(`/apply?title=${encodeURIComponent(selectedJob.title)}&company=${encodeURIComponent(selectedJob.company)}`)}>
                      Apply for this Job <ArrowRight size={14}/>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer style={{borderTop:"1px solid var(--border)",padding:"40px 24px",marginTop:40}}>
        <div style={{maxWidth:1280,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:16}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:28,height:28,borderRadius:8,background:"var(--accent)",display:"flex",alignItems:"center",justifyContent:"center"}}><Zap size={13} color="white"/></div>
            <span style={{fontFamily:"Syne, sans-serif",fontWeight:700,color:"var(--text-primary)"}}>TalentFlow</span>
          </div>
          <div style={{display:"flex",gap:20}}>
            {["About","Blog","Privacy","Terms"].map(l=><span key={l} style={{fontSize:13,color:"var(--text-muted)",cursor:"pointer"}}>{l}</span>)}
          </div>
          <p style={{fontSize:12,color:"var(--text-muted)"}}>Built with Next.js + Claude AI</p>
        </div>
      </footer>
    </div>
  );
}
