import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Animated,
  Easing,
  FlatList,
  Dimensions
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  Building,
  Shield,
  Activity,
  LogOut,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Server,
  Terminal,
  Code,
  Cpu,
  ChevronDown
} from "lucide-react-native";

const { width } = Dimensions.get("window");

// Mock Data for CLI Terminal
const INITIAL_LOGS = [
  { id: "1", type: "info", text: "Initializing secure socket gateway connection..." },
  { id: "2", type: "info", text: "Handshake verified with corporate identity service." },
  { id: "3", type: "success", text: "Authorized workspace state synchronizer initialized." },
  { id: "4", type: "info", text: "Standby. Awaiting user instruction dispatch..." }
];

export default function App() {
  // App Navigation state
  const [currentScreen, setCurrentScreen] = useState<"auth" | "workspace">("auth");
  
  // Layer 1 Auth State
  const [authTab, setAuthTab] = useState<"signin" | "signup">("signin");
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [signUpName, setSignUpName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [signUpOrg, setSignUpOrg] = useState("");
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Layer 2 Workspace State
  const [modelRouter, setModelRouter] = useState<"gemini" | "gpt4o" | "claude">("gemini");
  const [showRouterPicker, setShowRouterPicker] = useState(false);
  const [taskDescription, setTaskDescription] = useState("");
  const [performancePath, setPerformancePath] = useState<"speed" | "security">("speed");
  const [budgetSpent, setBudgetSpent] = useState(34.20);
  const [budgetTotal] = useState(50.00);

  // Layer 3 Pipeline & Output States
  const [pipelineState, setPipelineState] = useState<"idle" | "routing" | "developing" | "verifying" | "done">("idle");
  const [outputTab, setOutputTab] = useState<"code" | "logs" | "security">("code");
  const [logs, setLogs] = useState(INITIAL_LOGS);
  
  // Node Pulse Animation values
  const pulseAnimRouter = useRef(new Animated.Value(1)).current;
  const pulseAnimDeveloper = useRef(new Animated.Value(1)).current;
  const pulseAnimQA = useRef(new Animated.Value(1)).current;

  // Loop pulsing animation for active Node
  useEffect(() => {
    let routerAnim: Animated.CompositeAnimation | null = null;
    let devAnim: Animated.CompositeAnimation | null = null;
    let qaAnim: Animated.CompositeAnimation | null = null;

    const createPulse = (val: Animated.Value) => {
      return Animated.loop(
        Animated.sequence([
          Animated.timing(val, {
            toValue: 1.4,
            duration: 800,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(val, {
            toValue: 1.0,
            duration: 800,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );
    };

    if (pipelineState === "routing") {
      routerAnim = createPulse(pulseAnimRouter);
      routerAnim.start();
    } else {
      pulseAnimRouter.setValue(1);
    }

    if (pipelineState === "developing") {
      devAnim = createPulse(pulseAnimDeveloper);
      devAnim.start();
    } else {
      pulseAnimDeveloper.setValue(1);
    }

    if (pipelineState === "verifying") {
      qaAnim = createPulse(pulseAnimQA);
      qaAnim.start();
    } else {
      pulseAnimQA.setValue(1);
    }

    return () => {
      if (routerAnim) routerAnim.stop();
      if (devAnim) devAnim.stop();
      if (qaAnim) qaAnim.stop();
    };
  }, [pipelineState]);

  // Password Complexity Evaluator
  const passwordStrength = useMemo(() => {
    let score = 0;
    const checks = {
      length: signUpPassword.length >= 8,
      upper: /[A-Z]/.test(signUpPassword),
      number: /[0-9]/.test(signUpPassword),
      special: /[^A-Za-z0-9]/.test(signUpPassword)
    };
    if (checks.length) score++;
    if (checks.upper) score++;
    if (checks.number) score++;
    if (checks.special) score++;

    return { score, checks };
  }, [signUpPassword]);

  // Auth form submissions
  const handleSignIn = () => {
    setAuthError(null);
    setAuthSuccess(null);
    if (!signInEmail || !signInPassword) {
      setAuthError("Credentials missing. Enter email and password.");
      return;
    }
    if (!signInEmail.includes("@")) {
      setAuthError("Invalid business email structure.");
      return;
    }

    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setAuthSuccess("Corporate identity authorized successfully.");
      setTimeout(() => {
        setCurrentScreen("workspace");
        setAuthSuccess(null);
      }, 800);
    }, 1500);
  };

  const handleSignUp = () => {
    setAuthError(null);
    setAuthSuccess(null);
    if (!signUpName || !signUpEmail || !signUpPassword) {
      setAuthError("All registration inputs are required.");
      return;
    }
    if (signUpName.length < 3) {
      setAuthError("Display name must be at least 3 characters.");
      return;
    }
    if (!signUpEmail.includes("@")) {
      setAuthError("Business email verification failed.");
      return;
    }
    if (passwordStrength.score < 3) {
      setAuthError("Password does not meet required security standards.");
      return;
    }
    if (!acceptTerms) {
      setAuthError("You must accept workspace allocation terms.");
      return;
    }

    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setAuthSuccess("Enterprise workspace tenant provisioned.");
      setTimeout(() => {
        setCurrentScreen("workspace");
        setAuthSuccess(null);
      }, 800);
    }, 1800);
  };

  const triggerPipeline = () => {
    if (!taskDescription.trim()) {
      alert("Please input your programming specification task description first.");
      return;
    }

    setPipelineState("routing");
    setOutputTab("logs");
    
    // Create new logs stream sequentially
    const addLogItem = (id: string, type: "info" | "success" | "error", text: string, delay: number) => {
      setTimeout(() => {
        setLogs(prev => [...prev, { id, type, text }]);
      }, delay);
    };

    // Reset logs to initial
    setLogs(INITIAL_LOGS);

    addLogItem("10", "info", `Routing specs target: Multi-Model Router [${modelRouter.toUpperCase()}]`, 600);
    addLogItem("11", "info", `Active Performance Track: [${performancePath.toUpperCase()} PATH]`, 1200);
    
    setTimeout(() => setPipelineState("developing"), 2000);
    addLogItem("12", "info", "Code Developer Agent: Analyzing dependencies...", 2500);
    addLogItem("13", "info", "Code Developer Agent: Synthesizing codebase modular files...", 3500);
    addLogItem("14", "success", "Code Developer Agent: Generation complete. Passing vectors to QA.", 4500);

    setTimeout(() => setPipelineState("verifying"), 5000);
    addLogItem("15", "info", "QA Auditor Agent: Spawning isolated sandbox runtime...", 5500);
    addLogItem("16", "info", "QA Auditor Agent: Scanning credentials & secret leaks...", 6500);
    addLogItem("17", "success", "QA Auditor Agent: All unit checks passed. Code secure.", 7500);

    setTimeout(() => {
      setPipelineState("done");
      setBudgetSpent(prev => Math.min(prev + 1.85, budgetTotal));
    }, 8200);
    addLogItem("18", "success", "Pipeline complete. Production code output compiled.", 8200);
  };

  // Mock social logins
  const triggerSocialLogin = (provider: string) => {
    setAuthError(null);
    setAuthError(`SSX authentication through ${provider} requires backend token mappings.`);
  };

  const handleLogout = () => {
    setCurrentScreen("auth");
    setSignInPassword("");
    setSignUpPassword("");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#09090B] font-mono">
      <StatusBar style="light" />

      {/* BACKGROUND PARTICLES EFFECT & ACCENTS */}
      <View className="absolute inset-0 z-0 opacity-10">
        <View className="absolute top-10 left-10 w-40 h-40 rounded-full bg-accent-cyan blur-[60px]" />
        <View className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-accent-indigo blur-[60px]" />
      </View>

      {/* SCREEN ROUTING CONTAINER */}
      {currentScreen === "auth" ? (
        
        /* ─────────────────────────────────────────────────────────────────
           LAYER 1: MOBILE AUTHENTICATION GATEWAY SCREEN
           ───────────────────────────────────────────────────────────────── */
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1 justify-center px-5"
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
            className="z-10"
          >
            {/* Header Brand */}
            <View className="items-center mb-8">
              <View className="h-14 w-14 items-center justify-center rounded-xl border border-[#27272A] bg-[#18181B] p-2.5 mb-3 shadow-[0_0_15px_rgba(0,242,254,0.1)]">
                <View className="w-full h-full flex-row flex-wrap justify-between items-between">
                  <View className="w-1.5 h-6 bg-accent-cyan rounded-full rotate-[-45deg] translate-x-[4px] translate-y-[2px]" />
                  <View className="w-2.5 h-2.5 bg-accent-indigo rounded-full translate-x-[-1px] translate-y-[2px]" />
                </View>
              </View>
              <Text className="text-xl font-bold tracking-[2px] text-white">
                AGENTICDEV <Text className="text-accent-cyan">NEXUS</Text>
              </Text>
              <Text className="text-[9px] text-zinc-500 uppercase tracking-widest mt-1">
                Enterprise Mobile Identity
              </Text>
            </View>

            {/* Auth Panel Card */}
            <View className="bg-[#18181B] border border-[#27272A] rounded-2xl p-6 shadow-2xl">
              
              {/* Custom Sliding Tab Selector */}
              <View className="flex-row bg-[#09090B] border border-[#27272A] p-1 rounded-lg mb-6">
                <TouchableOpacity
                  onPress={() => { setAuthTab("signin"); setAuthError(null); }}
                  className={`flex-1 py-2 rounded-md ${authTab === "signin" ? "bg-[#18181B] border border-[#27272A]" : ""}`}
                >
                  <Text className={`text-center text-xs font-bold uppercase tracking-wider ${authTab === "signin" ? "text-white" : "text-zinc-500"}`}>
                    Sign In
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  onPress={() => { setAuthTab("signup"); setAuthError(null); }}
                  className={`flex-1 py-2 rounded-md ${authTab === "signup" ? "bg-[#18181B] border border-[#27272A]" : ""}`}
                >
                  <Text className={`text-center text-xs font-bold uppercase tracking-wider ${authTab === "signup" ? "text-white" : "text-zinc-500"}`}>
                    Register
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Status Warning Banner */}
              {authError && (
                <View className="mb-5 flex-row items-start p-3 bg-red-500/5 border border-red-500/20 rounded-lg">
                  <AlertTriangle className="text-red-400 mr-2.5 mt-0.5" size={14} />
                  <View className="flex-1">
                    <Text className="text-[10px] text-red-400 font-bold uppercase tracking-wider mb-0.5">Authorization Fail</Text>
                    <Text className="text-[10px] text-red-300 font-mono leading-relaxed">{authError}</Text>
                  </View>
                </View>
              )}

              {authSuccess && (
                <View className="mb-5 flex-row items-start p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-lg">
                  <CheckCircle2 className="text-emerald-400 mr-2.5 mt-0.5" size={14} />
                  <View className="flex-1">
                    <Text className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider mb-0.5">Handshake success</Text>
                    <Text className="text-[10px] text-emerald-300 font-mono leading-relaxed">{authSuccess}</Text>
                  </View>
                </View>
              )}

              {/* Form Input Blocks */}
              {authTab === "signin" ? (
                // SIGN IN VIEW
                <View className="space-y-4">
                  <View className="space-y-1.5">
                    <Text className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Business Email</Text>
                    <View className="relative flex-row items-center bg-[#09090B] border border-[#27272A] rounded-lg px-3.5 py-2.5">
                      <Mail className="text-zinc-500 mr-2.5" size={14} />
                      <TextInput
                        placeholder="identity@nexus-corp.com"
                        placeholderTextColor="#4b5563"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        value={signInEmail}
                        onChangeText={setSignInEmail}
                        className="flex-1 text-xs text-white"
                      />
                    </View>
                  </View>

                  <View className="space-y-1.5">
                    <Text className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Corporate Password</Text>
                    <View className="relative flex-row items-center bg-[#09090B] border border-[#27272A] rounded-lg px-3.5 py-2.5">
                      <Lock className="text-zinc-500 mr-2.5" size={14} />
                      <TextInput
                        placeholder="••••••••••••"
                        placeholderTextColor="#4b5563"
                        secureTextEntry={!showSignInPassword}
                        autoCapitalize="none"
                        value={signInPassword}
                        onChangeText={setSignInPassword}
                        className="flex-1 text-xs text-white"
                      />
                      <TouchableOpacity onPress={() => setShowSignInPassword(prev => !prev)} className="p-1">
                        {showSignInPassword ? <EyeOff className="text-zinc-500" size={14} /> : <Eye className="text-zinc-500" size={14} />}
                      </TouchableOpacity>
                    </View>
                  </View>

                  <TouchableOpacity
                    onPress={() => setRememberMe(prev => !prev)}
                    className="flex-row items-center mt-1"
                  >
                    <View className={`w-3.5 h-3.5 rounded border border-[#27272A] justify-center items-center mr-2 ${rememberMe ? "bg-accent-cyan border-accent-cyan" : "bg-[#09090B]"}`}>
                      {rememberMe && <Text className="text-[9px] font-bold text-black">✓</Text>}
                    </View>
                    <Text className="text-[9px] uppercase tracking-wider text-zinc-500">Maintain session persistence</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={handleSignIn}
                    disabled={authLoading}
                    className="w-full mt-4 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-indigo overflow-hidden"
                  >
                    <LinearGradient
                      colors={["#00F2FE", "#4FACFE"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      className="py-3 items-center flex-row justify-center"
                    >
                      <Text className="text-black text-xs font-bold uppercase tracking-widest mr-2">
                        {authLoading ? "Authorizing Node..." : "Authorize Identity"}
                      </Text>
                      <ArrowRight className="text-black" size={13} />
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              ) : (
                // SIGN UP VIEW
                <View className="space-y-4">
                  <View className="space-y-1.5">
                    <Text className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Architect Name</Text>
                    <View className="relative flex-row items-center bg-[#09090B] border border-[#27272A] rounded-lg px-3.5 py-2.5">
                      <User className="text-zinc-500 mr-2.5" size={14} />
                      <TextInput
                        placeholder="Jane Doe"
                        placeholderTextColor="#4b5563"
                        value={signUpName}
                        onChangeText={setSignUpName}
                        className="flex-1 text-xs text-white"
                      />
                    </View>
                  </View>

                  <View className="space-y-1.5">
                    <Text className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Business Email</Text>
                    <View className="relative flex-row items-center bg-[#09090B] border border-[#27272A] rounded-lg px-3.5 py-2.5">
                      <Mail className="text-zinc-500 mr-2.5" size={14} />
                      <TextInput
                        placeholder="jane@nexus-corp.com"
                        placeholderTextColor="#4b5563"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        value={signUpEmail}
                        onChangeText={setSignUpEmail}
                        className="flex-1 text-xs text-white"
                      />
                    </View>
                  </View>

                  <View className="space-y-1.5">
                    <Text className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Organization ID</Text>
                    <View className="relative flex-row items-center bg-[#09090B] border border-[#27272A] rounded-lg px-3.5 py-2.5">
                      <Building className="text-zinc-500 mr-2.5" size={14} />
                      <TextInput
                        placeholder="NEXUS-CORP-9"
                        placeholderTextColor="#4b5563"
                        value={signUpOrg}
                        onChangeText={setSignUpOrg}
                        className="flex-1 text-xs text-white"
                      />
                    </View>
                  </View>

                  <View className="space-y-1.5">
                    <Text className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Access Password</Text>
                    <View className="relative flex-row items-center bg-[#09090B] border border-[#27272A] rounded-lg px-3.5 py-2.5">
                      <Lock className="text-zinc-500 mr-2.5" size={14} />
                      <TextInput
                        placeholder="At least 8 characters"
                        placeholderTextColor="#4b5563"
                        secureTextEntry={!showSignUpPassword}
                        autoCapitalize="none"
                        value={signUpPassword}
                        onChangeText={setSignUpPassword}
                        className="flex-1 text-xs text-white"
                      />
                      <TouchableOpacity onPress={() => setShowSignUpPassword(prev => !prev)} className="p-1">
                        {showSignUpPassword ? <EyeOff className="text-zinc-500" size={14} /> : <Eye className="text-zinc-500" size={14} />}
                      </TouchableOpacity>
                    </View>

                    {/* PASSWORD COMPLEXITY DISPLAY */}
                    {signUpPassword.length > 0 && (
                      <View className="pt-2 space-y-1.5">
                        <View className="flex-row justify-between items-center">
                          <Text className="text-[8px] text-zinc-500 uppercase tracking-wider">Complexity index</Text>
                          <Text className={`text-[8px] uppercase tracking-wider font-bold ${
                            passwordStrength.score === 1 ? "text-red-500" :
                            passwordStrength.score === 2 ? "text-amber-500" :
                            passwordStrength.score === 3 ? "text-cyan-400" :
                            passwordStrength.score === 4 ? "text-emerald-400" : "text-zinc-600"
                          }`}>
                            {passwordStrength.score === 1 && "Extremely Weak"}
                            {passwordStrength.score === 2 && "Vulnerable"}
                            {passwordStrength.score === 3 && "Secure"}
                            {passwordStrength.score === 4 && "Hardened"}
                          </Text>
                        </View>
                        
                        {/* Meter bar grid */}
                        <View className="flex-row gap-1 h-1">
                          <View className={`flex-1 rounded-full ${passwordStrength.score >= 1 ? (passwordStrength.score === 1 ? "bg-rose-500" : "bg-accent-cyan") : "bg-[#09090B]"}`} />
                          <View className={`flex-1 rounded-full ${passwordStrength.score >= 2 ? (passwordStrength.score === 2 ? "bg-amber-500" : "bg-accent-cyan") : "bg-[#09090B]"}`} />
                          <View className={`flex-1 rounded-full ${passwordStrength.score >= 3 ? "bg-accent-cyan" : "bg-[#09090B]"}`} />
                          <View className={`flex-1 rounded-full ${passwordStrength.score >= 4 ? "bg-accent-indigo" : "bg-[#09090B]"}`} />
                        </View>

                        {/* Checklist grid */}
                        <View className="flex-row flex-wrap justify-between pt-1">
                          <Text className={`text-[8px] tracking-wide w-[48%] mb-1 ${passwordStrength.checks.length ? "text-emerald-500" : "text-zinc-600"}`}>
                            {passwordStrength.checks.length ? "✓" : "○"} Min 8 chars
                          </Text>
                          <Text className={`text-[8px] tracking-wide w-[48%] mb-1 ${passwordStrength.checks.upper ? "text-emerald-500" : "text-zinc-600"}`}>
                            {passwordStrength.checks.upper ? "✓" : "○"} Uppercase
                          </Text>
                          <Text className={`text-[8px] tracking-wide w-[48%] ${passwordStrength.checks.number ? "text-emerald-500" : "text-zinc-600"}`}>
                            {passwordStrength.checks.number ? "✓" : "○"} Numeric
                          </Text>
                          <Text className={`text-[8px] tracking-wide w-[48%] ${passwordStrength.checks.special ? "text-emerald-500" : "text-zinc-600"}`}>
                            {passwordStrength.checks.special ? "✓" : "○"} Special sym
                          </Text>
                        </View>
                      </View>
                    )}
                  </View>

                  <TouchableOpacity
                    onPress={() => setAcceptTerms(prev => !prev)}
                    className="flex-row items-start mt-1"
                  >
                    <View className={`w-3.5 h-3.5 rounded border border-[#27272A] justify-center items-center mr-2 mt-0.5 ${acceptTerms ? "bg-accent-cyan border-accent-cyan" : "bg-[#09090B]"}`}>
                      {acceptTerms && <Text className="text-[9px] font-bold text-black">✓</Text>}
                    </View>
                    <Text className="flex-1 text-[9px] uppercase tracking-wider text-zinc-500 leading-normal">
                      I agree to the corporate authorization limits.
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={handleSignUp}
                    disabled={authLoading}
                    className="w-full mt-4 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-indigo overflow-hidden"
                  >
                    <LinearGradient
                      colors={["#00F2FE", "#4FACFE"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      className="py-3 items-center flex-row justify-center"
                    >
                      <Text className="text-black text-xs font-bold uppercase tracking-widest mr-2">
                        {authLoading ? "Allocating Node..." : "Provision Tenant ID"}
                      </Text>
                      <ArrowRight className="text-black" size={13} />
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              )}

              {/* SSO Bypass Separator */}
              <View className="relative items-center justify-center my-6">
                <View className="w-full h-[1px] bg-[#27272A]" />
                <Text className="absolute bg-[#18181B] px-3.5 text-[8px] uppercase tracking-widest text-zinc-500">
                  Or bypass via matrix
                </Text>
              </View>

              {/* Social Login Buttons */}
              <View className="flex-row gap-3">
                <TouchableOpacity
                  onPress={() => triggerSocialLogin("GitHub")}
                  className="flex-1 flex-row items-center justify-center py-2.5 rounded-lg border border-[#27272A] bg-[#09090B]"
                >
                  <Text className="text-zinc-300 text-[10px] uppercase tracking-wider font-bold">
                    GitHub Matrix
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => triggerSocialLogin("Google")}
                  className="flex-1 flex-row items-center justify-center py-2.5 rounded-lg border border-[#27272A] bg-[#09090B]"
                >
                  <Text className="text-zinc-300 text-[10px] uppercase tracking-wider font-bold">
                    Google Matrix
                  </Text>
                </TouchableOpacity>
              </View>

            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      ) : (
        
        /* ─────────────────────────────────────────────────────────────────
           LAYER 2 & 3: MOBILE AGENTIC CORE WORKSPACE & VISUALIZER SCREEN
           ───────────────────────────────────────────────────────────────── */
        <View className="flex-1">
          {/* Header Component */}
          <View className="z-10 flex-row items-center justify-between px-4 py-4.5 border-b border-[#27272A] bg-black/40">
            <View className="flex-row items-center gap-2.5">
              <View className="h-7 w-7 items-center justify-center rounded-md border border-[#27272A] bg-[#18181B] p-1.5 shadow-[0_0_10px_rgba(0,242,254,0.1)]">
                <View className="w-full h-full flex-row flex-wrap justify-between items-between">
                  <View className="w-1 h-3 bg-accent-cyan rounded-full rotate-[-45deg] translate-x-[2px] translate-y-[1px]" />
                  <View className="w-1.5 h-1.5 bg-accent-indigo rounded-full translate-x-[-0.5px] translate-y-[1px]" />
                </View>
              </View>
              <View>
                <Text className="text-xs font-extrabold tracking-widest text-zinc-100 uppercase">
                  Nexus <Text className="text-accent-cyan">Mobile</Text>
                </Text>
                <View className="flex-row items-center mt-0.5">
                  <View className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1.5 animate-ping" />
                  <Text className="text-[7px] text-zinc-500 uppercase tracking-widest">Sync pool: Active</Text>
                </View>
              </View>
            </View>

            <View className="flex-row items-center gap-3">
              <View className="border border-[#27272A] bg-[#18181B] px-2 py-1 rounded">
                <Text className="text-[7px] text-accent-cyan font-bold tracking-wider uppercase">NEXUS-CORP-9</Text>
              </View>
              <TouchableOpacity onPress={handleLogout} className="p-1">
                <LogOut className="text-zinc-500 hover:text-white" size={14} />
              </TouchableOpacity>
            </View>
          </View>

          {/* MAIN SCROLLABLE AGENTIC WORKSPACE LAYOUT */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            className="flex-grow z-10"
            contentContainerStyle={{ paddingBottom: 30 }}
          >
            <View className="p-4 space-y-5">
              
              {/* PARAMETER CONFIGURATION GROUP */}
              <View className="bg-[#18181B] border border-[#27272A] rounded-xl p-4.5 space-y-4">
                <View className="flex-row justify-between items-center border-b border-[#27272A] pb-2.5">
                  <Text className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider flex-row items-center">
                    <Server className="text-accent-cyan mr-1.5" size={12} />
                    Parameter Router Configuration
                  </Text>
                  <Text className="text-[8px] text-zinc-500 uppercase">System: Node-9</Text>
                </View>

                {/* Model Router Dropdown / Picker Selection */}
                <View className="space-y-1.5">
                  <Text className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Multi-Model Router</Text>
                  <TouchableOpacity
                    onPress={() => setShowRouterPicker(prev => !prev)}
                    className="flex-row items-center justify-between bg-[#09090B] border border-[#27272A] rounded-lg px-3.5 py-2.5"
                  >
                    <Text className="text-xs text-white font-mono uppercase font-bold">
                      {modelRouter === "gemini" && "Gemini 1.5 Pro (Target Auto)"}
                      {modelRouter === "gpt4o" && "GPT-4o Agentic Router"}
                      {modelRouter === "claude" && "Claude 3.5 Sonnet Engine"}
                    </Text>
                    <ChevronDown className="text-zinc-500" size={14} />
                  </TouchableOpacity>

                  {/* Dropdown Options */}
                  {showRouterPicker && (
                    <View className="bg-[#09090B] border border-[#27272A] rounded-lg overflow-hidden mt-1">
                      <TouchableOpacity
                        onPress={() => { setModelRouter("gemini"); setShowRouterPicker(false); }}
                        className={`px-3.5 py-2.5 border-b border-[#18181B] ${modelRouter === "gemini" ? "bg-accent-cyan/5" : ""}`}
                      >
                        <Text className={`text-[10px] uppercase font-bold tracking-wider ${modelRouter === "gemini" ? "text-accent-cyan" : "text-zinc-400"}`}>Gemini 1.5 Pro (Target Auto)</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => { setModelRouter("gpt4o"); setShowRouterPicker(false); }}
                        className={`px-3.5 py-2.5 border-b border-[#18181B] ${modelRouter === "gpt4o" ? "bg-accent-cyan/5" : ""}`}
                      >
                        <Text className={`text-[10px] uppercase font-bold tracking-wider ${modelRouter === "gpt4o" ? "text-accent-cyan" : "text-zinc-400"}`}>GPT-4o Agentic Router</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => { setModelRouter("claude"); setShowRouterPicker(false); }}
                        className={`px-3.5 py-2.5 ${modelRouter === "claude" ? "bg-accent-cyan/5" : ""}`}
                      >
                        <Text className={`text-[10px] uppercase font-bold tracking-wider ${modelRouter === "claude" ? "text-accent-cyan" : "text-zinc-400"}`}>Claude 3.5 Sonnet Engine</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>

                {/* Constraint Selector */}
                <View className="space-y-1.5">
                  <Text className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Optimized Execution Path</Text>
                  <View className="flex-row bg-[#09090B] border border-[#27272A] p-1 rounded-lg">
                    <TouchableOpacity
                      onPress={() => setPerformancePath("speed")}
                      className={`flex-1 py-1.5 rounded-md ${performancePath === "speed" ? "bg-[#18181B]" : ""}`}
                    >
                      <Text className={`text-center text-[9px] font-bold uppercase tracking-wider ${performancePath === "speed" ? "text-accent-cyan" : "text-zinc-500"}`}>
                        Performance Path
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setPerformancePath("security")}
                      className={`flex-1 py-1.5 rounded-md ${performancePath === "security" ? "bg-[#18181B]" : ""}`}
                    >
                      <Text className={`text-center text-[9px] font-bold uppercase tracking-wider ${performancePath === "security" ? "text-accent-indigo" : "text-zinc-500"}`}>
                        Security Path
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Main Code Specification Textarea */}
                <View className="space-y-1.5">
                  <Text className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Describe your Programming Task</Text>
                  <View className="bg-[#09090B] border border-[#27272A] rounded-lg px-3 py-2.5">
                    <TextInput
                      multiline
                      numberOfLines={4}
                      placeholder="e.g. Write a script to monitor memory usage and trigger a custom cleanup algorithm when thresholds exceed 85%."
                      placeholderTextColor="#4b5563"
                      value={taskDescription}
                      onChangeText={setTaskDescription}
                      className="text-xs text-white font-mono leading-relaxed h-20"
                      textAlignVertical="top"
                    />
                  </View>
                </View>

                {/* Corporate Budget Gauge */}
                <View className="space-y-2 pt-2">
                  <View className="flex-row justify-between items-center text-[9px] uppercase tracking-wider">
                    <Text className="text-zinc-500">Corporate Budget limit</Text>
                    <Text className="text-accent-cyan font-bold">${budgetSpent.toFixed(2)} / ${budgetTotal.toFixed(2)}</Text>
                  </View>
                  <View className="w-full h-2 bg-[#09090B] rounded-full overflow-hidden border border-[#27272A]">
                    <LinearGradient
                      colors={["#00F2FE", "#4FACFE"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={{ width: `${(budgetSpent / budgetTotal) * 100}%`, height: "100%" }}
                    />
                  </View>
                  <View className="flex-row justify-between text-[7px] text-zinc-600 uppercase tracking-widest">
                    <Text>Min allocation</Text>
                    <Text>{((budgetSpent / budgetTotal) * 100).toFixed(1)}% consumed</Text>
                  </View>
                </View>

                {/* Primary Execute Action Button */}
                <TouchableOpacity
                  onPress={triggerPipeline}
                  disabled={pipelineState !== "idle" && pipelineState !== "done"}
                  className="w-full rounded-lg overflow-hidden mt-1"
                >
                  <LinearGradient
                    colors={["#00F2FE", "#4FACFE"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    className="py-3 items-center flex-row justify-center"
                  >
                    <Cpu className="text-black mr-2" size={14} />
                    <Text className="text-black text-xs font-extrabold uppercase tracking-widest">
                      {pipelineState === "idle" && "Execute Agentic Pipeline"}
                      {pipelineState === "routing" && "Routing Pipeline..."}
                      {pipelineState === "developing" && "Synthesizing Code..."}
                      {pipelineState === "verifying" && "Auditing Compliance..."}
                      {pipelineState === "done" && "Execute Pipeline Again"}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>

              {/* ─────────────────────────────────────────────────────────────
                 LAYER 3: LIVE STATE VISUALIZER (GoT Map & Terminal Shell)
                 ───────────────────────────────────────────────────────────── */}
              
              {/* GoT Nodes Pipeline Map */}
              <View className="bg-[#18181B] border border-[#27272A] rounded-xl p-4.5 space-y-4">
                <Text className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider flex-row items-center border-b border-[#27272A] pb-2.5">
                  <Activity className="text-accent-indigo mr-1.5" size={12} />
                  Graph-of-Thought Pipeline Map
                </Text>

                {/* Nodes Flex Grid */}
                <View className="flex-row justify-between items-center py-2.5 px-1 bg-[#09090B] border border-[#27272A] rounded-lg">
                  {/* Node 1: Router */}
                  <View className="items-center flex-1">
                    <Animated.View
                      style={{ transform: [{ scale: pulseAnimRouter }] }}
                      className={`h-9 w-9 rounded-full justify-center items-center border ${
                        pipelineState === "routing" ? "border-accent-cyan bg-accent-cyan/10" : "border-[#27272A] bg-[#18181B]"
                      }`}
                    >
                      <Server className={pipelineState === "routing" ? "text-accent-cyan" : "text-zinc-500"} size={13} />
                    </Animated.View>
                    <Text className={`text-[8px] uppercase tracking-wider font-bold mt-1.5 ${pipelineState === "routing" ? "text-accent-cyan" : "text-zinc-500"}`}>Router</Text>
                  </View>

                  {/* Flow Vector 1 */}
                  <View className="w-6 items-center">
                    <Text className={`text-[9px] font-bold ${pipelineState === "developing" || pipelineState === "verifying" || pipelineState === "done" ? "text-accent-cyan" : "text-zinc-700"}`}>──►</Text>
                  </View>

                  {/* Node 2: Developer */}
                  <View className="items-center flex-1">
                    <Animated.View
                      style={{ transform: [{ scale: pulseAnimDeveloper }] }}
                      className={`h-9 w-9 rounded-full justify-center items-center border ${
                        pipelineState === "developing" ? "border-accent-cyan bg-accent-cyan/10" : "border-[#27272A] bg-[#18181B]"
                      }`}
                    >
                      <Code className={pipelineState === "developing" ? "text-accent-cyan" : "text-zinc-500"} size={13} />
                    </Animated.View>
                    <Text className={`text-[8px] uppercase tracking-wider font-bold mt-1.5 ${pipelineState === "developing" ? "text-accent-cyan" : "text-zinc-500"}`}>Developer</Text>
                  </View>

                  {/* Flow Vector 2 */}
                  <View className="w-6 items-center">
                    <Text className={`text-[9px] font-bold ${pipelineState === "verifying" || pipelineState === "done" ? "text-accent-cyan" : "text-zinc-700"}`}>──►</Text>
                  </View>

                  {/* Node 3: QA Auditor */}
                  <View className="items-center flex-1">
                    <Animated.View
                      style={{ transform: [{ scale: pulseAnimQA }] }}
                      className={`h-9 w-9 rounded-full justify-center items-center border ${
                        pipelineState === "verifying" ? "border-accent-cyan bg-accent-cyan/10" : "border-[#27272A] bg-[#18181B]"
                      }`}
                    >
                      <Shield className={pipelineState === "verifying" ? "text-accent-cyan" : "text-zinc-500"} size={13} />
                    </Animated.View>
                    <Text className={`text-[8px] uppercase tracking-wider font-bold mt-1.5 ${pipelineState === "verifying" ? "text-accent-cyan" : "text-zinc-500"}`}>QA Auditor</Text>
                  </View>
                </View>
              </View>

              {/* TABBED CODE, LOGS & SECURITY OUTPUT PANELS */}
              <View className="bg-[#18181B] border border-[#27272A] rounded-xl overflow-hidden shadow-xl">
                
                {/* Horizontal Tab Selector */}
                <View className="flex-row bg-[#09090B] border-b border-[#27272A]">
                  <TouchableOpacity
                    onPress={() => setOutputTab("code")}
                    className={`flex-1 py-3 flex-row justify-center items-center border-r border-[#27272A] ${outputTab === "code" ? "bg-[#18181B]" : ""}`}
                  >
                    <Code className={outputTab === "code" ? "text-accent-cyan" : "text-zinc-500"} size={12} />
                    <Text className={`text-[9px] font-bold uppercase tracking-wider ml-1.5 ${outputTab === "code" ? "text-white" : "text-zinc-500"}`}>
                      Product Code
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setOutputTab("logs")}
                    className={`flex-1 py-3 flex-row justify-center items-center border-r border-[#27272A] ${outputTab === "logs" ? "bg-[#18181B]" : ""}`}
                  >
                    <Terminal className={outputTab === "logs" ? "text-accent-cyan" : "text-zinc-500"} size={12} />
                    <Text className={`text-[9px] font-bold uppercase tracking-wider ml-1.5 ${outputTab === "logs" ? "text-white" : "text-zinc-500"}`}>
                      Sandbox Logs
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setOutputTab("security")}
                    className={`flex-1 py-3 flex-row justify-center items-center ${outputTab === "security" ? "bg-[#18181B]" : ""}`}
                  >
                    <Shield className={outputTab === "security" ? "text-accent-cyan" : "text-zinc-500"} size={12} />
                    <Text className={`text-[9px] font-bold uppercase tracking-wider ml-1.5 ${outputTab === "security" ? "text-white" : "text-zinc-500"}`}>
                      Compliance
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Display Panels */}
                <View className="p-4 bg-[#18181B] min-h-[160px]">
                  
                  {/* TAB A: CODE PANEL */}
                  {outputTab === "code" && (
                    <View className="space-y-2">
                      <View className="flex-row justify-between items-center text-[7px] text-zinc-500 uppercase tracking-widest font-mono">
                        <Text>Path: app/main.py</Text>
                        <Text>Lines: 12</Text>
                      </View>
                      <View className="bg-[#09090B] border border-[#27272A] p-3 rounded-lg font-mono">
                        <Text className="text-[10px] text-zinc-500 leading-relaxed font-mono">
                          {pipelineState === "done" ? (
                            <Text className="text-zinc-300">
                              <Text className="text-purple-400">import</Text> psutil{"\n"}
                              <Text className="text-purple-400">import</Text> os{"\n"}
                              {"\n"}
                              <Text className="text-purple-400">def</Text> <Text className="text-blue-400">monitor_system_memory</Text>():{"\n"}
                              {"    "}mem = psutil.virtual_memory(){"\n"}
                              {"    "}threshold = <Text className="text-amber-500">85.0</Text>{"\n"}
                              {"    "}<Text className="text-purple-400">if</Text> mem.percent &gt; threshold:{"\n"}
                              {"        "}os.system(<Text className="text-emerald-400">"sync; echo 3 &gt; /proc/sys/vm/drop_caches"</Text>){"\n"}
                              {"        "}<Text className="text-purple-400">return</Text> <Text className="text-amber-500">True</Text>{"\n"}
                              {"    "}<Text className="text-purple-400">return</Text> <Text className="text-amber-500">False</Text>
                            </Text>
                          ) : (
                            "No code compiled yet. Dispatch pipeline trigger sequence."
                          )}
                        </Text>
                      </View>
                    </View>
                  )}

                  {/* TAB B: SANDBOX LOGS PANEL */}
                  {outputTab === "logs" && (
                    <View className="space-y-2">
                      <View className="flex-row justify-between items-center text-[7px] text-zinc-500 uppercase tracking-widest font-mono">
                        <Text>Terminal Stdout</Text>
                        <Text>Buffer: {logs.length}</Text>
                      </View>
                      
                      <View className="bg-[#09090B] border border-[#27272A] p-2.5 rounded-lg h-36">
                        <FlatList
                          data={logs}
                          keyExtractor={item => item.id}
                          showsVerticalScrollIndicator={true}
                          renderItem={({ item }) => (
                            <View className="flex-row gap-2 mb-1.5">
                              <Text className="text-[8px] text-zinc-600 font-mono">[{new Date().toLocaleTimeString().slice(0, 5)}]</Text>
                              <Text className={`text-[9px] font-mono leading-relaxed flex-1 ${
                                item.type === "success" ? "text-emerald-400" :
                                item.type === "error" ? "text-rose-400 font-bold" : "text-accent-cyan"
                              }`}>
                                {item.text}
                              </Text>
                            </View>
                          )}
                        />
                      </View>
                    </View>
                  )}

                  {/* TAB C: COMPLIANCE ASSESSMENT PANEL */}
                  {outputTab === "security" && (
                    <View className="space-y-3 font-mono">
                      <View className="flex-row justify-between items-center text-[7px] text-zinc-500 uppercase tracking-widest pb-1 border-b border-[#27272A]">
                        <Text>Static Vulnerability Analysis</Text>
                        <Text>Scanner v1.2</Text>
                      </View>

                      {pipelineState === "done" ? (
                        <View className="space-y-2">
                          <View className="flex-row justify-between items-center p-2 bg-emerald-500/5 border border-emerald-500/20 rounded">
                            <Text className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider">Secret Key Leaks</Text>
                            <Text className="text-[9px] text-zinc-300 font-bold bg-[#09090B] px-2 py-0.5 rounded border border-[#27272A]">CLEAN</Text>
                          </View>
                          
                          <View className="flex-row justify-between items-center p-2 bg-emerald-500/5 border border-emerald-500/20 rounded">
                            <Text className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider">Dependency Vulnerability</Text>
                            <Text className="text-[9px] text-zinc-300 font-bold bg-[#09090B] px-2 py-0.5 rounded border border-[#27272A]">0 DETECTED</Text>
                          </View>

                          <View className="flex-row justify-between items-center p-2 bg-amber-500/5 border border-amber-500/20 rounded">
                            <Text className="text-[9px] font-bold text-amber-400 uppercase tracking-wider">System CLI Hijack</Text>
                            <Text className="text-[9px] text-zinc-300 font-bold bg-[#09090B] px-2 py-0.5 rounded border border-[#27272A]">1 WARNING (os.system)</Text>
                          </View>
                        </View>
                      ) : (
                        <Text className="text-[9px] text-zinc-500 font-mono">No security report generated. Complete code synthesis first.</Text>
                      )}
                    </View>
                  )}

                </View>
              </View>

            </View>
          </ScrollView>
        </View>
      )}

      {/* FOOTER */}
      <View className="relative z-10 py-3 border-t border-[#27272A] bg-black/40 items-center justify-between px-5 flex-row">
        <Text className="text-[7px] text-zinc-600 uppercase tracking-widest">
          © AgenticDev Nexus
        </Text>
        <Text className="text-[7px] text-zinc-600 uppercase tracking-widest">
          Auth Secure Local Node-9
        </Text>
      </View>

    </SafeAreaView>
  );
}
