"use client";

import React, { useState, useEffect } from "react";
import { 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  User, 
  Building, 
  Check, 
  AlertTriangle, 
  ArrowRight, 
  CheckCircle,
  Database,
  Key,
  Shield,
  Activity,
  LogOut,
  ExternalLink
} from "lucide-react";

export default function AuthGatewayPage() {
  const [view, setView] = useState<"signin" | "signup" | "forgot">("signin");
  
  // Sign In inputs
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showSignInPassword, setShowSignInPassword] = useState(false);

  // Sign Up inputs
  const [signUpName, setSignUpName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [signUpOrg, setSignUpOrg] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);

  // Forgot Password inputs
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotRequested, setForgotRequested] = useState(false);

  // System states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [authenticatedUser, setAuthenticatedUser] = useState<any | null>(null);
  
  // Audit Logs console (displays interactive background logging for testing/observability)
  const [auditLogs, setAuditLogs] = useState<Array<{ timestamp: string; msg: string; type: "info" | "success" | "error" }>>([]);

  const addLog = (msg: string, type: "info" | "success" | "error" = "info") => {
    const timestamp = new Date().toLocaleTimeString();
    setAuditLogs(prev => [{ timestamp, msg, type }, ...prev].slice(0, 15));
  };

  // Try parsing session on component mount
  useEffect(() => {
    addLog("Initializing session check fetch sequence...", "info");
    fetchSession();
  }, []);

  const fetchSession = async () => {
    try {
      const res = await fetch("/api/session");
      if (res.ok) {
        const data = await res.json();
        if (data.authenticated && data.user) {
          setAuthenticatedUser(data.user);
          addLog(`Session validated for user ${data.user.displayName}`, "success");
        }
      } else {
        addLog("No valid auth cookie found. Rendering login portal.", "info");
      }
    } catch (err: any) {
      addLog("Failed auto-session handshake: " + (err.message || err), "error");
    }
  };

  // Password Complexity / Strength Calculations
  const getPasswordStrength = (pass: string) => {
    let score = 0;
    const checks = {
      length: pass.length >= 8,
      upper: /[A-Z]/.test(pass),
      number: /[0-9]/.test(pass),
      special: /[^A-Za-z0-9]/.test(pass)
    };
    
    if (checks.length) score++;
    if (checks.upper) score++;
    if (checks.number) score++;
    if (checks.special) score++;

    return {
      score, // 0 to 4
      checks
    };
  };

  const strengthInfo = getPasswordStrength(signUpPassword);

  // Authentication Handlers
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    addLog(`Initiating user authentication flow for: ${signInEmail}...`, "info");

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: signInEmail, password: signInPassword })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to sign in. Verify details.");
      }

      setSuccess("Corporate credential validation successful.");
      setAuthenticatedUser(data.user);
      addLog(`Sign in success. User JWT cookie assigned securely.`, "success");
    } catch (err: any) {
      setError(err.message || "Authentication failed.");
      addLog(`Sign in failed: ${err.message || err}`, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    
    // Strict client side validation
    if (!signUpName || signUpName.trim().length < 3) {
      setError("Name must be at least 3 characters.");
      return;
    }
    if (!signUpEmail || !signUpEmail.includes("@")) {
      setError("Please input a valid business email address.");
      return;
    }
    if (strengthInfo.score < 3) {
      setError("Password strength too weak. Meet at least 3 security parameters.");
      return;
    }
    if (!acceptTerms) {
      setError("You must accept the AgenticDev Pro terms and conditions.");
      return;
    }

    setLoading(true);
    addLog(`Transmitting registration parameters for org: ${signUpOrg || "NEXUS-CORP-9"}...`, "info");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: signUpEmail,
          password: signUpPassword,
          name: signUpName,
          org: signUpOrg || "NEXUS-CORP-9"
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Account provision conflict occurred.");
      }

      setSuccess("Account workspace provisioned successfully.");
      setAuthenticatedUser(data.user);
      addLog(`Account created. JWT token cookie set. Workspace initialized.`, "success");
    } catch (err: any) {
      setError(err.message || "Registration failed.");
      addLog(`Registration failed: ${err.message || err}`, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!forgotEmail || !forgotEmail.includes("@")) {
      setError("Please input a valid corporate email address.");
      return;
    }

    setLoading(true);
    addLog(`Sending security verification hash request for: ${forgotEmail}...`, "info");
    
    // Simulating forgot password response (typically updates DB with a code, and fires event)
    setTimeout(() => {
      setForgotRequested(true);
      setSuccess("Secure recovery vector link dispatched to " + forgotEmail);
      addLog(`Mailed password reset link (Simulated flow).`, "success");
      setLoading(false);
    }, 1200);
  };

  const handleLogout = async () => {
    setError(null);
    setSuccess(null);
    addLog("Clearing credentials and session cookie...", "info");
    
    try {
      const res = await fetch("/api/logout", { method: "POST" });
      if (res.ok) {
        setAuthenticatedUser(null);
        setSignInPassword("");
        setSignUpPassword("");
        addLog("Session token cookie cleared. Logged out.", "success");
      } else {
        throw new Error("API responded with an error clearing token.");
      }
    } catch (err: any) {
      setError("Failed to log out correctly: " + err.message);
      addLog("Logout error: " + (err.message || err), "error");
    }
  };

  // Mock OAuth trigger loggers
  const triggerOAuthMock = (provider: string) => {
    setError(null);
    addLog(`Intercepting OAuth matrix trigger: [${provider}] redirection...`, "info");
    setError("SSO Matrix routing requires OAuth token provider configuration. Use local database account.");
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-slate-50 text-slate-800 font-mono">
      
      {/* 1. MESH BACKGROUND GRID OVERLAY */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-50/10 via-transparent to-indigo-100/10 blur-[120px]" />
      </div>

      {/* Floating abstract particles */}
      <div className="absolute top-1/4 left-1/3 w-2 h-2 rounded-full bg-indigo-500 opacity-40 animate-pulse blur-[1px]" />
      <div className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-indigo-600 opacity-30 animate-pulse blur-[2px]" />

      {/* 2. HEADER */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
            <svg viewBox="0 0 100 100" className="w-full h-full text-indigo-600" fill="currentColor">
              <path d="M25 20 L55 50 L25 80 L35 90 L75 50 L35 10 Z" className="fill-current" />
              <circle cx="75" cy="50" r="8" className="fill-indigo-400" />
              <line x1="55" y1="50" x2="75" y2="50" stroke="currentColor" strokeWidth="4" />
            </svg>
          </div>
          <div>
            <span className="text-sm font-extrabold tracking-widest text-slate-900 font-mono">
              AGENTICDEV <span className="text-indigo-600">NEXUS</span>
            </span>
            <span className="block text-[9px] text-slate-500 uppercase tracking-widest font-semibold">
              Multi-Agent Orchestration Platform v2.0
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-xs">
          <a 
            href="#architecture" 
            onClick={() => addLog("Accessing core system blueprint...", "info")}
            className="text-slate-500 hover:text-slate-900 transition-colors duration-200"
          >
            Architecture
          </a>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-slate-500 hover:text-slate-900 flex items-center gap-1 transition-colors duration-200"
          >
            GitHub <ExternalLink size={12} />
          </a>
        </div>
      </header>

      {/* 3. MAIN WORKSPACE GATE AREA */}
      <main className="relative z-10 flex-grow w-full max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12 items-center justify-center">
        
        {/* LEFT COLUMN: Visual Branding / System Status Blueprint */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-200 bg-indigo-50/50 text-indigo-700 text-xs tracking-wider font-semibold">
              <Shield size={12} />
              <span>MILITARY-GRADE SHA512 SECURITY</span>
            </div>
            
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 font-mono leading-tight">
              Enterprise Identity &<br />
              <span className="bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent">
                Autonomous Session Matrix
              </span>
            </h1>
            
            <p className="text-slate-600 text-sm leading-relaxed max-w-md">
              Secure, self-hosted cookie session layer utilizing cryptographic PBKDF2 key derivations and real-time system database synchronization. No external clouds, total data autonomy.
            </p>
          </div>

          {/* Metrics Visualization Panel */}
          <div className="border border-slate-200/80 bg-white rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Activity size={13} className="text-indigo-600" />
                Live Node Observability
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-medium">Hash Algorithm</span>
                <span className="text-xs font-bold font-mono text-slate-800">PBKDF2-SHA512</span>
              </div>
              <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-medium">Session Format</span>
                <span className="text-xs font-bold font-mono text-slate-800">HttpOnly HMAC JWT</span>
              </div>
              <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-medium">Database Engine</span>
                <span className="text-xs font-bold font-mono text-slate-800">PostgreSQL Relational</span>
              </div>
              <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-medium">Connection State</span>
                <span className="text-xs font-bold font-mono text-emerald-600">ACTIVE POOL</span>
              </div>
            </div>

            {/* Audit Logs Screen */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase tracking-wider text-slate-500 block font-mono font-medium">Console Handshake Logs:</span>
              <div className="h-32 overflow-y-auto bg-slate-50 p-3 rounded-lg border border-slate-200 text-[10px] font-mono space-y-1.5 scrollbar">
                {auditLogs.length === 0 ? (
                  <span className="text-slate-400 block italic">Idle. Waiting for gateway operations...</span>
                ) : (
                  auditLogs.map((log, i) => (
                    <div key={i} className="flex gap-2">
                      <span className="text-slate-400">[{log.timestamp}]</span>
                      <span className={
                        log.type === "success" ? "text-emerald-600 font-semibold" :
                        log.type === "error" ? "text-rose-600 font-bold" : "text-indigo-600"
                      }>
                        {log.msg}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: The Interactive Portal Box */}
        <div className="w-full lg:w-1/2 flex justify-center items-center">
          
          {authenticatedUser ? (
            /* Dynamic state: User is already logged in, show their session credentials */
            <div className="shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 bg-white rounded-xl max-w-[440px] w-full p-8 space-y-6 relative">
              <div className="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 w-32 h-32 bg-indigo-50/30 rounded-full blur-3xl pointer-events-none" />
              
              <div className="text-center space-y-2">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-indigo-100 bg-indigo-50 text-indigo-600">
                  <CheckCircle size={28} />
                </div>
                <h2 className="text-lg font-bold tracking-tight text-slate-900 font-mono">Authorized Session Portal</h2>
                <p className="text-xs text-slate-500">Your browser holds a validated HttpOnly JWT authentication token.</p>
              </div>

              {/* User details card */}
              <div className="border border-slate-200 bg-slate-50/50 rounded-lg p-5 space-y-3.5 font-mono text-xs">
                <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500 uppercase font-medium">Display Name</span>
                  <span className="font-semibold text-slate-900">{authenticatedUser.displayName}</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500 uppercase font-medium">Email Address</span>
                  <span className="font-semibold text-slate-900 text-right max-w-[200px] truncate">{authenticatedUser.email}</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500 uppercase font-medium">Organization ID</span>
                  <span className="font-semibold text-slate-900">{authenticatedUser.organizationId}</span>
                </div>
                
                {/* Budget visual matrix */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-slate-500 uppercase font-medium">Allocated Quota Budget</span>
                    <span className="text-indigo-600 font-bold">
                      ${authenticatedUser.spentBudget.toFixed(2)} / ${authenticatedUser.allocatedBudget.toFixed(2)}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full" 
                      style={{ width: `${(authenticatedUser.spentBudget / authenticatedUser.allocatedBudget) * 100}%` }}
                    />
                  </div>
                  <span className="block text-[8px] text-slate-400 text-right uppercase tracking-wider font-semibold">
                    {((authenticatedUser.spentBudget / authenticatedUser.allocatedBudget) * 100).toFixed(1)}% limit consumed
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    addLog("Navigating to dashboard developer workspace...", "info");
                    setTimeout(() => {
                      window.location.href = "http://localhost:5173";
                    }, 500);
                  }}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 font-mono text-xs uppercase tracking-wider text-white h-11 rounded-lg font-semibold shadow-sm shadow-indigo-600/10 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Enter Workspace
                  <ArrowRight size={14} />
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full py-2.5 px-4 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs uppercase tracking-wider transition-colors duration-200 flex items-center justify-center gap-2 font-mono h-11 shadow-sm"
                >
                  <LogOut size={14} />
                  Terminate Session
                </button>
              </div>
            </div>
          ) : (
            /* The Authenticator Form Container */
            <div className="shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 bg-white rounded-xl max-w-[440px] w-full p-8 relative">
              
              {/* Form switching tabs */}
              {view !== "forgot" && (
                <div className="flex bg-slate-50 border border-slate-200/80 p-1 rounded-lg mb-6 text-xs font-mono font-bold select-none relative">
                  <button
                    onClick={() => { setView("signin"); setError(null); setSuccess(null); }}
                    className={`flex-1 py-2 text-center rounded-md transition-all ${
                      view === "signin" 
                        ? "bg-white text-indigo-600 shadow-sm border border-slate-100" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Corporate Login
                  </button>
                  <button
                    onClick={() => { setView("signup"); setError(null); setSuccess(null); }}
                    className={`flex-1 py-2 text-center rounded-md transition-all ${
                      view === "signup" 
                        ? "bg-white text-indigo-600 shadow-sm border border-slate-100" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Register Tenant
                  </button>
                </div>
              )}

              {view === "forgot" && (
                <div className="border-b border-slate-100 pb-4 mb-6">
                  <button
                    onClick={() => { setView("signin"); setError(null); setSuccess(null); }}
                    className="text-xs uppercase tracking-wider font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5"
                  >
                    &larr; Back to sign in
                  </button>
                </div>
              )}

              {/* Status Banner Boxes */}
              {error && (
                <div className="mb-5 p-3.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 text-[11px] font-mono flex gap-2.5 items-start">
                  <AlertTriangle className="flex-shrink-0 mt-0.5 text-rose-500" size={15} />
                  <div>
                    <span className="font-bold uppercase tracking-wider block mb-0.5">Security Failure Warning</span>
                    {error}
                  </div>
                </div>
              )}

              {success && (
                <div className="mb-5 p-3.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 text-[11px] font-mono flex gap-2.5 items-start">
                  <CheckCircle className="flex-shrink-0 mt-0.5 text-emerald-500" size={15} />
                  <div>
                    <span className="font-bold uppercase tracking-wider block mb-0.5">Handshake System Confirmation</span>
                    {success}
                  </div>
                </div>
              )}

              {/* 3A. VIEW: SIGN IN */}
              {view === "signin" && (
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="flex flex-col">
                    <label className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block mb-1.5">
                      Business Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="username@nexus-corp.com"
                      value={signInEmail}
                      onChange={(e) => setSignInEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all placeholder-slate-400"
                      id="signin-email-input"
                    />
                  </div>

                  <div className="flex flex-col">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block">
                        Account Password
                      </label>
                      <button
                        type="button"
                        onClick={() => { setView("forgot"); setError(null); setSuccess(null); }}
                        className="text-[10px] text-indigo-600 hover:underline uppercase tracking-wider font-bold"
                      >
                        Forgot credentials?
                      </button>
                    </div>
                    <div className="relative flex items-center">
                      <input
                        type={showSignInPassword ? "text" : "password"}
                        required
                        placeholder="••••••••••••"
                        value={signInPassword}
                        onChange={(e) => setSignInPassword(e.target.value)}
                        className="w-full px-3.5 pr-10 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all placeholder-slate-400"
                        id="signin-password-input"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignInPassword(p => !p)}
                        className="absolute right-3 text-slate-400 hover:text-slate-600"
                      >
                        {showSignInPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded border-slate-350 text-indigo-600 focus:ring-0 focus:ring-offset-0 h-3.5 w-3.5 cursor-pointer accent-indigo-600 bg-white"
                      />
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Keep Session Alive</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 font-mono text-xs uppercase tracking-wider text-white h-11 rounded-lg font-semibold shadow-sm shadow-indigo-600/10 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    {loading ? "Verifying Keys..." : "Authorize Identity"}
                    <ArrowRight size={13} />
                  </button>
                </form>
              )}

              {/* 3B. VIEW: SIGN UP */}
              {view === "signup" && (
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div className="flex flex-col">
                    <label className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block mb-1.5">
                      Full Display Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Chief Architect"
                      value={signUpName}
                      onChange={(e) => setSignUpName(e.target.value)}
                      className="px-3.5 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all placeholder-slate-400"
                      id="signup-name-input"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block mb-1.5">
                      Business Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="architect@nexus-corp.com"
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      className="px-3.5 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all placeholder-slate-400"
                      id="signup-email-input"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block mb-1.5">
                      Organization ID
                    </label>
                    <input
                      type="text"
                      placeholder="NEXUS-CORP-9 (Default)"
                      value={signUpOrg}
                      onChange={(e) => setSignUpOrg(e.target.value)}
                      className="px-3.5 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all placeholder-slate-400"
                      id="signup-org-input"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block mb-1.5">
                      Secure Password
                    </label>
                    <div className="relative flex items-center">
                      <input
                        type={showSignUpPassword ? "text" : "password"}
                        required
                        placeholder="At least 8 characters"
                        value={signUpPassword}
                        onChange={(e) => setSignUpPassword(e.target.value)}
                        className="w-full px-3.5 pr-10 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all placeholder-slate-400"
                        id="signup-password-input"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignUpPassword(p => !p)}
                        className="absolute right-3 text-slate-400 hover:text-slate-650"
                      >
                        {showSignUpPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>

                    {/* PASSWORD COMPLEXITY MULTI-SEGMENT METER */}
                    {signUpPassword.length > 0 && (
                      <div className="space-y-2 pt-2.5 font-mono">
                        <div className="flex justify-between items-center text-[9px] uppercase tracking-wider text-slate-500 font-semibold">
                          <span>Complexity strength index</span>
                          <span className={
                            strengthInfo.score === 1 ? "text-rose-600" :
                            strengthInfo.score === 2 ? "text-amber-500" :
                            strengthInfo.score === 3 ? "text-indigo-600" :
                            strengthInfo.score === 4 ? "text-emerald-600" : "text-slate-400"
                          }>
                            {strengthInfo.score === 1 && "Extremely Weak"}
                            {strengthInfo.score === 2 && "Vulnerable"}
                            {strengthInfo.score === 3 && "Secure"}
                            {strengthInfo.score === 4 && "Hardened"}
                          </span>
                        </div>
                        {/* The Meter Bars */}
                        <div className="grid grid-cols-4 gap-1 h-1">
                          <div className={`h-full rounded-full transition-colors duration-250 ${strengthInfo.score >= 1 ? (strengthInfo.score === 1 ? "bg-rose-500" : strengthInfo.score === 2 ? "bg-amber-500" : "bg-indigo-500") : "bg-slate-100"}`} />
                          <div className={`h-full rounded-full transition-colors duration-250 ${strengthInfo.score >= 2 ? (strengthInfo.score === 2 ? "bg-amber-500" : "bg-indigo-500") : "bg-slate-100"}`} />
                          <div className={`h-full rounded-full transition-colors duration-250 ${strengthInfo.score >= 3 ? "bg-indigo-500" : "bg-slate-100"}`} />
                          <div className={`h-full rounded-full transition-colors duration-250 ${strengthInfo.score >= 4 ? "bg-emerald-500" : "bg-slate-100"}`} />
                        </div>
                        
                        {/* Requirement Checklist */}
                        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-1 text-[8px] text-slate-500 uppercase tracking-widest font-semibold">
                          <div className="flex items-center gap-1.5">
                            <span className={strengthInfo.checks.length ? "text-emerald-600" : "text-slate-300"}>
                              {strengthInfo.checks.length ? "✓" : "○"}
                            </span>
                            <span>Min 8 characters</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className={strengthInfo.checks.upper ? "text-emerald-600" : "text-slate-300"}>
                              {strengthInfo.checks.upper ? "✓" : "○"}
                            </span>
                            <span>Uppercase char</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className={strengthInfo.checks.number ? "text-emerald-600" : "text-slate-300"}>
                              {strengthInfo.checks.number ? "✓" : "○"}
                            </span>
                            <span>Numeric value</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className={strengthInfo.checks.special ? "text-emerald-600" : "text-slate-300"}>
                              {strengthInfo.checks.special ? "✓" : "○"}
                            </span>
                            <span>Special symbol</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-start gap-2.5 pt-1">
                    <input
                      type="checkbox"
                      required
                      id="terms"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-indigo-650 focus:ring-0 focus:ring-offset-0 h-3.5 w-3.5 cursor-pointer accent-indigo-600 bg-white"
                    />
                    <label htmlFor="terms" className="text-[10px] text-slate-500 uppercase tracking-wider leading-relaxed cursor-pointer select-none font-bold">
                      I agree to the AgenticDev Pro terms of authorization and workspace allocation policies.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 font-mono text-xs uppercase tracking-wider text-white h-11 rounded-lg font-semibold shadow-sm shadow-indigo-600/10 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    {loading ? "Provisioning..." : "Initialize Tenant Workspace"}
                    <ArrowRight size={13} />
                  </button>
                </form>
              )}

              {/* 3C. VIEW: FORGOT PASSWORD */}
              {view === "forgot" && (
                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold text-slate-900 font-mono uppercase tracking-wider">Reset Security Key</h3>
                    <p className="text-slate-500 text-[10px] uppercase tracking-wider leading-normal">
                      Input your registered corporate business email below. The system directory will issue an encrypted recovery reset vector.
                    </p>
                  </div>

                  <div className="flex flex-col pt-2">
                    <label className="text-[11px] font-mono font-medium text-slate-500 uppercase tracking-wider block mb-1.5">
                      Business Email Address
                    </label>
                    <input
                      type="email"
                      required
                      disabled={forgotRequested}
                      placeholder="architect@nexus-corp.com"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="px-3.5 py-2.5 h-10 bg-white border border-slate-200 text-slate-900 font-mono text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all placeholder-slate-400 disabled:opacity-50"
                      id="forgot-email-input"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading || forgotRequested}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 font-mono text-xs uppercase tracking-wider text-white h-11 rounded-lg font-semibold shadow-sm shadow-indigo-600/10 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? "Transmitting Reset Request..." : "Dispatched Security Vector"}
                    <ArrowRight size={13} />
                  </button>
                </form>
              )}

              {/* Social Login OAuth Grid */}
              {view !== "forgot" && (
                <div className="mt-6 pt-6 border-t border-slate-100 space-y-4">
                  <div className="relative flex items-center justify-center">
                    <span className="absolute bg-white px-3 text-[9px] uppercase tracking-widest text-slate-400 font-bold">
                      Or bypass via matrix
                    </span>
                    <div className="w-full border-b border-slate-100" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => triggerOAuthMock("GitHub")}
                      className="py-2.5 px-3 rounded-lg border border-slate-250 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-[10px] uppercase tracking-wider transition-colors duration-200 flex items-center justify-center gap-2 shadow-sm font-mono"
                    >
                      {/* GitHub Icon */}
                      <svg className="w-4 h-4 text-slate-800" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      GitHub
                    </button>
                    
                    <button
                      onClick={() => triggerOAuthMock("Google")}
                      className="py-2.5 px-3 rounded-lg border border-slate-250 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-[10px] uppercase tracking-wider transition-colors duration-200 flex items-center justify-center gap-2 shadow-sm font-mono"
                    >
                      {/* Google Icon */}
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.51 0-6.363-2.853-6.363-6.363s2.853-6.363 6.363-6.363c1.558 0 2.98.566 4.084 1.503l3.056-3.056C19.117 2.164 15.897 1 12.241 1 6.033 1 1 6.033 1 12.241s5.033 11.24 11.241 11.24c6.236 0 10.963-4.354 10.963-11.07 0-.68-.075-1.32-.198-1.926H12.24z"/>
                      </svg>
                      Google
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

      </main>

      {/* 4. FOOTER */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 border-t border-slate-200/80 bg-white/85 flex flex-col md:flex-row items-center justify-between text-[10px] text-slate-500 uppercase tracking-widest gap-4 select-none font-bold">
        <div>
          &copy; {new Date().getFullYear()} AgenticDev. All corporate workspace allocations protected.
        </div>
        <div className="flex gap-5">
          <a href="#terms" onClick={() => addLog("Accessing terms policy...", "info")} className="hover:text-slate-900 transition-colors">Terms of Policy</a>
          <span className="text-slate-300">|</span>
          <a href="#privacy" onClick={() => addLog("Accessing privacy directives...", "info")} className="hover:text-slate-900 transition-colors">Privacy Matrix</a>
          <span className="text-slate-300">|</span>
          <a href="#support" onClick={() => addLog("Opening support channel...", "info")} className="hover:text-slate-900 transition-colors">Platform Ops</a>
        </div>
      </footer>

    </div>
  );
}
