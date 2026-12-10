"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";

export default function LoginPage() {
const [mode, setMode] = useState<"login" | "signup">("signup");
const [fullName, setFullName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [message, setMessage] = useState("");
const [messageType, setMessageType] = useState<"success" | "error">("error");
const [loading, setLoading] = useState(false);
const [resetMode, setResetMode] = useState(false);

async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
e.preventDefault();
setMessage("");

if (loading) return;

if (resetMode) {
setLoading(true);

try {
const { error } = await supabase.auth.resetPasswordForEmail(
email.trim(),
{
redirectTo: `${window.location.origin}/login`,
}
);

if (error) throw error;

setMessageType("success");
setMessage("Password recovery instructions have been sent if this email is registered.");
} catch (error) {
setMessageType("error");
setMessage(error instanceof Error ? error.message : "Something went wrong.");
} finally {
setLoading(false);
}

return;
}

if (mode === "signup" && !fullName.trim()) {
setMessageType("error");
setMessage("Please enter your full name.");
return;
}

if (password.length < 8) {
setMessageType("error");
setMessage("Password must be at least 8 characters.");
return;
}

setLoading(true);

try {
if (mode === "signup") {
const { data, error } = await supabase.auth.signUp({
email: email.trim(),
password,
options: {
data: {
full_name: fullName.trim(),
},
},
});

if (error) throw error;

if (data.session) {
window.location.href = "/";
} else {
setMessageType("success");
setMessage("Registration successful. Please check your email to confirm your account.");
}
} else {
const { error } = await supabase.auth.signInWithPassword({
email: email.trim(),
password,
});

if (error) throw error;

window.location.href = "/";
}
} catch (error) {
setMessageType("error");
setMessage(
error instanceof Error ? error.message : "Something went wrong."
);
} finally {
setLoading(false);
}
}

const inputStyle: React.CSSProperties = {
width: "100%",
padding: "13px 14px",
marginTop: "9px",
marginBottom: "20px",
background: "#090a0c",
border: "1px solid #34363b",
borderRadius: "10px",
color: "white",
boxSizing: "border-box",
outline: "none",
fontSize: "14px",
};

const labelStyle: React.CSSProperties = {
color: "#c4c5c8",
fontSize: "12px",
fontWeight: 600,
letterSpacing: "0.5px",
};

return (
<main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#08090b] px-5 py-12 text-white">

<div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#c5a45c]/10 blur-3xl" />

<section className="relative w-full max-w-[460px] rounded-3xl border border-[#c5a45c]/20 bg-gradient-to-br from-[#191a1c] to-[#0e0f12] p-7 shadow-2xl shadow-black/40 md:p-10">

<div className="text-center">

<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d4b36b]/40 bg-[#c5a45c]/10 text-3xl font-bold text-[#d4b36b]">
R
</div>

<h1 className="mt-6 text-3xl font-bold tracking-[0.2em] text-[#d4b36b]">
RAFIONIQ
</h1>

<p className="mt-3 text-xs tracking-widest text-gray-500">
THINK INTELLIGENT. TRADE CONFIDENTLY.
</p>

<div className="mx-auto mt-7 h-px w-20 bg-[#c5a45c]/50" />

<h2 className="mt-7 text-xl font-semibold text-white">
{resetMode
? "Reset Your Password"
: mode === "signup"
? "Create Your Account"
: "Welcome Back"}
</h2>

<p className="mt-2 text-sm text-gray-400">
{resetMode
? "Enter your email to receive recovery instructions."
: mode === "signup"
? "Join the RAFIONIQ educational platform."
: "Sign in to access your workspace."}
</p>

</div>

{!resetMode && (
<div className="mt-8 flex gap-2 rounded-xl border border-[#292b30] bg-[#090a0c] p-1">

<button
type="button"
onClick={() => {
setMode("signup");
setMessage("");
}}
className={`flex-1 rounded-lg py-3 text-sm font-semibold transition ${
mode === "signup"
? "bg-[#d4b36b] text-black"
: "text-gray-400 hover:text-white"
}`}
>
Sign Up
</button>

<button
type="button"
onClick={() => {
setMode("login");
setMessage("");
}}
className={`flex-1 rounded-lg py-3 text-sm font-semibold transition ${
mode === "login"
? "bg-[#d4b36b] text-black"
: "text-gray-400 hover:text-white"
}`}
>
Login
</button>

</div>
)}

<form onSubmit={handleSubmit} className="mt-7">

{mode === "signup" && !resetMode && (
<>
<label style={labelStyle}>FULL NAME</label>
<input
type="text"
required
autoComplete="name"
value={fullName}
onChange={(e) => setFullName(e.target.value)}
placeholder="Enter your full name"
style={inputStyle}
/>
</>
)}

<label style={labelStyle}>EMAIL ADDRESS</label>
<input
type="email"
required
autoComplete="email"
value={email}
onChange={(e) => setEmail(e.target.value)}
placeholder="Enter your email address"
style={inputStyle}
/>

{!resetMode && (
<>
<label style={labelStyle}>PASSWORD</label>

<div className="relative">
<input
type={showPassword ? "text" : "password"}
required
minLength={8}
autoComplete={
mode === "signup" ? "new-password" : "current-password"
}
value={password}
onChange={(e) => setPassword(e.target.value)}
placeholder="Enter your password"
style={{ ...inputStyle, paddingRight: "85px" }}
/>

<button
type="button"
onClick={() => setShowPassword(!showPassword)}
className="absolute right-3 top-3 text-xs font-semibold text-[#d4b36b] hover:text-white"
>
{showPassword ? "HIDE" : "SHOW"}
</button>
</div>
</>
)}

<button
type="submit"
disabled={loading}
className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#c5a45c] to-[#e3c985] py-4 text-sm font-bold text-black shadow-lg shadow-[#c5a45c]/10 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
>
{loading
? "PLEASE WAIT..."
: resetMode
? "SEND RECOVERY EMAIL"
: mode === "signup"
? "CREATE ACCOUNT"
: "SIGN IN"}
</button>

</form>

{message && (
<div
className={`mt-6 rounded-xl border p-4 text-sm leading-6 ${
messageType === "success"
? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
: "border-red-500/30 bg-red-500/10 text-red-300"
}`}
>
{message}
</div>
)}

<div className="mt-6 text-center">

{!resetMode && mode === "login" && (
<button
type="button"
onClick={() => {
setResetMode(true);
setMessage("");
}}
className="text-xs text-[#d4b36b] transition hover:text-white"
>
Forgot your password?
</button>
)}

{resetMode && (
<button
type="button"
onClick={() => {
setResetMode(false);
setMessage("");
}}
className="text-xs text-[#d4b36b] transition hover:text-white"
>
Back to Login
</button>
)}

</div>

<div className="mt-8 border-t border-[#292b30] pt-6 text-center">

<Link
href="/"
className="text-xs text-gray-400 transition hover:text-[#d4b36b]"
>
← Back to Dashboard
</Link>

<p className="mt-5 text-[10px] leading-6 tracking-wide text-gray-600">
RAFIONIQ PROVIDES EDUCATIONAL AND SIMULATED TOOLS ONLY.
<br />
NO LIVE TRADING OR PERSONALIZED INVESTMENT ADVICE.
</p>

<p className="mt-4 text-[10px] tracking-widest text-gray-700">
RAFIONIQ © 2026
</p>

</div>

</section>

</main>
);
}