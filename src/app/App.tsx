import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { toast, Toaster } from "sonner";
import {
  Github, Linkedin, Mail, Download, ExternalLink,
  Menu, X, Send, ArrowUp, Award, Terminal,
  Code2, Brain, Database, Wrench, Globe, Cpu, BookOpen,
  ChevronRight, MessageSquare, Zap, User, Phone,
  Shield, CheckCircle, ZoomIn, Loader2, BadgeCheck,
  Sparkles, Clock, Target, Rocket, Star
} from "lucide-react";
import certImg from "../imports/ambarish_certificate.png";

// ─── Personal Info ────────────────────────────────────────────────────────────
const GITHUB_URL    = "https://github.com/codeambarish-hash";
const LINKEDIN_URL  = "https://linkedin.com/in/ambarish-sj";
const EMAIL         = "ambarish197417@gmail.com";          // ← update with real email
const PHONE         = "+91 6369167819";               // ← update with real phone
const RESUME_URL    = "/resume.pdf";                   // ← update with real resume

// ─── Global Styles ───────────────────────────────────────────────────────────

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  * { font-family: 'Inter', sans-serif; }
  h1, h2, h3, h4, .heading { font-family: 'Space Grotesk', sans-serif; }
  .mono { font-family: 'JetBrains Mono', monospace; }

  @keyframes aurora1 {
    0%, 100% { transform: translate(0,0) scale(1); opacity: 0.6; }
    33%  { transform: translate(60px,-80px) scale(1.2); opacity: 0.4; }
    66%  { transform: translate(-40px,30px) scale(0.9); opacity: 0.7; }
  }
  @keyframes aurora2 {
    0%, 100% { transform: translate(0,0) scale(1); opacity: 0.4; }
    40%  { transform: translate(-70px,50px) scale(1.1); opacity: 0.65; }
    80%  { transform: translate(40px,-35px) scale(0.95); opacity: 0.5; }
  }
  @keyframes aurora3 {
    0%, 100% { transform: translate(0,0) scale(1); opacity: 0.35; }
    50%  { transform: translate(25px,60px) scale(1.15); opacity: 0.55; }
  }
  @keyframes floatY  { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-22px); } }
  @keyframes floatY2 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-14px) rotate(4deg); } }
  @keyframes pulseGlow { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
  @keyframes shimmerBg { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
  @keyframes ringExpand { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(2.2); opacity: 0; } }
  @keyframes scanLine  { 0% { top: 0%; opacity: 0.6; } 100% { top: 100%; opacity: 0; } }
  @keyframes particleRise {
    0%   { transform: translateY(0) scale(1); opacity: 0; }
    15%  { opacity: 0.8; }
    85%  { opacity: 0.4; }
    100% { transform: translateY(-110px) scale(0.1); opacity: 0; }
  }
  @keyframes typeBlip  { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
  @keyframes borderGlow {
    0%, 100% { box-shadow: 0 0 5px rgba(34,211,238,0.3), 0 0 20px rgba(34,211,238,0.1); }
    50%      { box-shadow: 0 0 15px rgba(34,211,238,0.6), 0 0 40px rgba(34,211,238,0.2), 0 0 80px rgba(167,139,250,0.1); }
  }
  @keyframes certFloat {
    0%, 100% { transform: translateY(0px) rotate(-1deg); }
    50%      { transform: translateY(-12px) rotate(1deg); }
  }
  @keyframes inProgressPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(96,165,250,0.5); }
    50%      { box-shadow: 0 0 0 8px rgba(96,165,250,0); }
  }
  @keyframes goldGlow {
    0%, 100% { box-shadow: 0 0 10px rgba(251,191,36,0.3); }
    50%      { box-shadow: 0 0 25px rgba(251,191,36,0.7), 0 0 50px rgba(251,191,36,0.2); }
  }
  @keyframes shimmerPass {
    0%   { left: -100%; }
    100% { left: 200%; }
  }
  @keyframes zkFloat  { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-18px); } }
  @keyframes zkAction { 0% { transform: translateY(0) scale(0.5); opacity:0; } 15% { transform: translateY(-6px) scale(1.2); opacity:1; } 75% { transform: translateY(-10px) scale(1); opacity:1; } 100% { transform: translateY(-20px) scale(0.8); opacity:0; } }
  @keyframes zkBubbleIn  { 0% { opacity:0; transform:translateY(8px) scale(0.9); } 100% { opacity:1; transform:translateY(0) scale(1); } }
  @keyframes zkBubbleOut { 0% { opacity:1; } 100% { opacity:0; transform:translateY(-8px) scale(0.9); } }
  @keyframes zkCoreBreath { 0%,100% { transform:scale(1); opacity:0.95; } 50% { transform:scale(1.06); opacity:1; } }
  @keyframes zkAuraPulse  { 0%,100% { opacity:0.25; } 50% { opacity:0.5; } }
  .zk-float   { animation: zkFloat 5s ease-in-out infinite; }
  .zk-core    { animation: zkCoreBreath 3.5s ease-in-out infinite; }
  .zk-aura    { animation: zkAuraPulse 3s ease-in-out infinite; }

  .a1 { animation: aurora1 20s ease infinite; }
  .a2 { animation: aurora2 26s ease infinite; }
  .a3 { animation: aurora3 16s ease infinite; }
  .float-anim  { animation: floatY  7s ease-in-out infinite; }
  .float-anim2 { animation: floatY2 9s ease-in-out infinite; }
  .pulse-anim  { animation: pulseGlow 3s ease-in-out infinite; }
  .border-glow { animation: borderGlow 4s ease-in-out infinite; }
  .cert-float  { animation: certFloat 6s ease-in-out infinite; }

  .glass {
    background: rgba(255,255,255,0.04);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255,255,255,0.08);
  }
  .glass-card {
    background: rgba(255,255,255,0.04);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 24px;
    transition: all 0.35s cubic-bezier(0.4,0,0.2,1);
  }
  .glass-card:hover {
    background: rgba(255,255,255,0.07);
    border-color: rgba(34,211,238,0.3);
    box-shadow: 0 8px 40px rgba(34,211,238,0.12), 0 0 80px rgba(167,139,250,0.05);
    transform: translateY(-5px);
  }
  .glass-nav {
    background: rgba(3,7,18,0.75);
    backdrop-filter: blur(28px);
    -webkit-backdrop-filter: blur(28px);
    border-bottom: 1px solid rgba(255,255,255,0.07);
  }
  .text-gradient {
    background: linear-gradient(135deg,#22d3ee 0%,#a78bfa 100%);
    -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .text-shimmer {
    background: linear-gradient(90deg,#22d3ee,#a78bfa,#60a5fa,#22d3ee);
    background-size: 200% auto;
    -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: shimmerBg 4s linear infinite;
  }
  .gradient-border { background: linear-gradient(135deg,rgba(34,211,238,0.3),rgba(167,139,250,0.3)); padding: 1px; border-radius: 24px; }
  .gradient-border > * { background: #050d1c; border-radius: 23px; }

  .btn-primary {
    background: linear-gradient(135deg,#22d3ee,#6366f1);
    color: #030712; font-weight: 600;
    transition: all 0.3s ease; position: relative; overflow: hidden;
  }
  .btn-primary::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,#a78bfa,#22d3ee); opacity:0; transition:opacity 0.3s ease; }
  .btn-primary:hover::before { opacity: 1; }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(34,211,238,0.4); }
  .btn-primary span { position: relative; z-index: 1; }

  .btn-glass {
    background: rgba(255,255,255,0.05);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.12);
    color: #e2f4ff; transition: all 0.3s ease;
  }
  .btn-glass:hover { background:rgba(34,211,238,0.1); border-color:rgba(34,211,238,0.4); transform:translateY(-2px); box-shadow:0 8px 25px rgba(34,211,238,0.15); }

  .skill-chip {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 50px;
    transition: all 0.3s ease; cursor: default;
  }
  .skill-chip:hover { background:rgba(34,211,238,0.1); border-color:rgba(34,211,238,0.4); transform:scale(1.05) translateY(-2px); box-shadow:0 4px 20px rgba(34,211,238,0.2); }

  .cert-image-wrap { position: relative; overflow: hidden; border-radius: 20px; }
  .cert-image-wrap::after {
    content:''; position:absolute; top:0; left:-100%; width:60%; height:100%;
    background: linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent);
    transform: skewX(-20deg);
  }
  .cert-image-wrap:hover::after { animation: shimmerPass 0.8s ease forwards; }

  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(34,211,238,0.4); border-radius: 2px; }
  ::selection { background: rgba(34,211,238,0.25); color: #fff; }
`;

// ─── Data ────────────────────────────────────────────────────────────────────

const ROLES = ["Full Stack Developer","AI Developer","UI Designer","Open Source Learner","Prompt Engineer"];

const NAV_ITEMS = ["Home","About","Skills","Projects","Certifications","Timeline","Achievements","Contact"];

const SKILLS_DATA = {
  Frontend: { icon: Globe,    color:"#22d3ee", items:["HTML5","CSS3","JavaScript","React","Next.js","Tailwind CSS","TypeScript"] },
  Backend:  { icon: Cpu,      color:"#60a5fa", items:["Node.js","Express.js","Python","Java","REST APIs"] },
  Database: { icon: Database, color:"#a78bfa", items:["MongoDB","MySQL","Supabase","PostgreSQL"] },
  "AI / ML":{ icon: Brain,    color:"#f472b6", items:["Machine Learning","Prompt Engineering","LLMs","OpenAI API","Gemini API","OCR","TensorFlow"] },
  Tools:    { icon: Wrench,   color:"#34d399", items:["Git","GitHub","Vercel","Figma","VS Code","Bolt","Postman"] },
};

const PROJECTS = [
  {
    title:"ARPIT 2.0", subtitle:"AI Question Paper Analyzer",
    description:"Intelligent system that analyzes question papers via OCR, detects patterns, and predicts high-probability exam questions with an analytics dashboard.",
    tech:["Python","OCR","Machine Learning","PDF Processing","Analytics"],
    color:"#22d3ee", features:["OCR Extraction","Trend Analysis","Question Prediction","AI Chat"], emoji:"🎓",
    github: GITHUB_URL + "/arpit-2",
    demo: "#",
  },
  {
    title:"Zisko AI", subtitle:"Personal AI Assistant",
    description:"A blazing-fast Telegram AI assistant with multi-model support, conversation memory, and intelligent contextual responses powered by latest LLMs.",
    tech:["Python","Telegram API","OpenAI","Gemini","Memory"],
    color:"#a78bfa", features:["Telegram Bot","Multi-model AI","Memory","Fast Responses"], emoji:"🤖",
    github: GITHUB_URL + "/zisko-ai",
    demo: "#",
  },
  {
    title:"Portfolio Website", subtitle:"Modern Glassmorphism Portfolio",
    description:"This award-worthy portfolio featuring glassmorphism design, animated aurora backgrounds, 3D glass cards, an AI robot companion, and silky-smooth animations.",
    tech:["React","TypeScript","Tailwind CSS","Framer Motion"],
    color:"#60a5fa", features:["Glassmorphism UI","Framer Motion","AI Robot","Responsive"], emoji:"🌐",
    github: GITHUB_URL + "/portfolio",
    demo: "#",
  },
  {
    title:"AI Chat Application", subtitle:"ChatGPT-like Interface",
    description:"Full-featured AI chat platform with streaming responses, JWT authentication, conversation history, and a polished responsive interface built for production.",
    tech:["React","Node.js","OpenAI API","MongoDB","JWT"],
    color:"#34d399", features:["Streaming Responses","Auth","History","Responsive UI"], emoji:"💬",
    github: GITHUB_URL + "/ai-chat",
    demo: "#",
  },
];

const ROADMAP = [
  {
    range:"2025 → 2026",
    title:"Building the Foundation",
    status:"completed",
    statusLabel:"Completed",
    statusColor:"#22c55e",
    color:"#22d3ee",
    description:"Started B.E. in Artificial Intelligence & Data Science while strengthening skills in programming, web development, databases, and AI fundamentals.",
    projects:["Smart Vendor Management System","ARPIT 2.0 – AI Exam Analyzer","Personal Portfolio Website","Zisko AI Assistant"],
    skills:["HTML","CSS","JavaScript","React","Tailwind CSS","Node.js","Express.js","Python","Git","AI Integration","OCR","Prompt Engineering"],
    icon: CheckCircle,
  },
  {
    range:"2026 → 2027",
    title:"Building Intelligent Products",
    status:"in-progress",
    statusLabel:"In Progress",
    statusColor:"#60a5fa",
    color:"#60a5fa",
    description:"Actively building production-grade AI applications, advancing in generative AI, cloud computing, and modern development practices.",
    projects:["AI Resume Analyzer","AI Interview Prep Platform","Smart Campus Assistant","AI Study Companion","Multi-Agent AI System","SaaS AI Products"],
    skills:["Advanced ML","Generative AI","LLM Development","MCP Servers","Cloud Computing","Docker","Kubernetes","System Design","Next.js","TypeScript"],
    icon: Rocket,
  },
  {
    range:"2027 → 2028",
    title:"Industry Experience",
    status:"future",
    statusLabel:"Future Goal",
    statusColor:"#a78bfa",
    color:"#a78bfa",
    description:"Transitioning into the industry through internships, open source contributions, and building scalable production systems with team leadership.",
    projects:["Internship in AI/Software Dev","Open Source Contributions","Production-grade AI Applications","Scalable Cloud Systems"],
    skills:["Team Leadership","Full Stack Architecture","System Design at Scale","Cloud Deployments","Open Source"],
    icon: Target,
  },
  {
    range:"2028 → 2029",
    title:"Professional Career",
    status:"vision",
    statusLabel:"Vision",
    statusColor:"#fbbf24",
    color:"#fbbf24",
    description:"Becoming an AI Engineer and SaaS founder — building impactful AI products used by thousands, contributing to open source, and winning hackathons.",
    projects:["AI Engineer","Full Stack Developer","SaaS Founder","Hackathon Winner","Open Source Contributor"],
    skills:["Building at Scale","Product Leadership","AI Product Design","Enterprise Architecture","Community Impact"],
    icon: Star,
  },
];

const ACHIEVEMENTS = [
  { label:"Certifications",       value: 5,  suffix:"+", icon: Award,  color:"#a78bfa" },
  { label:"Projects Completed",   value: 4,  suffix:"+", icon: Code2,  color:"#22d3ee" },
  { label:"GitHub Repositories",  value: 5,  suffix:"+", icon: Github, color:"#34d399" },
  { label:"Technologies Learned", value: 10, suffix:"+", icon: Cpu,    color:"#60a5fa" },
];

const CERT_SKILLS = ["Artificial Intelligence","Machine Learning","Data Analysis","AI Fundamentals","Problem Solving","Technology Innovation"];

type ZQA = { q:string; a:string; action:(() => void) | null };
const ZISKO_QA: ZQA[] = [
  { q:"Tell me about AMBARISH SJ",  a:"AMBARISH SJ is a passionate AI & Data Science student and Full Stack Developer who builds intelligent applications that merge beautiful UI with the power of AI. Always learning, always shipping.", action:null },
  { q:"Show Projects",              a:"Navigating to the Projects section! 🚀 Check out ARPIT 2.0, Zisko AI, and more.",                 action:()=>document.getElementById("projects")?.scrollIntoView({behavior:"smooth"}) },
  { q:"Show Skills",                a:"Here are AMBARISH's skills — Frontend, Backend, AI/ML, Databases, and Dev Tools! 💡",             action:()=>document.getElementById("skills")?.scrollIntoView({behavior:"smooth"}) },
  { q:"Download Resume",            a:"Opening the resume right away! 📄",                                                               action:()=>window.open(RESUME_URL,"_blank") },
  { q:"Open GitHub",                a:"Opening GitHub! ⭐ Explore the repositories and source code.",                                    action:()=>window.open(GITHUB_URL,"_blank","noopener,noreferrer") },
  { q:"Open LinkedIn",              a:"Opening LinkedIn! 💼 Connect with AMBARISH professionally.",                                      action:()=>window.open(LINKEDIN_URL,"_blank","noopener,noreferrer") },
  { q:"Contact Me",                 a:"Taking you to the Contact section! 📬 Send a message directly.",                                  action:()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"}) },
];

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useScrollDir() {
  const [dir, setDir] = useState<"up"|"down">("up");
  const last = useRef(0);
  useEffect(() => {
    const h = () => { const c=window.scrollY; setDir(c>last.current&&c>80?"down":"up"); last.current=c; };
    window.addEventListener("scroll",h,{passive:true});
    return () => window.removeEventListener("scroll",h);
  },[]);
  return dir;
}

function useActiveSection() {
  const [active, setActive] = useState("Home");
  useEffect(() => {
    const secs = NAV_ITEMS.map(n => document.getElementById(n.toLowerCase()));
    const obs = new IntersectionObserver(entries => {
      const vis = entries.filter(e=>e.isIntersecting);
      if (vis.length) {
        const best = vis.reduce((a,b)=>a.intersectionRatio>b.intersectionRatio?a:b);
        const id = best.target.id;
        setActive(id.charAt(0).toUpperCase()+id.slice(1));
      }
    },{ threshold:0.3 });
    secs.forEach(s => s&&obs.observe(s));
    return () => obs.disconnect();
  },[]);
  return active;
}

function useCounter(target: number, trigger: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    setVal(0);
    const step = Math.ceil(target/60);
    const t = setInterval(() => setVal(v => { if(v+step>=target){clearInterval(t);return target;} return v+step; }), 20);
    return () => clearInterval(t);
  },[trigger,target]);
  return val;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function LoadingScreen({ onDone }: { onDone: ()=>void }) {
  useEffect(() => { const t=setTimeout(onDone,2600); return ()=>clearTimeout(t); },[onDone]);
  return (
    <motion.div className="fixed inset-0 z-[999] flex flex-col items-center justify-center" style={{background:"#030712"}} exit={{opacity:0}} transition={{duration:0.6}}>
      <motion.div className="flex flex-col items-center gap-8" initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} transition={{duration:0.5}}>
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl border border-cyan-500/40 flex items-center justify-center glass">
            <span className="text-3xl font-bold text-gradient heading">A</span>
          </div>
          <motion.div className="absolute inset-0 rounded-2xl" style={{border:"1px solid rgba(34,211,238,0.6)"}} animate={{opacity:[0.4,1,0.4],scale:[1,1.15,1]}} transition={{repeat:Infinity,duration:2}} />
        </div>
        <div className="text-center">
          <motion.h1 className="text-4xl font-bold heading text-white" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}}>Ambarish SJ</motion.h1>
          <motion.p className="text-cyan-400 mono text-sm mt-2 tracking-widest" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.6}}>AI Developer · Full Stack Engineer</motion.p>
        </div>
        <motion.div className="w-48 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" initial={{scaleX:0,opacity:0}} animate={{scaleX:1,opacity:1}} transition={{delay:0.8,duration:1.2}} />
        <motion.p className="text-slate-500 text-sm mono" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2}}>Loading portfolio...</motion.p>
      </motion.div>
    </motion.div>
  );
}

function CustomCursor() {
  const pos = useRef({x:0,y:0});
  const dot  = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: MouseEvent) => {
      pos.current = {x:e.clientX,y:e.clientY};
      if (dot.current) dot.current.style.transform=`translate(${e.clientX-4}px,${e.clientY-4}px)`;
    };
    let raf: number;
    const anim = () => {
      if (ring.current) {
        const rx=parseFloat(ring.current.style.getPropertyValue("--rx")||"0");
        const ry=parseFloat(ring.current.style.getPropertyValue("--ry")||"0");
        const nx=rx+(pos.current.x-rx)*0.12;
        const ny=ry+(pos.current.y-ry)*0.12;
        ring.current.style.setProperty("--rx",String(nx));
        ring.current.style.setProperty("--ry",String(ny));
        ring.current.style.transform=`translate(${nx-16}px,${ny-16}px)`;
      }
      raf=requestAnimationFrame(anim);
    };
    anim();
    window.addEventListener("mousemove",move);
    return () => { window.removeEventListener("mousemove",move); cancelAnimationFrame(raf); };
  },[]);
  return (
    <>
      <div ref={dot}  className="fixed top-0 left-0 w-2 h-2 bg-cyan-400 rounded-full z-[9998] pointer-events-none mix-blend-screen" style={{willChange:"transform"}} />
      <div ref={ring} className="fixed top-0 left-0 w-8 h-8 rounded-full z-[9997] pointer-events-none" style={{border:"1px solid rgba(34,211,238,0.5)",willChange:"transform"}} />
    </>
  );
}

function ScrollProgress() {
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress,{stiffness:200,damping:30});
  return <motion.div className="fixed top-0 left-0 right-0 h-0.5 z-[998] origin-left" style={{scaleX,background:"linear-gradient(90deg,#22d3ee,#a78bfa,#60a5fa)"}} />;
}

function Aurora() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="a1 absolute top-[-20%] left-[-10%] w-[70vw] h-[70vh] rounded-full opacity-25" style={{background:"radial-gradient(ellipse,rgba(34,211,238,0.35) 0%,rgba(34,211,238,0.05) 60%,transparent 100%)",filter:"blur(60px)"}} />
      <div className="a2 absolute top-[20%] right-[-15%] w-[65vw] h-[65vh] rounded-full opacity-20"  style={{background:"radial-gradient(ellipse,rgba(167,139,250,0.4) 0%,rgba(167,139,250,0.05) 60%,transparent 100%)",filter:"blur(80px)"}} />
      <div className="a3 absolute bottom-[-10%] left-[20%] w-[55vw] h-[55vh] rounded-full opacity-20"  style={{background:"radial-gradient(ellipse,rgba(96,165,250,0.35) 0%,rgba(96,165,250,0.05) 60%,transparent 100%)",filter:"blur(70px)"}} />
      <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage:"radial-gradient(rgba(34,211,238,0.5) 1px,transparent 1px)",backgroundSize:"50px 50px"}} />
    </div>
  );
}

function Particles() {
  const particles = useRef(Array.from({length:20},(_,i)=>({
    id:i, left:Math.random()*100, size:1+Math.random()*3,
    delay:Math.random()*8, duration:5+Math.random()*8,
    color:["#22d3ee","#a78bfa","#60a5fa","#34d399"][Math.floor(Math.random()*4)],
  }))).current;
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <div key={p.id} className="absolute bottom-0 rounded-full"
          style={{left:`${p.left}%`,width:p.size,height:p.size,background:p.color,boxShadow:`0 0 6px ${p.color}`,animation:`particleRise ${p.duration}s ${p.delay}s ease-in infinite`}} />
      ))}
    </div>
  );
}

function Navbar() {
  const dir    = useScrollDir();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:"smooth"});
    setOpen(false);
  };

  return (
    <motion.nav className="fixed top-0 left-0 right-0 z-50 glass-nav" initial={{y:-80}} animate={{y:dir==="down"?-80:0}} transition={{duration:0.4,ease:"easeInOut"}}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={()=>scrollTo("home")} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg border border-cyan-500/40 flex items-center justify-center glass">
            <span className="text-sm font-bold text-gradient heading">A</span>
          </div>
          <span className="heading font-semibold text-white text-sm hidden sm:block">Ambarish SJ</span>
        </button>

        <div className="hidden md:flex items-center gap-0.5">
          {NAV_ITEMS.map(item=>(
            <button key={item} onClick={()=>scrollTo(item)} className="px-3 py-1.5 rounded-full text-xs transition-all duration-200" style={{color:active===item?"#22d3ee":"rgba(226,244,255,0.55)",background:active===item?"rgba(34,211,238,0.1)":"transparent",border:active===item?"1px solid rgba(34,211,238,0.3)":"1px solid transparent"}}>
              {item}
            </button>
          ))}
        </div>

        <button className="hidden md:flex btn-primary items-center gap-2 px-4 py-2 rounded-full text-sm" onClick={()=>scrollTo("contact")}>
          <span><Zap size={14} className="inline mr-1"/>Hire Me</span>
        </button>
        <button onClick={()=>setOpen(!open)} className="md:hidden text-white p-2">{open?<X size={20}/>:<Menu size={20}/>}</button>
      </div>

      <AnimatePresence>
        {open&&(
          <motion.div className="md:hidden glass-nav border-t border-white/5 px-6 py-4 flex flex-col gap-2" initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} exit={{opacity:0,height:0}}>
            {NAV_ITEMS.map(item=>(
              <button key={item} onClick={()=>scrollTo(item)} className="text-left px-3 py-2 rounded-lg text-sm" style={{color:active===item?"#22d3ee":"rgba(226,244,255,0.7)"}}>{item}</button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function HeroSection() {
  const [roleIdx,   setRoleIdx]   = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing,    setTyping]    = useState(true);
  const [mousePos,  setMousePos]  = useState({x:0,y:0});

  useEffect(() => {
    const role = ROLES[roleIdx];
    if (typing) {
      if (displayed.length<role.length) { const t=setTimeout(()=>setDisplayed(role.slice(0,displayed.length+1)),60); return ()=>clearTimeout(t); }
      else { const t=setTimeout(()=>setTyping(false),1800); return ()=>clearTimeout(t); }
    } else {
      if (displayed.length>0) { const t=setTimeout(()=>setDisplayed(displayed.slice(0,-1)),35); return ()=>clearTimeout(t); }
      else { setRoleIdx(i=>(i+1)%ROLES.length); setTyping(true); }
    }
  },[displayed,typing,roleIdx]);

  useEffect(() => {
    const h=(e:MouseEvent)=>setMousePos({x:(e.clientX/window.innerWidth-0.5)*20,y:(e.clientY/window.innerHeight-0.5)*20});
    window.addEventListener("mousemove",h);
    return ()=>window.removeEventListener("mousemove",h);
  },[]);

  const openLink = (url:string) => window.open(url,"_blank","noopener,noreferrer");

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-6 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="space-y-8">
            <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.2}}>
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 border border-cyan-500/20">
                <span className="w-2 h-2 rounded-full bg-green-400" style={{animation:"pulseGlow 2s infinite"}} />
                <span className="text-xs mono text-cyan-300">Available for opportunities</span>
              </div>
              <p className="text-slate-400 text-lg mb-2 heading">Hello, I'm</p>
              <h1 className="text-5xl md:text-7xl font-bold heading text-white leading-tight tracking-wide">
                AMBARISH<span className="block text-gradient">SJ</span>
              </h1>
              <p className="text-slate-400 text-lg mt-2 heading">AI & Data Science Student · AI Builder</p>
            </motion.div>

            <motion.div className="flex items-center gap-3 text-2xl heading font-semibold" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}}>
              <span className="text-cyan-400">&gt;</span>
              <span className="text-white">{displayed}</span>
              <span className="text-cyan-400 text-3xl" style={{animation:"typeBlip 1s infinite"}}>|</span>
            </motion.div>

            <motion.p className="text-slate-400 text-lg leading-relaxed max-w-xl" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.7}}>
              Passionate about building intelligent applications that merge beautiful UI with the power of AI. I love solving real-world problems through clean code and thoughtful design.
            </motion.p>

            <motion.div className="flex flex-wrap gap-4" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.9}}>
              <button onClick={()=>document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})} className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm btn-primary">
                <span>View Projects</span>
              </button>
              <a href={RESUME_URL} download className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm btn-glass">
                <Download size={16}/><span>Download Resume</span>
              </a>
              <button onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})} className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm btn-glass">
                <span>Contact Me</span>
              </button>
            </motion.div>

            <motion.div className="flex items-center gap-4 pt-4" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.1}}>
              {[
                {icon:Github,   label:"GitHub",   href:GITHUB_URL},
                {icon:Linkedin, label:"LinkedIn",  href:LINKEDIN_URL},
                {icon:Mail,     label:"Email",     href:`mailto:${EMAIL}`},
              ].map(s=>(
                <button key={s.label} onClick={()=>openLink(s.href)} className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all hover:scale-110" aria-label={s.label}>
                  <s.icon size={18}/>
                </button>
              ))}
            </motion.div>
          </div>

          {/* Right – glass profile card */}
          <motion.div className="flex justify-center lg:justify-end" initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} transition={{duration:0.8,delay:0.4}}>
            <div className="relative" style={{transform:`perspective(1000px) rotateY(${mousePos.x*0.3}deg) rotateX(${-mousePos.y*0.3}deg)`,transition:"transform 0.1s ease-out"}}>
              {[{size:200,color:"rgba(34,211,238,0.12)",top:"-10%",left:"-10%",delay:0},{size:160,color:"rgba(167,139,250,0.12)",top:"60%",left:"60%",delay:2},{size:120,color:"rgba(96,165,250,0.1)",top:"30%",left:"-20%",delay:4}].map((orb,i)=>(
                <div key={i} className="float-anim absolute rounded-full pointer-events-none" style={{width:orb.size,height:orb.size,background:orb.color,top:orb.top,left:orb.left,filter:"blur(40px)",animationDelay:`${orb.delay}s`}} />
              ))}
              <div className="gradient-border" style={{borderRadius:28}}>
                <div className="relative w-72 h-96 rounded-[27px] overflow-hidden" style={{background:"linear-gradient(135deg,rgba(34,211,238,0.07) 0%,rgba(167,139,250,0.07) 100%)",backdropFilter:"blur(30px)"}}>
                  <div className="absolute left-0 right-0 h-px opacity-40" style={{background:"linear-gradient(90deg,transparent,#22d3ee,transparent)",animation:"scanLine 4s linear infinite"}} />
                  <div className="flex flex-col items-center justify-center h-full gap-6 px-6">
                    <div className="relative">
                      <div className="w-28 h-28 rounded-2xl flex items-center justify-center text-4xl font-bold heading border-glow" style={{background:"linear-gradient(135deg,rgba(34,211,238,0.15),rgba(167,139,250,0.15))",border:"1px solid rgba(34,211,238,0.4)"}}>
                        <span className="text-gradient">ASJ</span>
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-400 rounded-full border-2 border-slate-900 flex items-center justify-center">
                        <div className="w-3 h-3 bg-green-300 rounded-full pulse-anim" />
                      </div>
                    </div>
                    <div className="text-center">
                      <h3 className="heading text-white font-bold text-xl">Ambarish SJ</h3>
                      <p className="text-cyan-400 text-sm mt-1 mono">AI & Full Stack Dev</p>
                    </div>
                    <div className="w-full space-y-2">
                      {[{label:"React / Next.js",pct:90,color:"#22d3ee"},{label:"Python / AI",pct:85,color:"#a78bfa"},{label:"Node.js",pct:80,color:"#60a5fa"}].map(s=>(
                        <div key={s.label}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-400">{s.label}</span>
                            <span style={{color:s.color}}>{s.pct}%</span>
                          </div>
                          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <motion.div className="h-full rounded-full" style={{background:s.color,boxShadow:`0 0 8px ${s.color}`}} initial={{width:0}} animate={{width:`${s.pct}%`}} transition={{duration:1.2,delay:1.2}} />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      {["⚡ AI","🌐 Web","🤖 ML"].map(tag=>(<span key={tag} className="text-xs mono px-2 py-1 rounded-full glass border border-white/10 text-slate-300">{tag}</span>))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500" animate={{y:[0,8,0]}} transition={{repeat:Infinity,duration:2}}>
          <span className="text-xs mono">scroll down</span>
          <ChevronRight size={16} className="rotate-90 text-cyan-500" />
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(()=>{const obs=new IntersectionObserver(([e])=>e.isIntersecting&&setVis(true),{threshold:0.2}); if(ref.current)obs.observe(ref.current); return()=>obs.disconnect();},[]);

  return (
    <section id="about" className="relative py-28 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-16" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
          <p className="mono text-cyan-400 text-sm tracking-widest mb-3">GET TO KNOW ME</p>
          <h2 className="heading text-4xl md:text-5xl font-bold text-white">About <span className="text-gradient">Me</span></h2>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div className="space-y-6" initial={{opacity:0,x:-40}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.7}}>
            <div className="glass-card p-8">
              <div className="w-12 h-12 rounded-xl glass border border-cyan-500/30 flex items-center justify-center mb-6"><User size={22} className="text-cyan-400"/></div>
              <h3 className="heading text-xl font-bold text-white mb-4">Passionate Builder</h3>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>I'm an AI & Data Science student with a deep passion for building intelligent applications that make a real difference. My journey started with Python and has evolved into full-stack development combined with the fascinating world of AI.</p>
                <p>I love creating experiences where beautiful design meets intelligent functionality — whether it's a sleek web interface, a smart AI assistant, or a data-driven application that solves real problems.</p>
                <p>When I'm not coding, I'm exploring new AI research, contributing to open source, or thinking up the next project that challenges me to grow.</p>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                {["AI Enthusiast","Clean Code","Open Source","Problem Solver","Constant Learner"].map(tag=>(<span key={tag} className="skill-chip px-3 py-1 text-sm text-cyan-300 mono">{tag}</span>))}
              </div>
            </div>
            <div className="glass-card p-6 flex items-center gap-4">
              <Terminal size={24} className="text-purple-400 shrink-0"/>
              <div>
                <p className="mono text-sm text-cyan-300 mb-1">$ ambarish --focus</p>
                <p className="text-slate-400 text-sm">Building at the intersection of <span className="text-cyan-400">AI</span> and <span className="text-purple-400">beautiful interfaces</span></p>
              </div>
            </div>
          </motion.div>
          <motion.div className="grid grid-cols-2 gap-4" initial={{opacity:0,x:40}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.7}}>
            {[{label:"Projects",value:"4+",icon:Code2,color:"#22d3ee"},{label:"Certifications",value:"5+",icon:Award,color:"#a78bfa"},{label:"Technologies",value:"10+",icon:Cpu,color:"#60a5fa"},{label:"GitHub Repos",value:"5+",icon:Github,color:"#34d399"}].map((s,i)=>(
              <motion.div key={s.label} className="glass-card p-6 text-center" initial={{opacity:0,scale:0.8}} animate={vis?{opacity:1,scale:1}:{}} transition={{delay:i*0.1+0.3}}>
                <s.icon size={28} className="mx-auto mb-3" style={{color:s.color}}/>
                <div className="heading text-3xl font-bold" style={{color:s.color}}>{s.value}</div>
                <div className="text-slate-400 text-sm mt-1">{s.label}</div>
              </motion.div>
            ))}
            <motion.div className="glass-card p-6 col-span-2" initial={{opacity:0,y:20}} animate={vis?{opacity:1,y:0}:{}} transition={{delay:0.6}}>
              <h4 className="heading font-semibold text-white mb-3">Currently Learning</h4>
              <div className="flex flex-wrap gap-2">
                {["Advanced ML","LangChain","RAG Systems","Vector Databases","MLOps"].map(item=>(<span key={item} className="skill-chip px-3 py-1.5 text-xs mono text-purple-300">{item}</span>))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const [active, setActive] = useState<keyof typeof SKILLS_DATA>("Frontend");
  return (
    <section id="skills" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-16" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
          <p className="mono text-cyan-400 text-sm tracking-widest mb-3">WHAT I WORK WITH</p>
          <h2 className="heading text-4xl md:text-5xl font-bold text-white">Skills & <span className="text-gradient">Technologies</span></h2>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(Object.keys(SKILLS_DATA) as (keyof typeof SKILLS_DATA)[]).map(cat=>{
            const d=SKILLS_DATA[cat]; const Icon=d.icon; const isA=active===cat;
            return (
              <motion.button key={cat} onClick={()=>setActive(cat)} className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all" whileHover={{scale:1.05}} whileTap={{scale:0.95}}
                style={{background:isA?`${d.color}20`:"rgba(255,255,255,0.04)",border:`1px solid ${isA?d.color:"rgba(255,255,255,0.08)"}`,color:isA?d.color:"rgba(226,244,255,0.5)",boxShadow:isA?`0 0 20px ${d.color}30`:"none"}}>
                <Icon size={15}/>{cat}
              </motion.button>
            );
          })}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={active} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} transition={{duration:0.35}}>
            {SKILLS_DATA[active].items.map((item,i)=>(
              <motion.div key={item} className="skill-chip px-4 py-3 text-center" initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} transition={{delay:i*0.05}}>
                <span className="text-sm font-medium" style={{color:SKILLS_DATA[active].color}}>{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        <motion.div className="mt-16 glass-card p-8" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
          <h3 className="heading font-semibold text-white mb-6 text-center">Proficiency Overview</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[{name:"Frontend Development",pct:88,color:"#22d3ee"},{name:"Backend Development",pct:80,color:"#60a5fa"},{name:"AI & ML Integration",pct:78,color:"#a78bfa"},{name:"Database Management",pct:75,color:"#34d399"},{name:"UI/UX Design",pct:72,color:"#f472b6"},{name:"DevOps & Deployment",pct:65,color:"#fbbf24"}].map((s,i)=>(
              <motion.div key={s.name} initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*0.1}}>
                <div className="flex justify-between text-sm mb-2"><span className="text-slate-300">{s.name}</span><span className="mono" style={{color:s.color}}>{s.pct}%</span></div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div className="h-full rounded-full" style={{background:`linear-gradient(90deg,${s.color},${s.color}80)`,boxShadow:`0 0 10px ${s.color}60`}} initial={{width:0}} whileInView={{width:`${s.pct}%`}} viewport={{once:true}} transition={{duration:1.2,delay:i*0.1+0.3,ease:"easeOut"}} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const openLink = (url:string) => window.open(url,"_blank","noopener,noreferrer");
  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-16" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
          <p className="mono text-cyan-400 text-sm tracking-widest mb-3">WHAT I'VE BUILT</p>
          <h2 className="heading text-4xl md:text-5xl font-bold text-white">Featured <span className="text-gradient">Projects</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((proj,i)=>(
            <motion.div key={proj.title} className="glass-card p-8 group" initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.15}}>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-3xl mb-2">{proj.emoji}</div>
                  <h3 className="heading text-xl font-bold text-white">{proj.title}</h3>
                  <p className="text-sm mt-1" style={{color:proj.color}}>{proj.subtitle}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>openLink(proj.github)} className="w-9 h-9 rounded-xl glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors hover:border-white/20" title="GitHub">
                    <Github size={15}/>
                  </button>
                  <button onClick={()=>proj.demo!=="+"&&openLink(proj.demo)} className="w-9 h-9 rounded-xl glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors hover:border-cyan-500/30" title="Live Demo">
                    <ExternalLink size={15}/>
                  </button>
                </div>
              </div>
              <div className="h-0.5 rounded-full mb-6 opacity-60" style={{background:`linear-gradient(90deg,${proj.color},transparent)`}} />
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{proj.description}</p>
              <div className="grid grid-cols-2 gap-2 mb-6">
                {proj.features.map(f=>(
                  <div key={f} className="flex items-center gap-2 text-xs text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{background:proj.color}}/>{f}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {proj.tech.map(t=>(<span key={t} className="text-xs mono px-2.5 py-1 rounded-full" style={{background:`${proj.color}15`,border:`1px solid ${proj.color}30`,color:proj.color}}>{t}</span>))}
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div className="text-center mt-12" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}}>
          <button onClick={()=>window.open(GITHUB_URL,"_blank","noopener,noreferrer")} className="btn-glass flex items-center gap-2 px-6 py-3 rounded-full mx-auto font-medium text-sm">
            <Github size={16}/>View All Projects on GitHub
          </button>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Certifications Section ───────────────────────────────────────────────────

function CertificationsSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [zoom,      setZoom]      = useState(1);

  const certStats = [
    {label:"AI Certification", value:"1", icon:Award,  color:"#a78bfa"},
    {label:"AI & ML Foundations",  value:"✓", icon:Brain,  color:"#22d3ee"},
    {label:"Govt. Recognized",     value:"✓", icon:Shield, color:"#34d399"},
  ];

  return (
    <section id="certifications" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-16" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
          <p className="mono text-cyan-400 text-sm tracking-widest mb-3">CREDENTIALS</p>
          <h2 className="heading text-4xl md:text-5xl font-bold text-white">Certifications & <span className="text-gradient">Achievements</span></h2>
        </motion.div>

        {/* Main cert card */}
        <motion.div className="glass-card p-0 overflow-hidden mb-12" initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7}}>
          <div className="grid lg:grid-cols-2">

            {/* Left – Certificate Image */}
            <div className="relative p-8 flex items-center justify-center"
              style={{background:"linear-gradient(135deg,rgba(34,211,238,0.05) 0%,rgba(167,139,250,0.05) 100%)"}}>
              {/* Floating bg particles */}
              {[{s:80,c:"rgba(34,211,238,0.08)",t:"10%",l:"5%"},{s:60,c:"rgba(167,139,250,0.08)",t:"60%",l:"70%"},{s:40,c:"rgba(96,165,250,0.08)",t:"30%",l:"80%"}].map((o,i)=>(
                <div key={i} className="absolute rounded-full float-anim" style={{width:o.s,height:o.s,background:o.c,top:o.t,left:o.l,filter:"blur(20px)",animationDelay:`${i*2}s`}} />
              ))}

              <div className="relative cert-float">
                {/* Glow behind image */}
                <div className="absolute -inset-4 rounded-3xl opacity-40" style={{background:"radial-gradient(ellipse,rgba(34,211,238,0.3) 0%,transparent 70%)",filter:"blur(20px)"}} />
                <div className="cert-image-wrap relative cursor-pointer group" onClick={()=>setModalOpen(true)}>
                  <img
                    src={certImg}
                    alt="Applied Machine Learning and AI Certificate"
                    loading="lazy"
                    className="relative w-full max-w-sm rounded-2xl shadow-2xl"
                    style={{border:"1px solid rgba(34,211,238,0.25)",boxShadow:"0 20px 60px rgba(34,211,238,0.15),0 0 0 1px rgba(255,255,255,0.05)"}}
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{background:"rgba(3,7,18,0.6)",backdropFilter:"blur(4px)"}}>
                    <div className="flex flex-col items-center gap-2 text-white">
                      <ZoomIn size={28} className="text-cyan-400"/>
                      <span className="text-sm font-medium">View Certificate</span>
                    </div>
                  </div>
                </div>

                {/* Timeline badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-full border border-cyan-500/30 flex items-center gap-2 whitespace-nowrap">
                  <Clock size={13} className="text-cyan-400"/>
                  <span className="text-xs mono text-cyan-300">📅 July 8, 2026</span>
                </div>
              </div>
            </div>

            {/* Right – Certificate Details */}
            <div className="p-8 lg:p-10 flex flex-col justify-center gap-6">
              {/* Verified badge */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold" style={{background:"rgba(34,197,94,0.15)",border:"1px solid rgba(34,197,94,0.4)",color:"#22c55e"}}>
                  <CheckCircle size={13}/>Verified Certificate
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs" style={{background:"rgba(34,211,238,0.1)",border:"1px solid rgba(34,211,238,0.3)",color:"#22d3ee"}}>
                  <BadgeCheck size={13}/>Government Recognized
                </div>
              </div>

              {/* Title */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background:"rgba(167,139,250,0.15)",border:"1px solid rgba(167,139,250,0.3)"}}>
                    <Brain size={20} className="text-purple-400"/>
                  </div>
                  <span className="text-xs mono text-purple-400 uppercase tracking-widest">Professional Certification</span>
                </div>
                <h3 className="heading text-2xl font-bold text-white leading-snug">
                  Foundational Course on Applied Machine Learning and{" "}
                  <span className="text-gradient">Artificial Intelligence</span>
                </h3>
              </div>

              {/* Issuer */}
              <div className="glass p-4 rounded-2xl border border-white/08">
                <p className="text-xs mono text-slate-500 mb-1">ISSUED BY</p>
                <p className="text-slate-200 text-sm font-medium leading-relaxed">
                  Confederation of Indian Industry (CII) in collaboration with{" "}
                  <span className="text-cyan-400">INDIAai</span>,{" "}
                  Ministry of Electronics & Information Technology (MeitY),{" "}
                  <span className="text-purple-400">Government of India</span>
                </p>
              </div>

              {/* Skills chips */}
              <div>
                <p className="text-xs mono text-slate-500 mb-3">SKILLS GAINED</p>
                <div className="flex flex-wrap gap-2">
                  {CERT_SKILLS.map((s,i)=>(
                    <motion.span key={s} className="skill-chip px-3 py-1.5 text-xs text-cyan-300 mono" initial={{opacity:0,scale:0.8}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{delay:i*0.07}}>
                      {s}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Achievement highlight */}
              <div className="p-4 rounded-2xl" style={{background:"rgba(34,211,238,0.06)",border:"1px solid rgba(34,211,238,0.15)"}}>
                <div className="flex items-start gap-3">
                  <Sparkles size={16} className="text-cyan-400 mt-0.5 shrink-0"/>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Successfully completed a comprehensive certification in Applied Machine Learning and Artificial Intelligence, gaining practical knowledge of AI concepts, ML fundamentals, and real-world applications through the INDIAai initiative.
                  </p>
                </div>
              </div>

              {/* View button */}
              <button onClick={()=>setModalOpen(true)} className="btn-primary flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm self-start">
                <span className="flex items-center gap-2"><ZoomIn size={16}/>View Certificate</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* 3 stat counters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {certStats.map((s,i)=>(
            <motion.div key={s.label} className="glass-card p-6 text-center" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.12}}>
              <div className="w-12 h-12 rounded-2xl glass border mx-auto mb-4 flex items-center justify-center" style={{borderColor:`${s.color}40`,boxShadow:`0 0 20px ${s.color}20`}}>
                <s.icon size={22} style={{color:s.color}}/>
              </div>
              <div className="heading text-3xl font-bold mb-1" style={{color:s.color}}>{s.value}</div>
              <div className="text-slate-400 text-sm">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {modalOpen&&(
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-4" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={()=>{setModalOpen(false);setZoom(1);}} />
            <motion.div className="relative glass-card p-4 max-w-4xl w-full max-h-[90vh] flex flex-col gap-3 z-10" initial={{scale:0.85,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.85,opacity:0}}>
              <div className="flex items-center justify-between px-2">
                <h3 className="heading font-bold text-white text-sm">Certificate Preview</h3>
                <div className="flex items-center gap-2">
                  <button onClick={()=>setZoom(z=>Math.max(0.5,z-0.25))} className="px-3 py-1 glass rounded-lg text-xs text-slate-300 hover:text-white transition-colors">−</button>
                  <span className="text-xs mono text-slate-400">{Math.round(zoom*100)}%</span>
                  <button onClick={()=>setZoom(z=>Math.min(3,z+0.25))} className="px-3 py-1 glass rounded-lg text-xs text-slate-300 hover:text-white transition-colors">+</button>
                  <button onClick={()=>{setModalOpen(false);setZoom(1);}} className="w-8 h-8 glass rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors ml-2"><X size={16}/></button>
                </div>
              </div>
              <div className="overflow-auto flex-1 flex items-center justify-center rounded-xl" style={{background:"rgba(0,0,0,0.3)"}}>
                <img src={certImg} alt="Applied ML and AI Certificate" style={{transform:`scale(${zoom})`,transformOrigin:"center",transition:"transform 0.2s ease",maxWidth:"100%",borderRadius:12}} />
              </div>
              <div className="flex gap-3 justify-end px-2">
                <a href={certImg} download="Ambarish_SJ_Certificate.png" className="btn-glass flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium">
                  <Download size={14}/>Download
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── Timeline Section ─────────────────────────────────────────────────────────

function TimelineSection() {
  const [expanded, setExpanded] = useState<number|null>(0);

  const statusStyles = {
    completed:   {bg:"rgba(34,197,94,0.15)",  border:"rgba(34,197,94,0.5)",  text:"#22c55e",  label:"✓ Completed"},
    "in-progress":{bg:"rgba(96,165,250,0.15)", border:"rgba(96,165,250,0.5)", text:"#60a5fa", label:"⚡ In Progress", anim:true},
    future:      {bg:"rgba(167,139,250,0.15)", border:"rgba(167,139,250,0.5)",text:"#a78bfa", label:"◎ Future Goal"},
    vision:      {bg:"rgba(251,191,36,0.15)",  border:"rgba(251,191,36,0.5)", text:"#fbbf24", label:"★ Vision",  glow:true},
  };

  return (
    <section id="timeline" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div className="text-center mb-16" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
          <p className="mono text-cyan-400 text-sm tracking-widest mb-3">THE ROADMAP</p>
          <h2 className="heading text-4xl md:text-5xl font-bold text-white">Learning <span className="text-gradient">Journey</span></h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto text-sm">A 4-year engineering roadmap — from foundations to building impactful AI products.</p>
        </motion.div>

        <div className="space-y-6">
          {ROADMAP.map((stage,i)=>{
            const ss = statusStyles[stage.status as keyof typeof statusStyles];
            const Icon = stage.icon;
            const isOpen = expanded===i;
            return (
              <motion.div key={i} initial={{opacity:0,x:i%2===0?-30:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*0.1}}>
                <div className="glass-card p-0 overflow-hidden cursor-pointer" onClick={()=>setExpanded(isOpen?null:i)}
                  style={stage.status==="vision"?{animation:"goldGlow 3s ease-in-out infinite"}:{}}>
                  {/* Header */}
                  <div className="flex items-center gap-4 p-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{background:`${stage.color}15`,border:`1px solid ${stage.color}40`}}>
                      <Icon size={22} style={{color:stage.color}}/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        <span className="mono text-xs" style={{color:stage.color}}>{stage.range}</span>
                        <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold" style={{background:ss.bg,border:`1px solid ${ss.border}`,color:ss.text,animation:stage.status==="in-progress"?"inProgressPulse 2s infinite":"none"}}>
                          {ss.label}
                        </span>
                      </div>
                      <h3 className="heading font-bold text-white text-lg">{stage.title}</h3>
                    </div>
                    <ChevronRight size={18} className="text-slate-500 shrink-0 transition-transform duration-300" style={{transform:isOpen?"rotate(90deg)":"none"}}/>
                  </div>

                  {/* Expandable content */}
                  <AnimatePresence>
                    {isOpen&&(
                      <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.35,ease:"easeInOut"}}>
                        <div className="px-6 pb-6 grid md:grid-cols-3 gap-6 border-t border-white/05 pt-6">
                          <div className="md:col-span-1">
                            <p className="text-slate-400 text-sm leading-relaxed mb-4">{stage.description}</p>
                            <div className="h-0.5 rounded-full" style={{background:`linear-gradient(90deg,${stage.color},transparent)`}} />
                          </div>
                          <div>
                            <p className="text-xs mono text-slate-500 mb-3">PROJECTS / GOALS</p>
                            <ul className="space-y-2">
                              {stage.projects.map(p=>(<li key={p} className="flex items-center gap-2 text-xs text-slate-300"><div className="w-1.5 h-1.5 rounded-full shrink-0" style={{background:stage.color}}/>{p}</li>))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-xs mono text-slate-500 mb-3">SKILLS / FOCUS</p>
                            <div className="flex flex-wrap gap-1.5">
                              {stage.skills.map(s=>(<span key={s} className="text-xs mono px-2 py-0.5 rounded-full" style={{background:`${stage.color}12`,border:`1px solid ${stage.color}25`,color:stage.color}}>{s}</span>))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Achievement Card ─────────────────────────────────────────────────────────

type AchievementItem = typeof ACHIEVEMENTS[number];
function AchievementCard({achievement:a, idx, vis}:{achievement:AchievementItem;idx:number;vis:boolean}) {
  const count = useCounter(a.value, vis);
  return (
    <motion.div className="glass-card p-8 text-center group" initial={{opacity:0,scale:0.8}} animate={vis?{opacity:1,scale:1}:{}} transition={{delay:idx*0.12}}>
      <div className="w-14 h-14 rounded-2xl glass border mx-auto mb-4 flex items-center justify-center transition-all group-hover:scale-110" style={{borderColor:`${a.color}40`,boxShadow:`0 0 20px ${a.color}20`}}>
        <a.icon size={24} style={{color:a.color}}/>
      </div>
      <div className="heading text-5xl font-bold mb-2" style={{color:a.color}}>{count}{a.suffix}</div>
      <div className="text-slate-300 font-medium text-sm">{a.label}</div>
    </motion.div>
  );
}

function AchievementsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(()=>{ const obs=new IntersectionObserver(([e])=>e.isIntersecting&&setVis(true),{threshold:0.3}); if(ref.current)obs.observe(ref.current); return()=>obs.disconnect(); },[]);

  return (
    <section id="achievements" className="relative py-28 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-16" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
          <p className="mono text-cyan-400 text-sm tracking-widest mb-3">BY THE NUMBERS</p>
          <h2 className="heading text-4xl md:text-5xl font-bold text-white">Achievements & <span className="text-gradient">Stats</span></h2>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {ACHIEVEMENTS.map((a,i)=>(<AchievementCard key={a.label} achievement={a} idx={i} vis={vis}/>))}
        </div>
        {/* Education card */}
        <motion.div className="glass-card p-8" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
          <div className="flex items-start gap-6">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{background:"rgba(34,211,238,0.1)",border:"1px solid rgba(34,211,238,0.3)"}}>
              <BookOpen size={24} className="text-cyan-400"/>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-cyan-400 text-sm mono mb-1">Education</p>
                  <h3 className="heading text-xl font-bold text-white">B.E in Artificial Intelligence & Data Science</h3>
                  <p className="text-slate-400 text-sm mt-1">Currently Enrolled · Active Student</p>
                </div>
                <span className="px-3 py-1.5 rounded-full text-xs mono" style={{background:"rgba(34,211,238,0.1)",border:"1px solid rgba(34,211,238,0.3)",color:"#22d3ee"}}>Undergraduate</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {["AI","Machine Learning","Data Structures","DBMS","Web Development","Programming","Statistics"].map(c=>(<span key={c} className="skill-chip px-3 py-1 text-xs text-slate-300 mono">{c}</span>))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────

function ContactSection() {
  const [form,    setForm]    = useState({name:"",email:"",subject:"",message:""});
  const [status,  setStatus]  = useState<"idle"|"sending"|"sent"|"error">("idle");

  const validate = () => {
    if (!form.name.trim())    { toast.error("Please enter your name.");    return false; }
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) { toast.error("Please enter a valid email."); return false; }
    if (!form.subject.trim()) { toast.error("Please enter a subject.");    return false; }
    if (!form.message.trim()) { toast.error("Please enter a message.");    return false; }
    return true;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      // EmailJS REST API — set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY in .env.local
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          service_id:  import.meta.env.VITE_EMAILJS_SERVICE_ID  || "YOUR_SERVICE_ID",
          template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
          user_id:     import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || "YOUR_PUBLIC_KEY",
          template_params:{
            from_name:    form.name,
            from_email:   form.email,
            subject:      `Portfolio Contact — ${form.subject}`,
            message:      form.message,
            sent_at:      new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"}),
            to_email:     EMAIL,
          },
        }),
      });
      if (res.status===200) {
        setStatus("sent");
        toast.success("Message sent! I'll get back to you soon. 🚀");
        setForm({name:"",email:"",subject:"",message:""});
        setTimeout(()=>setStatus("idle"),4000);
      } else {
        throw new Error("Send failed");
      }
    } catch {
      setStatus("error");
      toast.error("Failed to send. Please email me directly.");
      setTimeout(()=>setStatus("idle"),3000);
    }
  };

  const handlePhone = () => {
    if (/Mobi|Android/i.test(navigator.userAgent)) {
      window.location.href = `tel:${PHONE}`;
    } else {
      navigator.clipboard.writeText(PHONE).then(()=>toast.success("Phone number copied! 📋"));
    }
  };

  const socials = [
    {icon:Github,   label:"GitHub",   color:"#e2f4ff", action:()=>window.open(GITHUB_URL,"_blank","noopener,noreferrer")},
    {icon:Linkedin, label:"LinkedIn", color:"#60a5fa", action:()=>window.open(LINKEDIN_URL,"_blank","noopener,noreferrer")},
    {icon:Mail,     label:"Email",    color:"#22d3ee", action:()=>window.open(`mailto:${EMAIL}?subject=Portfolio+Contact`)},
    {icon:Phone,    label:"Phone",    color:"#34d399", action:handlePhone},
    {icon:Download, label:"Resume",   color:"#a78bfa", action:()=>window.open(RESUME_URL,"_blank")},
  ];

  return (
    <section id="contact" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div className="text-center mb-16" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
          <p className="mono text-cyan-400 text-sm tracking-widest mb-3">LET'S TALK</p>
          <h2 className="heading text-4xl md:text-5xl font-bold text-white">Get In <span className="text-gradient">Touch</span></h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">Whether you have a project in mind, an opportunity to share, or just want to connect — I'd love to hear from you.</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info */}
          <motion.div className="lg:col-span-2 space-y-5" initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
            <div className="glass-card p-6">
              <h3 className="heading font-bold text-white mb-5">Connect With Me</h3>
              <div className="space-y-2">
                {socials.map(s=>(
                  <button key={s.label} onClick={s.action} className="w-full flex items-center gap-4 p-3 rounded-xl transition-all hover:bg-white/5 group text-left">
                    <div className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center group-hover:border-white/20 transition-colors shrink-0" style={{color:s.color}}>
                      <s.icon size={18}/>
                    </div>
                    <div>
                      <span className="text-slate-200 group-hover:text-white transition-colors text-sm font-medium block">{s.label}</span>
                      <span className="text-slate-500 text-xs">
                        {s.label==="Email"?EMAIL:s.label==="Phone"?"Click to call / copy":s.label==="GitHub"?"github.com/ambarishsj":s.label==="LinkedIn"?"linkedin.com/in/ambarish-sj":"Download PDF"}
                      </span>
                    </div>
                    <ExternalLink size={12} className="ml-auto text-slate-600 group-hover:text-slate-400 transition-colors shrink-0"/>
                  </button>
                ))}
              </div>
            </div>
            <div className="glass-card p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full bg-green-400 pulse-anim"/>
                <span className="text-green-400 text-sm font-medium">Available for Work</span>
              </div>
              <p className="text-slate-400 text-sm">Open to internships, freelance projects, and exciting collaborations. Let's build something amazing together!</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div className="lg:col-span-3" initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
            <div className="glass-card p-8">
              <AnimatePresence mode="wait">
                {status==="sent" ? (
                  <motion.div key="success" className="text-center py-16" initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} exit={{opacity:0}}>
                    <div className="text-6xl mb-4">🚀</div>
                    <h3 className="heading text-xl font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-slate-400">I'll get back to you as soon as possible.</p>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} className="space-y-5" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
                    <div className="grid sm:grid-cols-2 gap-5">
                      {[{id:"name",label:"Full Name",placeholder:"Your full name",type:"text",icon:User},{id:"email",label:"Email Address",placeholder:"your@email.com",type:"email",icon:Mail}].map(f=>(
                        <div key={f.id}>
                          <label className="text-sm text-slate-400 mb-2 block flex items-center gap-2"><f.icon size={12}/>{f.label}</label>
                          <input type={f.type} required placeholder={f.placeholder} value={form[f.id as keyof typeof form]} onChange={e=>setForm(p=>({...p,[f.id]:e.target.value}))} disabled={status==="sending"}
                            className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all disabled:opacity-50" style={{background:"rgba(255,255,255,0.04)"}} />
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="text-sm text-slate-400 mb-2 block flex items-center gap-2"><MessageSquare size={12}/>Subject</label>
                      <input type="text" required placeholder="What's this about?" value={form.subject} onChange={e=>setForm(p=>({...p,subject:e.target.value}))} disabled={status==="sending"}
                        className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-all disabled:opacity-50" style={{background:"rgba(255,255,255,0.04)"}} />
                    </div>
                    <div>
                      <label className="text-sm text-slate-400 mb-2 block flex items-center gap-2"><Send size={12}/>Message</label>
                      <textarea required rows={5} placeholder="Tell me about your project, idea, or just say hi..." value={form.message} onChange={e=>setForm(p=>({...p,message:e.target.value}))} disabled={status==="sending"}
                        className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-all resize-none disabled:opacity-50" style={{background:"rgba(255,255,255,0.04)"}} />
                    </div>
                    <motion.button type="submit" disabled={status==="sending"} className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm disabled:opacity-60" whileHover={status!=="sending"?{scale:1.02}:{}} whileTap={status!=="sending"?{scale:0.98}:{}}>
                      <span className="flex items-center gap-2">
                        {status==="sending"?<><Loader2 size={16} className="animate-spin"/>Sending...</>:<><Send size={16}/>Send Message</>}
                      </span>
                    </motion.button>
                    <p className="text-center text-xs text-slate-600 mono">Powered by EmailJS · Secure & Direct</p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const scrollTo = (id:string) => document.getElementById(id)?.scrollIntoView({behavior:"smooth"});
  return (
    <footer className="relative py-10 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
          <button onClick={()=>scrollTo("home")} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg glass border border-cyan-500/30 flex items-center justify-center">
              <span className="text-xs font-bold text-gradient heading">A</span>
            </div>
            <span className="heading font-semibold text-white">Ambarish SJ</span>
          </button>
          <div className="flex flex-wrap justify-center gap-2">
            {NAV_ITEMS.map(item=>(<button key={item} onClick={()=>scrollTo(item.toLowerCase())} className="text-xs text-slate-500 hover:text-slate-300 transition-colors px-2 py-1">{item}</button>))}
          </div>
          <div className="flex items-center gap-3">
            {[{icon:Github,href:GITHUB_URL},{icon:Linkedin,href:LINKEDIN_URL},{icon:Mail,href:`mailto:${EMAIL}`}].map((s,i)=>(
              <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full glass border border-white/10 flex items-center justify-center text-slate-500 hover:text-cyan-400 hover:border-cyan-500/30 transition-all">
                <s.icon size={14}/>
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <p className="text-slate-500 text-xs">Made with <span className="text-red-400">❤️</span> by <span className="text-white font-medium">Ambarish SJ</span> · © {new Date().getFullYear()}</p>
          <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} className="w-8 h-8 rounded-full glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all" aria-label="Back to top">
            <ArrowUp size={14}/>
          </button>
        </div>
      </div>
    </footer>
  );
}

// ─── ZISKO Holographic AI Companion ──────────────────────────────────────────

function ZISKO() {
  const entityRef   = useRef<HTMLDivElement>(null);
  const [eye,        setEye]        = useState({x:0, y:0});
  const [chatOpen,   setChatOpen]   = useState(false);
  const [history,    setHistory]    = useState<{q:string;a:string;shown:boolean}[]>([]);
  const [typedText,  setTypedText]  = useState("");
  const [streaming,  setStreaming]  = useState(false);
  const [bubbleIdx,  setBubbleIdx]  = useState(0);
  const [showBubble, setShowBubble] = useState(true);
  const [funAction,  setFunAction]  = useState<string|null>(null);
  const [mounted,    setMounted]    = useState(false);

  const BUBBLES = ["Hello! 👋","Welcome!","Need any help?","Ask me anything.","Let's explore this portfolio.","I know everything about this portfolio."];
  const FUN_ACTIONS = ["👋","💻","🤔","💡","✨","🎉","📖","🚀"];

  // materialize on load
  useEffect(()=>{ const t=setTimeout(()=>setMounted(true),400); return ()=>clearTimeout(t); },[]);

  // speech bubble cycling
  useEffect(()=>{
    const cycle=()=>{ setShowBubble(true); setTimeout(()=>setShowBubble(false),3000); };
    cycle();
    const t=setInterval(()=>{ setBubbleIdx(i=>(i+1)%BUBBLES.length); cycle(); },6000);
    return ()=>clearInterval(t);
  },[]);

  // random fun actions
  useEffect(()=>{
    const t=setInterval(()=>{
      const emoji=FUN_ACTIONS[Math.floor(Math.random()*FUN_ACTIONS.length)];
      setFunAction(emoji);
      setTimeout(()=>setFunAction(null),2200);
    },Math.random()*5000+10000);
    return ()=>clearInterval(t);
  },[]);

  // cursor tracking
  useEffect(()=>{
    const h=(e:MouseEvent)=>{
      if (!entityRef.current) return;
      const r=entityRef.current.getBoundingClientRect();
      const cx=r.left+r.width/2, cy=r.top+r.height/2;
      const angle=Math.atan2(e.clientY-cy, e.clientX-cx);
      const d=Math.min(5, Math.hypot(e.clientX-cx, e.clientY-cy)/60);
      setEye({x:Math.cos(angle)*d, y:Math.sin(angle)*d});
    };
    window.addEventListener("mousemove",h);
    return ()=>window.removeEventListener("mousemove",h);
  },[]);

  // streaming ask
  const ask=(qa: typeof ZISKO_QA[0])=>{
    if(streaming) return;
    setHistory(h=>[...h,{q:qa.q,a:"",shown:false}]);
    setStreaming(true);
    setTypedText("");
    let i=0;
    const full=qa.a;
    const iv=setInterval(()=>{
      i++;
      setTypedText(full.slice(0,i));
      if(i>=full.length){
        clearInterval(iv);
        setStreaming(false);
        setHistory(h=>h.map((item,idx)=>idx===h.length-1?{...item,a:full,shown:true}:item));
        if(qa.action){ setTimeout(()=>{ qa.action!(); },400); }
      }
    },18);
  };

  // orbiting particle positions
  const ORBIT_PTS = [0,60,120,180,240,300].map(deg=>({
    cx: 88+62*Math.cos(deg*Math.PI/180),
    cy: 88+62*Math.sin(deg*Math.PI/180),
    delay: `${-deg/60}s`,
  }));

  return (
    <>
      <motion.div
        className="fixed right-3 top-1/2 z-40 flex flex-col items-center gap-2 select-none"
        style={{translateY:"-50%"}}
        initial={{opacity:0,scale:0,x:40}}
        animate={mounted?{opacity:1,scale:1,x:0}:{opacity:0,scale:0,x:40}}
        transition={{type:"spring",stiffness:120,damping:18,delay:0.2}}
      >
        {/* Speech bubble */}
        <AnimatePresence>
          {showBubble&&!chatOpen&&(
            <motion.div
              className="max-w-[160px] px-3 py-2 rounded-2xl rounded-br-sm text-xs text-center font-medium whitespace-pre-wrap"
              style={{background:"rgba(109,40,217,0.55)",backdropFilter:"blur(12px)",border:"1px solid rgba(167,139,250,0.35)",color:"#e9d5ff",boxShadow:"0 0 20px rgba(139,92,246,0.3)"}}
              initial={{opacity:0,scale:0.7,y:8}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:0.7,y:8}}
              transition={{type:"spring",stiffness:200,damping:20}}
            >
              {BUBBLES[bubbleIdx]}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Holographic entity */}
        <motion.div
          ref={entityRef}
          className="relative cursor-pointer"
          style={{filter:"drop-shadow(0 0 24px rgba(139,92,246,0.6))"}}
          animate={{y:[0,-8,0]}}
          transition={{duration:3.5,repeat:Infinity,ease:"easeInOut"}}
          onClick={()=>setChatOpen(true)}
          whileHover={{scale:1.08,filter:"drop-shadow(0 0 36px rgba(167,139,250,0.9))"}}
          whileTap={{scale:0.95}}
        >
          {/* Fun action overlay */}
          <AnimatePresence>
            {funAction&&(
              <motion.div className="absolute -top-8 left-1/2 -translate-x-1/2 text-2xl z-10 pointer-events-none"
                initial={{opacity:0,y:4,scale:0.5}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-12,scale:0.5}}
                transition={{type:"spring",stiffness:300,damping:20}}
              >{funAction}</motion.div>
            )}
          </AnimatePresence>

          <svg width="160" height="160" viewBox="0 0 176 176" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Outer aura gradient */}
            <defs>
              <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#c4b5fd" stopOpacity="1"/>
                <stop offset="45%" stopColor="#7c3aed" stopOpacity="0.9"/>
                <stop offset="100%" stopColor="#4c1d95" stopOpacity="0.6"/>
              </radialGradient>
              <radialGradient id="auraGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.35"/>
                <stop offset="100%" stopColor="#6d28d9" stopOpacity="0"/>
              </radialGradient>
              <radialGradient id="irisGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="1"/>
                <stop offset="60%" stopColor="#818cf8" stopOpacity="0.9"/>
                <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.7"/>
              </radialGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>

            {/* Soft outer aura */}
            <circle cx="88" cy="88" r="80" fill="url(#auraGrad)" className="zk-aura"/>

            {/* Outer rotating ring */}
            <g>
              <ellipse cx="88" cy="88" rx="72" ry="28" stroke="rgba(139,92,246,0.55)" strokeWidth="1.5" fill="none" strokeDasharray="8 4"/>
              <animateTransform attributeName="transform" type="rotate" from="0 88 88" to="360 88 88" dur="8s" repeatCount="indefinite"/>
            </g>

            {/* Mid rotating ring (tilted) */}
            <g>
              <ellipse cx="88" cy="88" rx="60" ry="22" stroke="rgba(167,139,250,0.4)" strokeWidth="1" fill="none" strokeDasharray="5 6" transform="rotate(60,88,88)"/>
              <animateTransform attributeName="transform" type="rotate" from="60 88 88" to="420 88 88" dur="6s" repeatCount="indefinite"/>
            </g>

            {/* Inner ring */}
            <g>
              <ellipse cx="88" cy="88" rx="48" ry="16" stroke="rgba(196,181,253,0.45)" strokeWidth="1" fill="none" transform="rotate(-30,88,88)"/>
              <animateTransform attributeName="transform" type="rotate" from="-30 88 88" to="330 88 88" dur="10s" repeatCount="indefinite"/>
            </g>

            {/* Orbiting particles */}
            {ORBIT_PTS.map((p,i)=>(
              <g key={i}>
                <circle cx={p.cx} cy={p.cy} r="2.5" fill="#a78bfa" opacity="0.8" filter="url(#glow)">
                  <animateTransform attributeName="transform" type="rotate" from={`0 88 88`} to={`360 88 88`} dur="8s" begin={p.delay} repeatCount="indefinite"/>
                </circle>
              </g>
            ))}

            {/* Core orb breathing */}
            <circle cx="88" cy="88" r="34" fill="url(#coreGrad)" className="zk-core" filter="url(#glow)"/>

            {/* Core inner shine */}
            <circle cx="88" cy="88" r="24" fill="rgba(196,181,253,0.2)" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
            <circle cx="80" cy="80" r="6" fill="white" opacity="0.18"/>

            {/* Iris / AI Eye — moves with cursor */}
            <g style={{transform:`translate(${eye.x}px,${eye.y}px)`,transition:"transform 0.12s ease-out"}}>
              <circle cx="88" cy="88" r="14" fill="url(#irisGrad)" opacity="0.95"/>
              <circle cx="88" cy="88" r="7" fill="rgba(34,211,238,0.9)" filter="url(#glow)"/>
              <circle cx="91" cy="85" r="2.5" fill="white" opacity="0.95"/>
              <circle cx="84" cy="91" r="1" fill="white" opacity="0.5"/>
            </g>

            {/* Scan line */}
            <line x1="60" y1="88" x2="116" y2="88" stroke="rgba(34,211,238,0.25)" strokeWidth="0.8" strokeDasharray="3 4">
              <animate attributeName="opacity" values="0.25;0.7;0.25" dur="2.5s" repeatCount="indefinite"/>
            </line>
          </svg>
        </motion.div>

        {/* ZISKO label */}
        <div className="px-3 py-0.5 rounded-full text-xs mono font-semibold tracking-widest"
          style={{background:"rgba(109,40,217,0.4)",backdropFilter:"blur(8px)",border:"1px solid rgba(167,139,250,0.3)",color:"#c4b5fd"}}>
          ZISKO
        </div>
      </motion.div>

      {/* Chat panel */}
      <AnimatePresence>
        {chatOpen&&(
          <motion.div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
            <div className="absolute inset-0 backdrop-blur-sm bg-black/40" onClick={()=>setChatOpen(false)}/>
            <motion.div
              className="relative w-full max-w-md flex flex-col gap-4 p-6 rounded-3xl z-10"
              style={{background:"rgba(46,16,101,0.72)",backdropFilter:"blur(24px)",border:"1px solid rgba(139,92,246,0.4)",boxShadow:"0 0 60px rgba(109,40,217,0.35), inset 0 0 40px rgba(139,92,246,0.05)",maxHeight:"85vh"}}
              initial={{y:60,scale:0.9,opacity:0}} animate={{y:0,scale:1,opacity:1}} exit={{y:60,scale:0.9,opacity:0}}
              transition={{type:"spring",stiffness:200,damping:22}}
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{background:"rgba(109,40,217,0.5)",border:"1px solid rgba(167,139,250,0.4)"}}>
                    <span className="text-lg">✦</span>
                  </div>
                  <div>
                    <h3 className="heading font-bold text-sm tracking-wide" style={{color:"#e9d5ff"}}>ZISKO</h3>
                    <p className="text-xs mono" style={{color:"#a78bfa"}}>Holographic AI · Always here</p>
                  </div>
                </div>
                <button onClick={()=>setChatOpen(false)} className="transition-colors p-1" style={{color:"#a78bfa"}}><X size={18}/></button>
              </div>

              {/* History */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 min-h-[80px]" style={{maxHeight:"220px"}}>
                {history.length===0&&(
                  <div className="text-center py-6">
                    <div className="text-3xl mb-2">✦</div>
                    <p className="text-sm" style={{color:"#c4b5fd"}}>Hi! I'm ZISKO — Ambarish's AI companion.</p>
                    <p className="text-xs mt-1" style={{color:"#7c3aed"}}>Pick a prompt below to get started.</p>
                  </div>
                )}
                {history.map((item,i)=>(
                  <div key={i} className="space-y-2">
                    <div className="flex justify-end">
                      <span className="px-3 py-2 rounded-2xl rounded-tr-sm text-sm max-w-[80%]" style={{background:"rgba(109,40,217,0.45)",border:"1px solid rgba(139,92,246,0.3)",color:"#ede9fe"}}>{item.q}</span>
                    </div>
                    {item.shown&&(
                      <div className="flex justify-start">
                        <span className="px-3 py-2 rounded-2xl rounded-tl-sm text-sm max-w-[80%]" style={{background:"rgba(139,92,246,0.15)",border:"1px solid rgba(167,139,250,0.2)",color:"#ddd6fe"}}>{item.a}</span>
                      </div>
                    )}
                    {!item.shown&&i===history.length-1&&(
                      <div className="flex justify-start">
                        <span className="px-3 py-2 rounded-2xl rounded-tl-sm text-sm max-w-[80%] mono" style={{background:"rgba(139,92,246,0.1)",border:"1px solid rgba(167,139,250,0.15)",color:"#a78bfa"}}>
                          {typedText}<span className="animate-pulse">▍</span>
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Suggested prompts */}
              <div className="space-y-2">
                <p className="text-xs mono" style={{color:"#7c3aed"}}>— quick actions</p>
                <div className="flex flex-col gap-1.5">
                  {ZISKO_QA.map(qa=>(
                    <button key={qa.q} onClick={()=>ask(qa)} disabled={streaming}
                      className="text-left px-3 py-2 rounded-xl text-xs transition-all disabled:opacity-50"
                      style={{background:"rgba(109,40,217,0.25)",border:"1px solid rgba(139,92,246,0.25)",color:"#c4b5fd"}}
                      onMouseEnter={e=>(e.currentTarget.style.background="rgba(109,40,217,0.45)")}
                      onMouseLeave={e=>(e.currentTarget.style.background="rgba(109,40,217,0.25)")}
                    >
                      <MessageSquare size={10} className="inline mr-2" style={{color:"#8b5cf6"}}/>{qa.q}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="min-h-screen" style={{background:"#030712",color:"#e2f4ff",fontFamily:"'Inter',sans-serif"}}>
      <style>{STYLES}</style>
      <Toaster position="top-right" theme="dark" toastOptions={{style:{background:"rgba(3,7,18,0.9)",border:"1px solid rgba(34,211,238,0.2)",color:"#e2f4ff",backdropFilter:"blur(20px)"}}} />

      <AnimatePresence>
        {!loaded&&<LoadingScreen onDone={()=>setLoaded(true)}/>}
      </AnimatePresence>

      {loaded&&(
        <>
          <CustomCursor/>
          <ScrollProgress/>
          <Aurora/>
          <Particles/>
          <Navbar/>
          <ZISKO/>

          <main className="relative z-10">
            <HeroSection/>
            <AboutSection/>
            <SkillsSection/>
            <ProjectsSection/>
            <CertificationsSection/>
            <TimelineSection/>
            <AchievementsSection/>
            <ContactSection/>
          </main>
          <Footer/>
        </>
      )}
    </div>
  );
}
