import React, { useState, useEffect, useRef, useMemo } from "react";

// Helper for formatting terminal timestamps
const getTimestamp = () => {
  const now = new Date();
  return now.toTimeString().split(" ")[0] + "." + String(now.getMilliseconds()).padStart(3, "0");
};

// --- BRAND IDENTITY LOGO (MODULE 1) ---
const Logo = ({ className = "h-8 w-8" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="nexus-logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4F46E5" />
        <stop offset="100%" stopColor="#6366F1" />
      </linearGradient>
    </defs>
    
    {/* Grid mesh network */}
    <circle cx="20" cy="50" r="5" fill="url(#nexus-logo-gradient)" className="animate-pulse" />
    <circle cx="50" cy="20" r="5" fill="url(#nexus-logo-gradient)" />
    <circle cx="50" cy="80" r="5" fill="url(#nexus-logo-gradient)" />
    <circle cx="80" cy="50" r="5" fill="url(#nexus-logo-gradient)" />
    
    <path d="M20 50 L50 20 L80 50 L50 80 Z" stroke="url(#nexus-logo-gradient)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
    <line x1="50" y1="20" x2="50" y2="80" stroke="url(#nexus-logo-gradient)" strokeWidth="0.8" opacity="0.3" />
    <line x1="20" y1="50" x2="80" y2="50" stroke="url(#nexus-logo-gradient)" strokeWidth="0.8" opacity="0.3" />

    {/* Terminal prompt symbol '>' overlapping */}
    <path 
      d="M37 33L57 50L37 67" 
      stroke="url(#nexus-logo-gradient)" 
      strokeWidth="7.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

// --- SOCIAL LOGOS INLINE SVGS ---
const GitHubIcon = () => (
  <svg className="h-4 w-4 fill-current text-slate-800" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const GoogleIcon = () => (
  <svg className="h-3.5 w-3.5 fill-current text-slate-800" viewBox="0 0 24 24">
    <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-6.887 4.114-4.695 0-8.503-3.808-8.503-8.503s3.808-8.503 8.503-8.503c2.235 0 4.148.825 5.565 2.213L19.98 1.596C17.912.052 15.228-.535 12.24-.535 5.253-.535-.536 5.253-.536 12.24s5.79 12.775 12.776 12.775c7.34 0 12.19-5.163 12.19-12.399 0-.825-.098-1.523-.298-2.33H12.24z" />
  </svg>
);

// --- SECURE AUTHENTICATION SCREEN MESH BACKGROUND ---
const MeshBackground = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    const particles = [];
    const count = 40;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw grid line intersections
      ctx.strokeStyle = "rgba(226, 232, 240, 0.4)";
      ctx.lineWidth = 0.5;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw mesh particles and vectors
      for (let i = 0; i < count; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(99, 102, 241, 0.15)";
        ctx.fill();

        for (let j = i + 1; j < count; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            const opacity = (1 - dist / 130) * 0.12;
            ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full -z-10 bg-slate-50/50" />;
};

// --- MODULE 2: GRAPH-RAG DEPS VISUALIZER ---
const GraphRAGDepsMap = () => (
  <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-xl space-y-3 font-mono text-[10px]">
    <div className="flex justify-between items-center text-[9px] text-slate-500 uppercase tracking-wider font-bold">
      <span>Knowledge Graph Vault</span>
      <span className="text-indigo-600">Sync</span>
    </div>
    
    <div className="relative flex flex-col gap-3 py-1">
      {/* Dependency Nodes */}
      <div className="flex items-center gap-2">
        <span className="h-5 w-18 bg-white border border-indigo-200 rounded flex items-center justify-center text-indigo-600 font-bold tracking-wider">
          AuthService
        </span>
        <span className="text-slate-300 font-sans">──►</span>
        <span className="h-5 w-18 bg-white border border-slate-200 rounded flex items-center justify-center text-slate-700">
          DB_Pool
        </span>
      </div>

      <div className="flex items-center gap-2 pl-6">
        <span className="text-slate-400 font-sans">└──►</span>
        <span className="h-5 w-18 bg-white border border-slate-200 rounded flex items-center justify-center text-slate-700">
          RedisCache
        </span>
      </div>
    </div>
  </div>
);

// Custom Markdown Spec compiler
const renderMarkdownToHTML = (markdown) => {
  if (!markdown) return "<p class='text-slate-400 italic text-xs font-mono'>Awaiting pipeline data...</p>";
  
  let html = markdown;
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong class='text-slate-900 font-semibold'>$1</strong>");

  const lines = html.split("\n");
  let inTable = false;
  let tableRows = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith("|") && line.endsWith("|")) {
      if (!inTable) {
        inTable = true;
        tableRows = [];
      }
      if (line.includes("---") || line.includes(":-")) continue;
      
      const cells = line.split("|").slice(1, -1).map(c => c.trim());
      if (tableRows.length === 0) {
        const ths = cells.map(c => `<th class="px-4 py-2 bg-slate-100 text-left text-xs font-semibold text-slate-700 border-b border-slate-200 uppercase font-mono tracking-wider">${c}</th>`).join("");
        tableRows.push(`<tr class="border-b border-slate-200">${ths}</tr>`);
      } else {
        const tds = cells.map(c => `<td class="px-4 py-2 text-xs font-mono text-slate-700 border-b border-slate-100">${c}</td>`).join("");
        tableRows.push(`<tr class="hover:bg-slate-50 transition-colors">${tds}</tr>`);
      }
    } else {
      if (inTable) {
        const tableHTML = `<div class="overflow-x-auto my-4 border border-slate-200 rounded-xl bg-slate-50/50"><table class="min-w-full border-collapse">${tableRows.join("")}</table></div>`;
        lines[i - tableRows.length - 2] = tableHTML;
        for (let j = i - tableRows.length - 1; j < i; j++) lines[j] = "";
        inTable = false;
      }
    }
  }
  html = lines.join("\n");

  html = html.replace(/^### (.*?)$/gm, "<h4 class='text-xs font-bold text-indigo-650 mt-4 mb-2 uppercase tracking-wide font-mono'>$1</h4>");
  html = html.replace(/^## (.*?)$/gm, "<h3 class='text-sm font-bold text-slate-800 mt-6 mb-3 border-b border-slate-200 pb-1.5 font-mono'>$1</h3>");
  html = html.replace(/^# (.*?)$/gm, "<h2 class='text-base font-extrabold text-slate-900 mt-8 mb-4 border-b border-slate-200 pb-2 font-mono uppercase tracking-wider'>$1</h2>");
  html = html.replace(/^\* (.*?)$/gm, "<li class='list-disc list-inside ml-4 text-slate-700 text-xs my-1'>$1</li>");
  html = html.replace(/^- (.*?)$/gm, "<li class='list-disc list-inside ml-4 text-slate-700 text-xs my-1'>$1</li>");
  html = html.replace(/`(.*?)`/g, "<code class='bg-slate-100 text-indigo-600 px-1.5 py-0.5 rounded text-[11px] font-mono border border-slate-200'>$1</code>");
  html = html.split("\n\n").map(p => {
    if (p.trim().startsWith("<h") || p.trim().startsWith("<li") || p.trim().startsWith("<div") || p.trim().startsWith("<table") || p.trim() === "") return p;
    return `<p class="my-2.5 text-slate-700 leading-relaxed text-xs font-sans">${p}</p>`;
  }).join("\n");

  return html;
};

// --- IDE SYNTAX CODE CONTAINER (GitHub Light Aesthetic) ---
const SyntaxRenderer = ({ code }) => {
  if (!code) return <p className="text-slate-400 italic text-xs font-mono">Run agentic pipeline to render syntax...</p>;

  const lines = code.split("\n");

  const escapeHtml = (text) => {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  const tokenizeLine = (line) => {
    if (!line) return "";
    const tokenRegex = /([#].*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(@\w+)|\b(def|class|return|if|else|elif|import|from|try|except|as|raise|is|not|in|for|while|pass|float|list|dict|str|int|Union|List|Optional|Tuple)\b|([a-zA-Z_]\w*)(?=\s*\()|([a-zA-Z_]\w*)|(\s+)|(.)/g;

    let html = "";
    let match;
    tokenRegex.lastIndex = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
      const [
        full,
        comment,
        string,
        decorator,
        keyword,
        funcName,
        identifier,
        whitespace,
        other
      ] = match;

      if (comment !== undefined) {
        html += `<span class="text-[#6e7781] italic">${escapeHtml(comment)}</span>`;
      } else if (string !== undefined) {
        html += `<span class="text-[#0a3069]">${escapeHtml(string)}</span>`;
      } else if (decorator !== undefined) {
        html += `<span class="text-[#8250df]">${escapeHtml(decorator)}</span>`;
      } else if (keyword !== undefined) {
        const redKeywords = ["def", "class", "return", "if", "else", "elif", "import", "from", "try", "except", "as", "raise", "is", "not", "in", "for", "while", "pass"];
        if (redKeywords.includes(keyword)) {
          html += `<span class="text-[#cf222e] font-semibold">${escapeHtml(keyword)}</span>`;
        } else {
          html += `<span class="text-[#0a3069] font-medium">${escapeHtml(keyword)}</span>`;
        }
      } else if (funcName !== undefined) {
        html += `<span class="text-[#8250df] font-semibold">${escapeHtml(funcName)}</span>`;
      } else if (identifier !== undefined) {
        html += escapeHtml(identifier);
      } else if (whitespace !== undefined) {
        html += whitespace;
      } else if (other !== undefined) {
        html += escapeHtml(other);
      }
    }
    return html;
  };

  return (
    <pre className="font-mono text-[11px] leading-5 text-slate-800 overflow-x-auto p-4 rounded-xl bg-slate-50 border border-slate-200">
      <code className="block select-text">
        {lines.map((line, i) => (
          <div key={i} className="table-row hover:bg-slate-100/50">
            <span className="table-cell text-slate-350 select-none text-right pr-4 border-r border-slate-200/80 w-10">{i + 1}</span>
            <span 
              className="table-cell pl-4 text-left font-mono"
              dangerouslySetInnerHTML={{ __html: tokenizeLine(line) || "&nbsp;" }}
            />
          </div>
        ))}
      </code>
    </pre>
  );
};

// --- AUTHENTICATION FLOW (Stripe & shadcn/ui Inspired Login / Register Card) ---
const AuthFlow = ({ onAuthSuccess }) => {
  const [tab, setTab] = useState("signin"); // "signin" | "signup" | "forgot"
  const [email, setEmail] = useState("sarah@enterprise-nexus.com");
  const [password, setPassword] = useState("••••••••••••");
  const [name, setName] = useState("Sarah Rivers");
  const [org, setOrg] = useState("NEXUS-CORP-9");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [acceptTerms, setAcceptTerms] = useState(false);
  
  // Custom alerts/toasts
  const [toast, setToast] = useState(null);

  // Password strength analyzer state
  const [strength, setStrength] = useState({ score: 0, text: "Weak", color: "bg-red-500" });

  useEffect(() => {
    if (!password || password === "••••••••••••") {
      setStrength({ score: 0, text: "Unset", color: "bg-slate-200" });
      return;
    }

    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    let text = "Weak";
    let color = "bg-red-500";
    if (score >= 4) {
      text = "Strong";
      color = "bg-emerald-500";
    } else if (score >= 2) {
      text = "Medium";
      color = "bg-amber-500";
    }

    setStrength({ score, text, color });
  }, [password]);

  // Toast autoclose handler
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(t);
    }
  }, [toast]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      setToast({ type: "error", message: "Please enter a valid corporate email address." });
      return;
    }

    if (tab === "signin") {
      if (password.length < 6) {
        setToast({ type: "error", message: "Password must be at least 6 characters." });
        return;
      }
      setToast({ type: "success", message: "Sign-in successful. Synchronizing gateways..." });
      setTimeout(() => {
        onAuthSuccess({ email, name, org });
      }, 1000);
    } else if (tab === "signup") {
      if (name.trim().length < 3) {
        setToast({ type: "error", message: "Please enter a valid display name (min 3 characters)." });
        return;
      }
      if (password.length < 8) {
        setToast({ type: "error", message: "Security protocol: Password must be at least 8 characters." });
        return;
      }
      if (!acceptTerms) {
        setToast({ type: "warning", message: "You must accept the Terms of Service to provision a workspace." });
        return;
      }
      setToast({ type: "success", message: "Workspace provisioned. Initializing secure database saving..." });
      setTimeout(() => {
        onAuthSuccess({ email, name, org });
      }, 1200);
    } else if (tab === "forgot") {
      setToast({ type: "success", message: `Verification instructions dispatched to ${email}.` });
      setTimeout(() => {
        setTab("signin");
      }, 2000);
    }
  };

  const triggerSocialAuth = (provider) => {
    setToast({ type: "success", message: `Redirecting to secure ${provider} SSO gateway...` });
    setTimeout(() => {
      onAuthSuccess({ 
        email: `sso-${provider.toLowerCase()}@enterprise-nexus.com`, 
        name: `${provider} Operator`, 
        org: "SSO-NEXUS-CORP" 
      });
    }, 1200);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 bg-slate-50/60 overflow-hidden font-mono">
      
      {/* Dynamic particles and background grid overlay */}
      <MeshBackground />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent -z-10" />
      
      {/* Toast notifications */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-md animate-slideIn ${
          toast.type === "error" 
            ? "bg-red-50 border-red-200 text-red-700" 
            : toast.type === "warning"
            ? "bg-amber-50 border-amber-200 text-amber-700"
            : "bg-emerald-50 border-emerald-200 text-emerald-700"
        }`}>
          <span className="text-sm">
            {toast.type === "error" ? "🛑" : toast.type === "warning" ? "⚠️" : "✨"}
          </span>
          <p className="text-xs font-mono font-medium tracking-wider">{toast.message}</p>
          <button onClick={() => setToast(null)} className="ml-3 opacity-60 hover:opacity-100 transition-opacity font-bold">×</button>
        </div>
      )}

      {/* Auth Card Container */}
      <div className="relative w-full max-w-[440px] flex flex-col items-center z-10 animate-fadeIn">
        
        {/* Brand Header */}
        <div className="flex items-center gap-3 mb-8 select-none">
          <Logo className="h-10 w-10" />
          <div>
            <h1 className="text-base font-extrabold tracking-wider text-slate-900 font-mono">AGENTICDEV <span className="text-indigo-650">NEXUS</span></h1>
            <p className="text-[9px] text-slate-500 font-mono tracking-widest uppercase font-bold">Enterprise Gateway</p>
          </div>
        </div>

        {/* elevated central card widget */}
        <div className="w-full bg-white border border-slate-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 relative">
          
          {tab !== "forgot" ? (
            <>
              {/* Dynamic segmented tabs */}
              <div className="flex bg-slate-50 border border-slate-200/80 p-1 rounded-lg mb-6 text-xs font-mono font-bold select-none relative">
                <button
                  type="button"
                  onClick={() => { setTab("signin"); setToast(null); }}
                  className={`flex-1 py-2 text-center rounded-md transition-all ${
                    tab === "signin" 
                      ? "bg-white text-indigo-600 shadow-sm border border-slate-100" 
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => { setTab("signup"); setToast(null); }}
                  className={`flex-1 py-2 text-center rounded-md transition-all ${
                    tab === "signup" 
                      ? "bg-white text-indigo-600 shadow-sm border border-slate-100" 
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Create Account
                </button>
              </div>

              {/* Authentication views form inputs */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {tab === "signup" && (
                  <div className="flex flex-col">
                    <label 
                      htmlFor="auth-name-input"
                      className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block mb-1.5"
                    >
                      Display Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="px-3.5 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all duration-150 placeholder-slate-400"
                      placeholder="Sarah Rivers"
                      id="auth-name-input"
                    />
                  </div>
                )}

                <div className="flex flex-col">
                  <label 
                    htmlFor="auth-email-input"
                    className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block mb-1.5"
                  >
                    Business Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="px-3.5 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all duration-150 placeholder-slate-400"
                    placeholder="username@nexus-corp.com"
                    id="auth-email-input"
                  />
                </div>

                <div className="flex flex-col">
                  <label 
                    htmlFor="auth-password-input"
                    className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block mb-1.5"
                  >
                    Account Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3.5 pr-10 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all duration-150 placeholder-slate-400"
                      placeholder="••••••••••••"
                      id="auth-password-input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 text-slate-400 hover:text-slate-650 transition-colors"
                    >
                      {showPassword ? (
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                      ) : (
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {/* Password strength indicator (signup only) */}
                {tab === "signup" && (
                  <div className="space-y-1.5 pt-0.5 animate-fadeIn">
                    <div className="flex justify-between text-[9px] font-mono text-slate-500 uppercase font-bold">
                      <span>Password Strength:</span>
                      <span className={`font-bold ${strength.score >= 4 ? "text-emerald-600" : strength.score >= 2 ? "text-amber-500" : "text-red-500"}`}>
                        {strength.text}
                      </span>
                    </div>
                    <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden flex gap-0.5">
                      <div className={`h-full flex-1 transition-all duration-300 ${strength.score >= 1 ? strength.color : "bg-slate-200"}`} />
                      <div className={`h-full flex-1 transition-all duration-300 ${strength.score >= 2.5 ? strength.color : "bg-slate-200"}`} />
                      <div className={`h-full flex-1 transition-all duration-300 ${strength.score >= 4 ? strength.color : "bg-slate-200"}`} />
                    </div>
                  </div>
                )}

                {/* Tab action options */}
                {tab === "signin" ? (
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 select-none font-bold">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="sr-only"
                      />
                      <div className={`h-3.5 w-3.5 rounded border border-slate-350 flex items-center justify-center transition-colors group-hover:border-indigo-500 ${rememberMe ? "bg-indigo-50 border-indigo-600" : "bg-white"}`}>
                        {rememberMe && (
                          <svg className="h-2 w-2 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={() => { setTab("forgot"); setToast(null); }}
                      className="text-indigo-650 hover:text-indigo-700 transition-colors font-bold uppercase tracking-wider text-[9px]"
                    >
                      Forgot Password?
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex flex-col">
                      <label 
                        className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block mb-1.5"
                        htmlFor="auth-org-input"
                      >
                        Workspace Organization ID
                      </label>
                      <input
                        type="text"
                        required
                        value={org}
                        onChange={(e) => setOrg(e.target.value)}
                        className="px-3.5 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all duration-150 placeholder-slate-400"
                        placeholder="NEXUS-CORP-9"
                        id="auth-org-input"
                      />
                    </div>

                    <label className="flex items-start gap-2 text-[10px] font-mono text-slate-500 select-none cursor-pointer group font-bold">
                      <input
                        type="checkbox"
                        checked={acceptTerms}
                        onChange={(e) => setAcceptTerms(e.target.checked)}
                        className="sr-only"
                      />
                      <div className={`h-3.5 w-3.5 rounded border border-slate-350 flex items-center justify-center shrink-0 transition-colors mt-0.5 group-hover:border-indigo-500 ${acceptTerms ? "bg-indigo-50 border-indigo-600" : "bg-white"}`}>
                        {acceptTerms && (
                          <svg className="h-2 w-2 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="leading-tight">
                        I accept the <a href="#" className="text-indigo-600 hover:underline">Terms</a> and <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>
                      </span>
                    </label>
                  </div>
                )}

                {/* submit Button */}
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 font-mono text-xs uppercase tracking-wider text-white h-11 rounded-lg font-semibold shadow-sm shadow-indigo-600/10 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <span className="relative z-10 font-bold">
                    {tab === "signin" ? "SSO SECURE SIGN IN" : "PROVISION WORKSPACE CORE"}
                  </span>
                </button>
              </form>
            </>
          ) : (
            /* Forgot Password view card */
            <div className="space-y-6 animate-fadeIn">
              <div className="text-center space-y-2">
                <h3 className="text-xs font-bold font-mono tracking-widest text-slate-800 uppercase">Reset Workspace Key</h3>
                <p className="text-[10px] leading-relaxed text-slate-500">
                  Provide your verified corporate email to initialize a cryptographic verification token recovery process.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col">
                  <label 
                    className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block mb-1.5"
                    htmlFor="forgot-email-input"
                  >
                    Business Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="px-3.5 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all duration-150 placeholder-slate-400"
                    placeholder="username@nexus-corp.com"
                    id="forgot-email-input"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 font-mono text-xs uppercase tracking-wider text-white h-11 rounded-lg font-semibold shadow-sm shadow-indigo-600/10 transition-all flex items-center justify-center gap-2"
                >
                  SEND RESET VERIFICATION
                </button>

                <button
                  type="button"
                  onClick={() => { setTab("signin"); setToast(null); }}
                  className="w-full text-center text-[9px] font-mono text-slate-400 hover:text-slate-700 transition-colors uppercase tracking-widest block font-bold"
                >
                  ← Return to Sign In
                </button>
              </form>
            </div>
          )}

          {/* Social login OAuth matrix */}
          <div className="mt-8 space-y-4">
            <div className="relative flex items-center justify-center select-none">
              <span className="text-[9px] text-slate-400 font-mono tracking-widest uppercase bg-white px-3.5 py-1 border border-slate-200 rounded-full z-10 relative font-bold">
                or continue with
              </span>
              <div className="absolute inset-y-1/2 inset-x-0 h-[1px] bg-slate-200 -z-0" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button 
                type="button"
                onClick={() => triggerSocialAuth("GitHub")}
                className="bg-white hover:bg-slate-50 border border-slate-250 rounded-lg py-2.5 px-4 flex items-center justify-center gap-2 text-xs font-semibold text-slate-700 transition-all duration-200 shadow-sm font-mono h-10"
              >
                <GitHubIcon />
                GitHub
              </button>
              <button 
                type="button"
                onClick={() => triggerSocialAuth("Google")}
                className="bg-white hover:bg-slate-50 border border-slate-250 rounded-lg py-2.5 px-4 flex items-center justify-center gap-2 text-xs font-semibold text-slate-700 transition-all duration-200 shadow-sm font-mono h-10"
              >
                <GoogleIcon />
                Google
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

// --- MODULE 4: GRAPH-OF-THOUGHT (GoT) CYCLIC STATE MACHINE FLOW VISUALIZER ---
const GotPipeline = ({ currentNode, status, iterations, showInterceptModal, setShowInterceptModal, setCurrentNode, setStatus, setGeneratedCode, addLog }) => {
  const isRouterActive = currentNode === "router" || (status === "RUNNING" && currentNode === "system");
  const isDevActive = currentNode === "developer";
  const isAlphaActive = currentNode === "branch_alpha" || (status === "RUNNING" && currentNode === "developer");
  const isBetaActive = currentNode === "branch_beta" || (status === "RUNNING" && currentNode === "developer");
  const isQAActive = currentNode === "qa_validator";
  
  const isException = status === "FAIL" && iterations > 0 && !isQAActive;

  return (
    <div className={`bg-white border ${isException ? "border-red-300 shadow-[0_0_15px_rgba(239,68,68,0.08)] animate-pulse" : "border-slate-200/80"} rounded-xl p-5 shadow-sm relative overflow-hidden transition-all duration-300 space-y-4`}>
      <div className="flex justify-between items-center pb-2 border-b border-slate-100">
        <h4 className="text-[11px] font-bold font-mono tracking-wider text-slate-500 uppercase flex items-center gap-2">
          <span className={`h-1.5 w-1.5 rounded-full ${status === "RUNNING" ? "bg-indigo-600 animate-ping" : "bg-slate-400"}`} />
          Graph-of-Thought Pipeline Flow
        </h4>
        <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Iterations: {iterations} / 3</span>
      </div>

      {/* Structured flex flow mapping */}
      <div className="flex flex-col md:flex-row gap-2.5 items-center justify-between font-mono text-[10px] select-none">
        
        {/* Step 1 */}
        <div className={`flex-1 w-full p-2.5 rounded-lg border transition-all ${
          isRouterActive ? "bg-indigo-50/50 border-indigo-200 text-indigo-700 font-bold shadow-sm" : "bg-slate-50/30 border-slate-200/65 text-slate-400"
        }`}>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold">Node 1</span>
            <span className={`h-1.5 w-1.5 rounded-full ${isRouterActive ? "bg-indigo-500 animate-pulse" : "bg-slate-300"}`} />
          </div>
          <span>1. Router Node</span>
        </div>

        <div className="text-slate-300 font-bold font-mono text-center md:rotate-0 rotate-90 shrink-0">→</div>

        {/* Step 2 */}
        <div className={`flex-1 w-full p-2.5 rounded-lg border transition-all ${
          isDevActive ? "bg-indigo-50/50 border-indigo-200 text-indigo-700 font-bold shadow-sm" : isException ? "bg-rose-50/50 border-rose-200 text-rose-700 font-bold shadow-sm" : "bg-slate-50/30 border-slate-200/65 text-slate-400"
        }`}>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold">Node 2</span>
            <span className={`h-1.5 w-1.5 rounded-full ${isDevActive ? "bg-indigo-500 animate-pulse" : isException ? "bg-rose-500" : "bg-slate-300"}`} />
          </div>
          <span>2. Developer Agent</span>
        </div>

        <div className="text-slate-300 font-bold font-mono text-center md:rotate-0 rotate-90 shrink-0">→</div>

        {/* Step 3 (Branch Selection Indicator) */}
        <div className="flex-1 w-full flex flex-col gap-1.5 shrink-0">
          <div className={`p-2 rounded-lg border transition-all text-[8px] ${
            isAlphaActive ? "bg-indigo-50/50 border-indigo-200 text-indigo-700 font-bold shadow-sm" : "bg-slate-50/30 border-slate-200/65 text-slate-400"
          }`}>
            <span className="block">Alpha (Performance)</span>
          </div>
          <div className={`p-2 rounded-lg border transition-all text-[8px] ${
            isBetaActive ? "bg-indigo-50/50 border-indigo-200 text-indigo-700 font-bold shadow-sm" : "bg-slate-50/30 border-slate-200/65 text-slate-400"
          }`}>
            <span className="block">Beta (Security)</span>
          </div>
        </div>

        <div className="text-slate-300 font-bold font-mono text-center md:rotate-0 rotate-90 shrink-0">→</div>

        {/* Step 4 */}
        <div className={`flex-1 w-full p-2.5 rounded-lg border transition-all ${
          isQAActive ? "bg-indigo-50/50 border-indigo-200 text-indigo-700 font-bold shadow-sm" : "bg-slate-50/30 border-slate-200/65 text-slate-400"
        }`}>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold">Node 3</span>
            <span className={`h-1.5 w-1.5 rounded-full ${isQAActive ? "bg-indigo-500 animate-pulse" : "bg-slate-300"}`} />
          </div>
          <span>3. QA Validator</span>
        </div>

      </div>

      {/* Human override modal overlay inside GoT wrapper */}
      {showInterceptModal && (
        <div className="mt-4 bg-amber-50 border border-amber-200 p-4 rounded-xl space-y-3 animate-fadeIn">
          <div className="flex items-start gap-2.5 text-xs text-amber-900 font-mono">
            <span className="text-base">⚠️</span>
            <div>
              <h4 className="font-bold uppercase tracking-wider text-[10px]">Human-in-the-Loop Override Required</h4>
              <p className="text-[9px] text-slate-500 leading-normal mt-0.5">
                Agent is requesting configuration validations. Approve database structure modify vectors.
              </p>
            </div>
          </div>

          <div className="flex gap-2 pt-1 font-mono text-[9px] font-bold">
            <button
              onClick={() => {
                setShowInterceptModal(false);
                setCurrentNode("system");
                setStatus("PASS");
                setGeneratedCode(prev => prev + "\n# DB schema successfully modified with human approval.");
                addLog("[HITL] Manual approval received. DB schema modified.", "success");
              }}
              className="bg-amber-600 hover:bg-amber-700 text-white px-2.5 py-1 rounded transition-transform active:scale-95 shadow-sm animate-pulse"
            >
              Approve
            </button>
            <button
              onClick={() => {
                setShowInterceptModal(false);
                setCurrentNode("developer");
                addLog("[HITL] Instruction modified. Rerouting developer.", "info");
              }}
              className="bg-white border border-amber-200 text-amber-700 px-2.5 py-1 rounded transition-transform active:scale-95 shadow-sm"
            >
              Modify Spec
            </button>
            <button
              onClick={() => {
                setShowInterceptModal(false);
                setCurrentNode("system");
                setStatus("FAIL");
                addLog("[HITL] Execution sequence aborted.", "error");
              }}
              className="bg-white border border-red-200 text-red-650 px-2.5 py-1 rounded transition-transform active:scale-95 shadow-sm"
            >
              Abort Run
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  // Navigation & Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [currentSection, setCurrentSection] = useState("dashboard"); // "dashboard", "analytics", "settings"

  // Login credentials
  const [authEmail, setAuthEmail] = useState("sarah@enterprise-nexus.com");
  const [authPassword, setAuthPassword] = useState("••••••••••••");
  const [authName, setAuthName] = useState("Sarah Rivers");
  const [orgId, setOrgId] = useState("NEXUS-CORP-9");
  const [showPassword, setShowPassword] = useState(false);
  const [authErrors, setAuthErrors] = useState("");

  // Checkpoint Session persistence state (PostgresSaver)
  const [activeSession, setActiveSession] = useState("session-439");

  // Budget tracking states
  const [budgetSpent, setBudgetSpent] = useState(34.20);
  const [budgetTotal] = useState(50.00);

  // Input states
  const [task, setTask] = useState("Refactor calculate_result to prevent ZeroDivisionError. Verify exception boundary limits.");
  const [constraint, setConstraint] = useState("Time Complexity: O(N) | Exception Safe");
  const [llmStrategy, setLlmStrategy] = useState("reasoning"); // "reasoning", "flash"
  const [apiUrl, setApiUrl] = useState("http://localhost:8000");

  // Live execution variables
  const [generatedCode, setGeneratedCode] = useState("");
  const [documentation, setDocumentation] = useState("");
  const [validationErrors, setValidationErrors] = useState([]);
  const [iterations, setIterations] = useState(0);
  const [status, setStatus] = useState("IDLE"); // IDLE, RUNNING, PASS, FAIL
  const [currentNode, setCurrentNode] = useState("system"); // system, developer, branch_alpha, branch_beta, qa_validator
  
  // Right Workspace IDE active tab index (0=Code, 1=Doc, 2=Sandbox Logs, 3=Firewall Safety)
  const [activeTab, setActiveTab] = useState(0);

  // Human-in-the-Loop Intercept breakout flags
  const [showInterceptModal, setShowInterceptModal] = useState(false);
  const [simulateIntercept, setSimulateIntercept] = useState(true);

  // Model Context Protocol (MCP) tool registry mapping states
  const [mcpTools, setMcpTools] = useState([
    { id: "fs", name: "Local Filesystem Hub", status: "CONNECTED", active: true },
    { id: "pg", name: "Enterprise Postgres Schema", status: "CONNECTED", active: true },
    { id: "gh", name: "GitHub API Gateway", status: "CONNECTED", active: true }
  ]);

  // Repository toggles
  const [activeRepos, setActiveRepos] = useState([
    { name: "core-auth-service", enabled: true },
    { name: "data-pipeline-pool", enabled: false }
  ]);

  // Profile configuration states
  const [editName, setEditName] = useState("Sarah Rivers");
  const [editEmail, setEditEmail] = useState("sarah@enterprise-nexus.com");
  const [guardrailSeverity, setGuardrailSeverity] = useState(2); // 1, 2, 3
  const [apiKeys, setApiKeys] = useState([
    { id: 1, name: "Enterprise OpenAI Key", value: "sk-proj-OpenAINexusEnterpriseKey98765", masked: "sk-proj-••••••••••••••••••••", revealed: false },
    { id: 2, name: "Enterprise Gemini Key", value: "AIzaSyGeminiNexusEnterpriseKey123456", masked: "AIzaSy••••••••••••••••••••", revealed: false }
  ]);

  // Terminal logging feed
  const [terminalLogs, setTerminalLogs] = useState([
    { time: getTimestamp(), message: "[NEXUS] Multi-Agent Pipeline terminal online.", type: "info" },
    { time: getTimestamp(), message: "[NEXUS] Secure GraphRAG context mapping verified.", type: "info" }
  ]);

  const terminalEndRef = useRef(null);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [terminalLogs]);

  // Helper log generator
  const addLog = (message, type = "info") => {
    setTerminalLogs(prev => [...prev, { time: getTimestamp(), message, type }]);
  };

  // Cost and Token optimization metrics calculations
  const costEstimator = useMemo(() => {
    const charsCount = task.length + constraint.length;
    const inputTokens = Math.ceil(charsCount / 3.9) + 85;
    const outputTokens = 420;
    
    // Gemini Flash reasoning optimizer routing vs Reasoning models
    const baseRate = llmStrategy === "flash" ? 0.000003 : 0.000015;
    
    const tokenTotal = inputTokens + outputTokens;
    const runCost = tokenTotal * baseRate;

    return {
      tokens: tokenTotal,
      cost: runCost.toFixed(5),
      savings: llmStrategy === "flash" ? "62%" : "0%"
    };
  }, [task, llmStrategy]);

  // Human-in-the-loop intercept hook check
  useEffect(() => {
    if (status === "RUNNING" && simulateIntercept && currentNode === "qa_validator") {
      setStatus("FAIL");
      setShowInterceptModal(true);
      addLog("[INTERCEPT] ⚠️ Manual validation requested. AI is requesting DB Schema change.", "warning");
    }
  }, [currentNode, status]);

  // Toggle MCP active status
  const toggleMcpTool = (id) => {
    setMcpTools(prev => prev.map(t => {
      if (t.id === id) {
        const nextState = !t.active;
        addLog(`[MCP] Tool protocol: ${t.name} state set to ${nextState ? "CONNECTED" : "DISCONNECTED"}.`, nextState ? "success" : "warning");
        return { ...t, active: nextState, status: nextState ? "CONNECTED" : "DISCONNECTED" };
      }
      return t;
    }));
  };

  // Switch session handler (Postgres Saver)
  const handleSessionChange = (sessId) => {
    setActiveSession(sessId);
    addLog(`[SESSION] PostgresSaver restored database matrix: [${sessId}]`, "success");
    if (sessId === "session-438") {
      setTask("Optimize memory cache eviction pools. Prevent leaks on cyclic references.");
      setConstraint("Space Complexity: O(1) | Circular Safe");
      setGeneratedCode("# Resolved eviction cyclic checks\nimport gc\ndef clean_cache(pool: dict):\n    gc.collect()\n    pool.clear()");
    } else {
      setTask("Refactor calculate_result to prevent ZeroDivisionError. Verify exception boundary limits.");
      setConstraint("Time Complexity: O(N) | Exception Safe");
      setGeneratedCode("");
    }
  };

  // LangGraph cyclic state machine simulation endpoints
  const triggerNexusPipeline = () => {
    if (!task.trim()) {
      addLog("[LINT] Requirement prompt is empty.", "error");
      return;
    }

    setStatus("RUNNING");
    setCurrentNode("system");
    setGeneratedCode("");
    setDocumentation("");
    setValidationErrors([]);
    setIterations(0);
    setActiveTab(0);
    setShowInterceptModal(false);

    setTerminalLogs([
      { time: getTimestamp(), message: `[NEXUS] Invoking enterprise multi-agent deployment sequence.`, type: "info" },
      { time: getTimestamp(), message: `[STRATEGY] Core: [${llmStrategy === "flash" ? "Gemini Flash (Cost Optimization)" : "Gemini Pro (Deep Reasoning Engine)"}]`, type: "info" },
      { time: getTimestamp(), message: `[INTELLIGENCE] GraphRAG codebase context injections loaded.`, type: "info" }
    ]);

    const sseUrl = `${apiUrl}/api/generate-code/stream?task=${encodeURIComponent(task)}&constraints=${encodeURIComponent(constraint)}`;
    addLog(`[SSE] Establishing pipe channel: ${sseUrl}`, "info");

    let eventSource;
    try {
      eventSource = new EventSource(sseUrl);
    } catch (e) {
      addLog(`[WARN] SSE connection refused. Launching REST fallback connection...`, "warning");
      triggerRESTFallback();
      return;
    }

    eventSource.onopen = () => {
      addLog(`[SSE] Channel successfully synchronized.`, "success");
    };

    eventSource.addEventListener("step", (event) => {
      const data = JSON.parse(event.data);
      const node = data.node;
      const state = data.state;

      setCurrentNode(node);
      setIterations(state.iterations);

      if (node === "developer") {
        addLog(`[NODE] 🤖 Developer Agent: Writing exception safeguards...`, "developer");
        setGeneratedCode(state.generated_code || "");
      } else if (node === "documentation") {
        addLog(`[NODE] 📝 Doc Agent: Documenting modular logic...`, "docs");
        setDocumentation(state.documentation || "");
      } else if (node === "qa_validator") {
        addLog(`[NODE] 🔍 QA Validator Agent: Checking division boundaries...`, "qa");
        const errors = state.validation_errors || [];
        setValidationErrors(errors);
        
        if (errors.length > 0) {
          if (!simulateIntercept) {
            setStatus("FAIL");
            addLog(`[FAIL] ❌ QA Rejected compiled program:`, "error");
            errors.forEach(err => addLog(`   -> ${err}`, "error"));
          }
        } else {
          setStatus("PASS");
          addLog(`[PASS] ✅ Validator approved all constraints.`, "success");
        }
      }
    });

    eventSource.addEventListener("complete", (event) => {
      const data = JSON.parse(event.data);
      const state = data.state;

      if (!showInterceptModal) {
        setCurrentNode("system");
        setStatus(state.status);
        setIterations(state.iterations);
        setGeneratedCode(state.generated_code || "");
        setDocumentation(state.documentation || "");
        setValidationErrors(state.validation_errors || []);
        addLog(`[SYSTEM] Target loop resolved successfully. Status: [${state.status}]`, "success");
        setBudgetSpent(prev => Math.min(prev + 1.85, budgetTotal));
        eventSource.close();
      }
    });

    eventSource.onerror = () => {
      if (!showInterceptModal) {
        addLog(`[WARN] Stream interrupted. Launching REST fallback connection...`, "warning");
        eventSource.close();
        triggerRESTFallback();
      }
    };
  };

  // REST Fallback handler
  const triggerRESTFallback = async () => {
    addLog(`[REST] Dispatching POST call: ${apiUrl}/api/generate-code`, "info");
    try {
      setCurrentNode("developer");
      addLog(`[NODE] 🤖 Developer Agent running...`, "developer");

      const res = await fetch(`${apiUrl}/api/generate-code`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task, constraints: constraint })
      });

      if (!res.ok) throw new Error(`Server returned code ${res.status}`);
      const data = await res.json();

      setCurrentNode("documentation");
      addLog(`[NODE] 📝 Documentation Agent writing architecture spec...`, "docs");

      setCurrentNode("qa_validator");
      addLog(`[NODE] 🔍 QA Validator checking limits...`, "qa");

      setGeneratedCode(data.generated_code);
      setDocumentation(data.documentation);
      setValidationErrors(data.validation_errors);
      setIterations(data.iterations);
      
      if (simulateIntercept) {
        setShowInterceptModal(true);
        setStatus("FAIL");
      } else {
        setStatus(data.status);
        setCurrentNode("system");
        addLog(`[PASS] ✅ Rest call resolved successfully. QA Status: ${data.status}`, "success");
      }
      setBudgetSpent(prev => Math.min(prev + 1.85, budgetTotal));

    } catch (err) {
      setCurrentNode("system");
      setStatus("FAIL");
      addLog(`[REST] ❌ Connection failed. Check server console status.`, "error");
      addLog(`[DEBUG] Trace: ${err.message}`, "error");
    }
  };

  // Authentication success handler
  const handleAuthSuccess = ({ email, name, org }) => {
    setEditName(name);
    setEditEmail(email);
    setOrgId(org);
    setIsAuthenticated(true);
    addLog(`🔓 Session authorized for ${email}. Org Code: [${org}]`, "success");
  };

  // Toggle repository mappings
  const toggleRepo = (index) => {
    setActiveRepos(prev => prev.map((r, i) => i === index ? { ...r, enabled: !r.enabled } : r));
    addLog(`[CONFIG] Codebase dependency graph updated.`, "info");
  };

  // Toggle API Key masks
  const toggleKeyReveal = (id) => {
    setApiKeys(prev => prev.map(k => k.id === id ? { ...k, revealed: !k.revealed } : k));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100 overflow-x-hidden flex flex-col">
      
      {/* ---------------- MODULE 1: AUTHENTICATION & MULTI-TENANT WORKSPACE GATE ---------------- */}
      {!isAuthenticated ? (
        <AuthFlow onAuthSuccess={handleAuthSuccess} />
      ) : (
        
        // ---------------- AUTHENTICATED: GRAPH-RAG SIDEBAR & SPLIT LAYOUT ----------------
        <div className="flex-1 flex overflow-hidden h-screen select-none">
          
          {/* MODULE 2: GRAPH-RAG VAULT & PERSISTENCE SIDEBAR */}
          <aside className="w-64 bg-white border-r border-slate-200/80 flex flex-col shrink-0">
            {/* Header info */}
            <div className="p-5 border-b border-slate-100 flex items-center gap-3">
              <Logo className="h-9 w-9" />
              <div>
                <h2 className="text-sm font-bold tracking-wide text-slate-900 font-sans">AgenticDev Pro</h2>
                <span className="text-[9px] text-indigo-600 font-mono tracking-widest uppercase font-bold">NEXUS 2.0</span>
              </div>
            </div>

            {/* Sidebar Vault selection and Postgres persistence checkpoints dropdown */}
            <div className="px-4 pt-4 space-y-4">
              
              {/* Checkpoint Multi-Session manager */}
              <div className="bg-slate-50 border border-slate-200/80 p-3 rounded-xl space-y-2">
                <h4 className="text-[9px] font-bold text-slate-500 font-mono tracking-wider uppercase flex items-center gap-1.5">
                  <span>💾</span> PostgresSaver DB
                </h4>
                <select
                  value={activeSession}
                  onChange={(e) => handleSessionChange(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded p-1.5 text-[10px] text-slate-700 font-mono focus:outline-none focus:border-indigo-500/50"
                >
                  <option value="session-439">Session #439 - Main Refactor</option>
                  <option value="session-438">Session #438 - Hotfix</option>
                </select>
              </div>

              {/* Repository list toggle vaults */}
              <div className="bg-slate-50 border border-slate-200/80 p-3 rounded-xl space-y-2">
                <h4 className="text-[9px] font-bold text-slate-500 font-mono tracking-wider uppercase">Active Repos Vault</h4>
                <div className="space-y-1.5 font-mono text-[10px]">
                  {activeRepos.map((repo, index) => (
                    <div key={repo.name} className="flex justify-between items-center bg-white border border-slate-150 p-2 rounded">
                      <span className="text-slate-700 truncate max-w-36 font-semibold">{repo.name}</span>
                      <button
                        onClick={() => toggleRepo(index)}
                        className={`h-4 w-7 rounded-full transition-colors flex items-center px-0.5 ${
                          repo.enabled ? "bg-indigo-600 justify-end" : "bg-slate-200 justify-start"
                        }`}
                      >
                        <span className="h-3 w-3 rounded-full bg-white shadow" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic GraphRAG dependencies network map */}
              <GraphRAGDepsMap />
            </div>

            {/* Core navigation links */}
            <nav className="flex-1 px-3 py-6 space-y-1.5 font-mono text-xs tracking-wider">
              <button
                onClick={() => setCurrentSection("dashboard")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  currentSection === "dashboard"
                    ? "bg-slate-100 border border-slate-250/60 text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/50"
                }`}
              >
                📁 Workspace Panel
              </button>
              <button
                onClick={() => setCurrentSection("analytics")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  currentSection === "analytics"
                    ? "bg-slate-100 border border-slate-250/60 text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/50"
                }`}
              >
                📊 Team Analytics
              </button>
              <button
                onClick={() => setCurrentSection("settings")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  currentSection === "settings"
                    ? "bg-slate-100 border border-slate-250/60 text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/50"
                }`}
              >
                🔐 Vault Settings
              </button>
            </nav>

            {/* Bottom Profile section */}
            <div className="p-4 border-t border-slate-100 bg-white flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-indigo-650 flex items-center justify-center font-bold text-white font-mono text-xs shadow-md">
                  {editName.split(" ").map(w => w[0]).join("")}
                </div>
                <div className="flex-1 min-w-0 font-mono">
                  <h4 className="text-xs font-bold text-slate-900 truncate">{editName}</h4>
                  <span className="text-[9px] text-slate-550 uppercase tracking-widest font-bold block">Enterprise Admin</span>
                </div>
                <button
                  onClick={() => { setIsAuthenticated(false); addLog("🔒 Sign out complete.", "info"); }}
                  className="text-slate-400 hover:text-red-600 transition-colors p-1"
                  title="Logout Session"
                >
                  <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            </div>
          </aside>

          {/* MAIN PAGE BODY */}
          <div className="flex-grow flex flex-col bg-slate-50/50 overflow-hidden">
            
            {/* Header info bar */}
            <header className="h-14 border-b border-slate-200/80 px-6 flex items-center justify-between shrink-0 bg-white shadow-sm">
              <div className="flex items-center gap-3">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">
                  {currentSection === "dashboard" ? "Autonomous Workspace Core" :
                   currentSection === "analytics" ? "Enterprise Performance Analytics" : "Configuration Settings"}
                </h3>
              </div>
              <div className="flex items-center gap-4">
                {currentSection === "dashboard" && (
                  <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1">
                    <span className="text-[10px] text-slate-500 font-mono">WORKSPACE CODE:</span>
                    <span className="text-[11px] text-indigo-650 font-mono font-bold tracking-wider">{orgId}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
                  <span className="text-[11px] text-slate-500 font-mono">Gateway Encrypted</span>
                </div>
              </div>
            </header>

            {/* ---------------- MODULE 3, 4 & 5: INTELLIGENT WORKSPACE, GoT STATE MACHINE, MCP VAULT ---------------- */}
            {currentSection === "dashboard" && (
              <div className={`flex-grow grid grid-cols-12 gap-6 p-6 min-h-screen bg-slate-50/50 overflow-y-auto ${
                showInterceptModal ? "border-[3px] border-amber-400 shadow-md ring-4 ring-amber-450/5" : ""
              }`}>
                
                {/* LEFT CONFIGURATION PANEL - Col Span 5 */}
                <section className="col-span-12 lg:col-span-5 flex flex-col gap-6">
                  
                  {/* Smart input prompt card */}
                  <div className="bg-white border border-slate-200/60 p-5 rounded-xl shadow-sm space-y-4">
                    <h3 className="text-[11px] font-bold font-mono tracking-wider text-slate-500 uppercase">Input Requirements Spec</h3>

                    {/* Routing model dropdown */}
                    <div className="flex flex-col">
                      <label className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block mb-1.5">Multi-Model Smart Router</label>
                      <select
                        value={llmStrategy}
                        onChange={(e) => setLlmStrategy(e.target.value)}
                        className="px-3.5 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all cursor-pointer"
                      >
                        <option value="flash">Gemini 1.5 Flash (Smart Routing Optimizer)</option>
                        <option value="reasoning">Gemini 1.5 Pro (Deep Reasoning Engine)</option>
                      </select>
                    </div>

                    {/* Cost optimizer info metrics */}
                    <div className="flex justify-between items-center text-[10px] font-mono bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-slate-500">
                      <span className="flex items-center gap-1.5 font-bold">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Optimizer Quota Reduction:
                      </span>
                      <strong className="text-emerald-600 font-bold">{costEstimator.savings} Cost Savings</strong>
                    </div>

                    {/* Multi file inputs */}
                    <div className="flex flex-col">
                      <label className="text-[11px] font-mono font-medium text-slate-550 uppercase tracking-wider block mb-1.5">Coding spec requirement</label>
                      <textarea
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        className="w-full h-24 bg-white border border-slate-200 text-slate-900 font-mono text-xs rounded-lg px-3.5 py-2.5 outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all placeholder-slate-400 resize-none font-sans"
                        placeholder="Define your code requirements, constraints, and features..."
                      />
                    </div>

                    {/* System Constraints Input */}
                    <div className="flex flex-col">
                      <label className="text-[11px] font-mono font-medium text-slate-550 uppercase tracking-wider block mb-1.5">System Constraints Specification</label>
                      <input
                        type="text"
                        value={constraint}
                        onChange={(e) => setConstraint(e.target.value)}
                        className="px-3.5 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all placeholder-slate-400"
                        placeholder="e.g. Time Complexity: O(N) | Exception Safe"
                        id="constraint-spec-input"
                      />
                    </div>

                    {/* Live expenditure progress budget meter */}
                    <div className="bg-slate-50 border border-slate-200/80 p-3 rounded-lg space-y-2">
                      <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 font-bold">
                        <span>Organization Budget Quota</span>
                        <span className="text-slate-800 font-bold">${budgetSpent.toFixed(2)} / ${budgetTotal.toFixed(2)} Spent</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-indigo-500 to-indigo-650 rounded-full" 
                          style={{ width: `${(budgetSpent / budgetTotal) * 100}%` }} 
                        />
                      </div>
                    </div>

                    {/* Human in loop simulator config toggle */}
                    <div className="flex items-center justify-between text-[10px] font-mono tracking-wider text-slate-500 border-t border-slate-200 pt-3 font-bold">
                      <span>Simulate DB change (Human-in-the-loop)</span>
                      <button
                        onClick={() => setSimulateIntercept(!simulateIntercept)}
                        className={`h-4 w-7 rounded-full flex items-center px-0.5 transition-colors duration-300 ${
                          simulateIntercept ? "bg-indigo-600 justify-end" : "bg-slate-200 justify-start"
                        }`}
                      >
                        <span className="h-3 w-3 rounded-full bg-white shadow" />
                      </button>
                    </div>

                    <button
                      onClick={triggerNexusPipeline}
                      disabled={status === "RUNNING"}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 font-mono text-xs uppercase tracking-wider text-white h-11 rounded-lg font-semibold shadow-sm shadow-indigo-600/10 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {status === "RUNNING" ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          <span>DEPLOYING NEXUS AGENTS...</span>
                        </>
                      ) : (
                        <>
                          <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          <span>EXECUTE AGENTIC PIPELINE</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* MODULE 4: GRAPH-OF-THOUGHT (GoT) CYCLIC STATE MACHINE FLOW VISUALIZER */}
                  <GotPipeline 
                    currentNode={currentNode} 
                    status={status} 
                    iterations={iterations} 
                    showInterceptModal={showInterceptModal} 
                    setShowInterceptModal={setShowInterceptModal} 
                    setCurrentNode={setCurrentNode} 
                    setStatus={setStatus} 
                    setGeneratedCode={setGeneratedCode} 
                    addLog={addLog} 
                  />

                  {/* MODULE 5: MODEL CONTEXT PROTOCOL (MCP) INTERACTIVE PLUGINS */}
                  <div className="bg-white border border-slate-200/60 p-5 rounded-xl space-y-4 shadow-sm">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                      <h4 className="text-[11px] font-bold font-mono tracking-wider text-slate-500 uppercase">
                        Model Context Protocol (MCP) Tool Registry
                      </h4>
                      <span className="text-[9px] text-slate-400 font-mono uppercase font-bold">V1 Tool Hub</span>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5">
                      {mcpTools.map(tool => (
                        <div key={tool.id} className="bg-slate-50 border border-slate-200 p-3 rounded-lg flex items-center justify-between font-mono text-[10px]">
                          <div>
                            <span className="text-slate-800 block font-bold">{tool.name}</span>
                            <span className={`text-[9px] font-bold ${tool.active ? "text-indigo-650" : "text-slate-400"}`}>
                              Status: {tool.status}
                            </span>
                          </div>
                          
                          <button
                            onClick={() => toggleMcpTool(tool.id)}
                            className={`h-4 w-7 rounded-full flex items-center px-0.5 transition-colors duration-300 ${
                              tool.active ? "bg-indigo-600 justify-end" : "bg-slate-200 justify-start"
                            }`}
                          >
                            <span className="h-3 w-3 rounded-full bg-white shadow" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                </section>

                {/* RIGHT WORKSTATION IDE CONTAINER PANEL - Col Span 7 */}
                <section className="col-span-12 lg:col-span-7 flex flex-col bg-white border border-slate-200/80 rounded-xl shadow-sm overflow-hidden h-[fit-content]">
                  
                  {/* IDE header tabs */}
                  <div className="bg-slate-50 border-b border-slate-200 flex justify-between items-center px-4 shrink-0 font-mono text-[10px] font-bold">
                    <div className="flex shrink-0">
                      <button
                        onClick={() => setActiveTab(0)}
                        className={`py-4 px-4 border-b-2 tracking-wider transition-all duration-300 ${
                          activeTab === 0
                            ? "border-indigo-600 text-slate-900 bg-white"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        📁 PRODUCTION CODE
                      </button>
                      <button
                        onClick={() => setActiveTab(1)}
                        className={`py-4 px-4 border-b-2 tracking-wider transition-all duration-300 ${
                          activeTab === 1
                            ? "border-indigo-600 text-slate-900 bg-white"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        📖 ARCHITECTURE SPECS
                      </button>
                      <button
                        onClick={() => setActiveTab(2)}
                        className={`py-4 px-4 border-b-2 tracking-wider transition-all duration-300 ${
                          activeTab === 2
                            ? "border-indigo-600 text-slate-900 bg-white"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        🐳 DOCKER SANDBOX
                      </button>
                      <button
                        onClick={() => setActiveTab(3)}
                        className={`py-4 px-4 border-b-2 tracking-wider transition-all duration-300 ${
                          activeTab === 3
                            ? "border-indigo-600 text-slate-900 bg-white"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        🛡️ FIREWALL SAFETY
                      </button>
                    </div>
                  </div>

                  {/* IDE Main viewport content */}
                  <div className="p-6 bg-slate-50/50 flex-1">
                    
                    {/* Tab 1: Code display */}
                    {activeTab === 0 && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between bg-slate-100 border border-slate-200 px-4 py-2 rounded-lg">
                          <div className="flex items-center gap-2">
                            <span className="text-[9px] text-slate-500 font-mono uppercase font-bold">Script Name:</span>
                            <span className="text-xs font-mono text-slate-800 font-semibold">calculate_result.py</span>
                          </div>
                          
                          <div className="flex gap-2">
                            {generatedCode && (
                              <>
                                <button
                                  onClick={() => {
                                    navigator.clipboard.writeText(generatedCode);
                                    addLog("📋 Script copied to clipboard.", "success");
                                  }}
                                  className="text-[10px] bg-white hover:bg-slate-50 text-slate-700 border border-slate-250 rounded px-2.5 py-1 font-mono tracking-wider transition-all shadow-sm font-bold"
                                >
                                  Copy Code
                                </button>
                                <button
                                  onClick={() => addLog("[GITHUB] PR checkout triggered successfully (Mock).", "success")}
                                  className="text-[10px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded px-2.5 py-1 font-mono tracking-wider font-bold transition-all shadow-sm"
                                >
                                  Create Pull Request
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        <SyntaxRenderer code={generatedCode} />
                      </div>
                    )}

                    {/* Tab 2: Specs architecture documentation */}
                    {activeTab === 1 && (
                      <div 
                        className="prose prose-slate max-w-none prose-sm pb-8 select-text text-slate-700 font-sans"
                        dangerouslySetInnerHTML={{ __html: renderMarkdownToHTML(documentation) }}
                      />
                    )}

                    {/* Tab 3: Docker Sandbox logs */}
                    {activeTab === 2 && (
                      <div className="bg-white border border-slate-250 rounded-xl p-4 font-mono text-[11px] leading-5 text-slate-700 select-text h-[400px] overflow-y-auto space-y-2.5 shadow-sm">
                        {status !== "IDLE" ? (
                          <>
                            <div className="text-slate-400">{getTimestamp()} [SANDBOX] Spawning secure Docker isolate runtime sandbox...</div>
                            <div className="text-slate-400">{getTimestamp()} [SANDBOX] Mounting volume bindings. Importing testing packages...</div>
                            <div className="text-slate-400">{getTimestamp()} [SANDBOX] Injecting calculate_result.py dependencies.</div>
                            <div className="text-slate-800 font-bold">{getTimestamp()} [TEST] Running 14 automated unit tests...</div>
                            {status === "PASS" ? (
                              <div className="text-emerald-600 font-bold">{getTimestamp()} [TEST] ALL 14 UNIT TESTS PASSED SUCCESSFULLY (100% compilation safety score).</div>
                            ) : status === "FAIL" ? (
                              <div className="text-red-650 font-bold">{getTimestamp()} [TEST] UNIT TEST #3 FAILED (ZeroDivisionError on empty inputs). Retrying recovery cycles...</div>
                            ) : (
                              <div className="text-slate-400 font-bold">{getTimestamp()} [TEST] Executing script evaluations...</div>
                            )}
                          </>
                        ) : (
                          <div className="text-slate-400 italic text-center py-12 font-mono">Deploy a script agent to audit Docker sandbox logs.</div>
                        )}
                      </div>
                    )}

                    {/* Tab 4: Compliance Firewall scanning Logs */}
                    {activeTab === 3 && (
                      <div className="bg-white border border-slate-250 rounded-xl p-4 font-mono text-[11px] leading-5 text-slate-700 select-text h-[400px] overflow-y-auto space-y-2 shadow-sm">
                        {status !== "IDLE" ? (
                          <>
                            <div className="text-slate-400">{getTimestamp()} [FIREWALL] Compliance check initialized. Scanning outgoing files...</div>
                            <div className="text-indigo-600 font-bold">{getTimestamp()} [PII Check] Clean. No private credentials, emails, or personal details tracked.</div>
                            <div className="text-indigo-600 font-bold">{getTimestamp()} [Secret Scanner] Clean. No corporate API key hashes, keys, or passwords exposed.</div>
                            <div className="text-indigo-600 font-bold">{getTimestamp()} [SQL Injection Scan] Clean. No dynamic select inputs detected.</div>
                            <div className="text-emerald-600 font-bold">{getTimestamp()} [FIREWALL] COMPLIANCE VERIFICATION COMPLETE. Code matches secure guardrail guidelines.</div>
                          </>
                        ) : (
                          <div className="text-slate-400 italic text-center py-12 font-mono">Deploy pipeline to run security compliance scans.</div>
                        )}
                      </div>
                    )}

                  </div>
                </section>
              </div>
            )}

            {/* ---------------- MODULE 7: AI-OPS PLATFORM METRICS & ANALYTICS DASHBOARD ---------------- */}
            {currentSection === "analytics" && (
              <div className="flex-1 p-8 overflow-y-auto space-y-8 animate-fadeIn max-w-6xl mx-auto w-full">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-lg font-bold text-slate-900 font-mono uppercase tracking-wider">Enterprise Performance Analytics</h2>
                  <p className="text-xs text-slate-500 mt-1">Review operational execution speeds, prompt template comparisons, and cost recovery indices.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Card A: Self-healing Recovery Rate */}
                  <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between text-slate-800">
                    <div>
                      <span className="text-[9px] font-bold text-slate-500 font-mono uppercase tracking-widest block">Self-Healing Recovery Rate</span>
                      <p className="text-[10px] text-slate-500 mt-1">Percentage rate of internal compiler fixes solved inside the sandbox before final outputs.</p>
                    </div>

                    <div className="flex items-center gap-6 py-4">
                      {/* Visual SVG Donut chart */}
                      <div className="relative h-20 w-20 flex items-center justify-center shrink-0">
                        <svg className="h-full w-full transform -rotate-90" viewBox="0 0 36 36">
                          <path className="text-slate-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                          <path className="text-indigo-600" strokeWidth="3" strokeDasharray="89.4, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        </svg>
                        <span className="absolute text-xs font-bold font-mono text-slate-800">89.4%</span>
                      </div>
                      
                      <div className="space-y-1 font-mono text-[10px] text-slate-500 font-bold">
                        <div>Auto-Rectifications: <strong className="text-slate-700">142 runs</strong></div>
                        <div>Manual Aborts: <strong className="text-slate-700">16 runs</strong></div>
                      </div>
                    </div>
                  </div>

                  {/* Card B: Latency clock */}
                  <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between text-slate-800">
                    <div>
                      <span className="text-[9px] font-bold text-slate-500 font-mono uppercase tracking-widest block">Average Cycle Latency</span>
                      <p className="text-[10px] text-slate-500 mt-1">Total time elapsed during processing and routing states across execution loops.</p>
                    </div>

                    <div className="flex items-baseline gap-2 py-4">
                      <span className="text-3xl font-black font-mono text-slate-900 tracking-widest">1,482 ms</span>
                      <span className="text-[10px] text-emerald-600 font-bold font-mono">▲ 14% improvement</span>
                    </div>

                    <span className="text-[9px] font-mono text-slate-500 font-bold">Benchmark speed comparison vs raw GPT endpoints.</span>
                  </div>

                  {/* Card C: Prompt version performance comparison charts */}
                  <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4 text-slate-800">
                    <div>
                      <span className="text-[9px] font-bold text-slate-500 font-mono uppercase tracking-widest block">Prompt A/B Version Performance</span>
                      <p className="text-[10px] text-slate-500 mt-1">Self-correction loop count failure comparisons between Prompt Version 1.2 vs Prompt Version 1.3.</p>
                    </div>

                    <div className="space-y-3 pt-2 font-mono">
                      <div className="space-y-1">
                        <div className="flex justify-between text-[9px] text-slate-500 font-bold">
                          <span>Prompt Version 1.2</span>
                          <span className="text-red-500 font-bold">2.4 loop failures (avg)</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded overflow-hidden">
                          <div className="h-full bg-red-400 rounded" style={{ width: "80%" }} />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[9px] text-slate-500 font-bold">
                          <span>Prompt Version 1.3</span>
                          <span className="text-indigo-650 font-bold">0.4 loop failures (avg)</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded overflow-hidden">
                          <div className="h-full bg-indigo-600 rounded" style={{ width: "15%" }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card D: Token consumption heatmap */}
                  <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4 text-slate-800">
                    <div>
                      <span className="text-[9px] font-bold text-slate-500 font-mono uppercase tracking-widest block">Token Consumption Heatmap</span>
                      <p className="text-[10px] text-slate-500 mt-1">Highlighting processing usage maps across active workflow pipelines.</p>
                    </div>

                    {/* Animated processing heat nodes grid */}
                    <div className="grid grid-cols-6 gap-2 pt-2">
                      {[1, 2, 3, 4, 5, 6].map(node => (
                        <div key={node} className="bg-slate-50 border border-slate-200 p-2 rounded flex flex-col items-center justify-center text-center font-mono text-[9px]">
                          <span className="text-slate-500 font-bold">NODE {node}</span>
                          <span className={`h-1.5 w-1.5 rounded-full mt-1.5 ${
                            node % 2 === 0 ? "bg-indigo-600 animate-ping" : "bg-blue-600"
                          }`} />
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* ---------------- VAULT CONFIGURATION SETTINGS SECTION ---------------- */}
            {currentSection === "settings" && (
              <div className="flex-1 p-8 overflow-y-auto max-w-4xl mx-auto w-full space-y-8 animate-fadeIn">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-lg font-bold text-slate-900 font-mono uppercase tracking-wider">Secure Vault & Quotas</h2>
                  <p className="text-xs text-slate-500 mt-1">Manage corporate keys, identity records, and adjust validator sensitivities.</p>
                </div>

                <div className="bg-white border border-slate-200 p-6 rounded-xl space-y-4 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-800 font-mono uppercase tracking-wider border-b border-slate-100 pb-3">Active API Keys</h3>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-mono text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500 text-[9px] uppercase font-bold">
                          <th className="py-2.5 px-3">Service Name</th>
                          <th className="py-2.5 px-3">Key Value</th>
                          <th className="py-2.5 px-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {apiKeys.map(key => (
                           <tr key={key.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                            <td className="py-3 px-3 text-slate-800 font-bold">{key.name}</td>
                            <td className="py-3 px-3 text-slate-500 text-xs">
                              {key.revealed ? <span className="text-indigo-600 font-bold">{key.value}</span> : <span>{key.masked}</span>}
                            </td>
                            <td className="py-3 px-3 text-right">
                              <button
                                onClick={() => toggleKeyReveal(key.id)}
                                className="text-[10px] bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-3 py-1 rounded shadow-sm font-bold"
                              >
                                {key.revealed ? "Hide Secret" : "Reveal Key"}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 p-6 rounded-xl space-y-4 shadow-sm font-mono text-xs">
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-3">QA Guardrail Tolerances</h3>
                  <input
                    type="range"
                    min="1"
                    max="3"
                    value={guardrailSeverity}
                    onChange={(e) => setGuardrailSeverity(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-[9px] text-slate-500 font-bold">
                    <span className={guardrailSeverity === 1 ? "text-indigo-600 font-bold" : ""}>Level 1: Lenient</span>
                    <span className={guardrailSeverity === 2 ? "text-indigo-600 font-bold" : ""}>Level 2: Standard Production</span>
                    <span className={guardrailSeverity === 3 ? "text-indigo-600 font-bold" : ""}>Level 3: Mission-Critical</span>
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>
      )}

      {/* Footer */}
      <footer className="h-10 border-t border-slate-200/80 bg-white px-6 flex items-center justify-between shrink-0 text-[10px] font-mono text-slate-500 font-bold select-none uppercase tracking-wider">
        <span>AGENTICDEV NEXUS 2.0 ENTERPRISE SYSTEM • SECURE MULTI-AGENT HANDLERS</span>
        <span>COMPILE VERIFICATION V2.0</span>
      </footer>

    </div>
  );
}
