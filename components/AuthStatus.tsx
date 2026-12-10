"use client";

import { useEffect, useState } from "react";
import { supabase } from "../app/lib/supabase";

export default function AuthStatus() {
const [email, setEmail] = useState<string | null>(null);
const [fullName, setFullName] = useState<string | null>(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
let mounted = true;

async function loadProfile(user: {
id: string;
email?: string;
user_metadata?: { full_name?: string };
} | null) {
if (!user) {
if (mounted) {
setEmail(null);
setFullName(null);
setLoading(false);
}
return;
}

const { data } = await supabase
.from("profiles")
.select("full_name")
.eq("id", user.id)
.maybeSingle();

if (!mounted) return;

setEmail(user.email ?? null);
setFullName(
data?.full_name ?? user.user_metadata?.full_name ?? null
);
setLoading(false);
}

supabase.auth.getUser().then(({ data }) => {
loadProfile(data.user);
});

const {
data: { subscription },
} = supabase.auth.onAuthStateChange((_event, session) => {
loadProfile(session?.user ?? null);
});

return () => {
mounted = false;
subscription.unsubscribe();
};
}, []);

async function handleLogout() {
const { error } = await supabase.auth.signOut();

if (error) {
alert("Logout failed. Please try again.");
return;
}

window.location.href = "/login";
}

if (loading) {
return <p className="text-sm text-gray-400">Checking account...</p>;
}

if (!email) {
return (
<a href="/login" className="text-[#d4b36b]">
Login / Sign Up
</a>
);
}

return (
<div className="flex flex-wrap items-center gap-3">
<div className="text-right">
<p className="text-sm font-semibold text-[#d4b36b]">
{fullName || "RAFIONIQ User"}
</p>
<p className="text-xs text-gray-400">{email}</p>
</div>

<button
onClick={handleLogout}
className="rounded-lg bg-[#d4b36b] px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110"
>
Log Out
</button>
</div>
);
}
