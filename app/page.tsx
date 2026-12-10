"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AuthStatus from "../components/AuthStatus";
import { supabase } from "./lib/supabase";

type Trade = {
id: string;
market: string;
symbol: string;
direction: string;
entry: number;
exit: number;
result: number;
trade_date: string;
created_at: string;
};

const gold = "#d4b36b";

const markets = [
{ name: "Forex", subtitle: "Foreign Exchange Market", icon: "⇄", number: "01" },
{ name: "Gold", subtitle: "Precious Metals Market", icon: "◇", number: "02" },
{ name: "Crypto", subtitle: "Digital Asset Market", icon: "₿", number: "03" },
{ name: "Stocks", subtitle: "Global Equity Markets", icon: "▥", number: "04" },
];

const tools = [
{
name: "Multi-Market Calculator",
description: "Educational position sizing and risk calculations.",
href: "/calculator",
icon: "▦",
},
{
name: "Trading Journal",
description: "Record and review simulated trading activity.",
href: "/journal",
icon: "▤",
},
{
name: "Performance Analytics",
description: "Explore statistics from your saved journal.",
href: "/analytics",
icon: "▥",
},
];

export default function Home() {
const [trades, setTrades] = useState<Trade[]>([]);
const [totalTrades, setTotalTrades] = useState(0);
const [loaded, setLoaded] = useState(false);
const [loggedIn, setLoggedIn] = useState(false);
const [errorMessage, setErrorMessage] = useState("");

useEffect(() => {
let mounted = true;

async function loadDashboard(userId: string | null) {
if (!mounted) return;

setLoaded(false);
setErrorMessage("");

if (!userId) {
setLoggedIn(false);
setTrades([]);
setTotalTrades(0);
setLoaded(true);
return;
}

setLoggedIn(true);

const { data, error, count } = await supabase
.from("trades")
.select(
"id, market, symbol, direction, entry, exit, result, trade_date, created_at",
{ count: "exact" }
)
.eq("user_id", userId)
.order("created_at", { ascending: false });

if (!mounted) return;

if (error) {
setErrorMessage("Unable to load your performance data.");
setTrades([]);
setTotalTrades(0);
} else {
const savedTrades = (data || []) as Trade[];
setTrades(savedTrades);
setTotalTrades(count ?? savedTrades.length);
}

setLoaded(true);
}

supabase.auth.getUser().then(({ data, error }) => {
if (!mounted) return;
void loadDashboard(error ? null : data.user?.id ?? null);
});

const {
data: { subscription },
} = supabase.auth.onAuthStateChange((_event, session) => {
void loadDashboard(session?.user?.id ?? null);
});

return () => {
mounted = false;
subscription.unsubscribe();
};
}, []);


const wins = trades.filter(
(trade) => Number(trade.result) > 0
).length;

const winRate =
totalTrades > 0 ? (wins / totalTrades) * 100 : 0;

const netResult = trades.reduce(
(sum, trade) => sum + (Number(trade.result) || 0),
0
);

const money = (value: number) =>
`${value < 0 ? "-" : ""}$${Math.abs(value).toFixed(2)}`;

const stats = [
{
title: "Total Trades",
value: totalTrades.toString(),
icon: "▤",
note: "Recorded simulations",
color: "text-white",
},
{
title: "Winning Trades",
value: wins.toString(),
icon: "↗",
note: "Positive simulated results",
color: "text-emerald-400",
},
{
title: "Win Rate",
value: `${winRate.toFixed(1)}%`,
icon: "◉",
note: "Based on recorded trades",
color: "text-[#e2c17c]",
},
{
title: "Net Result",
value: money(netResult),
icon: "◇",
note: "Simulated account result",
color: netResult >= 0 ? "text-emerald-400" : "text-red-400",
},
];

return (
<main className="max-w-[1500px] mx-auto px-4 py-6 md:px-8 md:py-9 space-y-8">

{/* TOP ACCOUNT BAR */}
<section className="flex flex-wrap justify-between items-center gap-4 rounded-2xl border border-[#c5a45c]/20 bg-[#111317] px-5 py-4 shadow-lg shadow-black/20">
<div>
<p className="text-[10px] font-bold tracking-[0.23em] text-[#d4b36b]">
RAFIONIQ ACCOUNT
</p>
<p className="text-sm text-gray-400 mt-1">
Your personal workspace
</p>
</div>
<AuthStatus />
</section>

{/* HERO */}
<section className="relative overflow-hidden rounded-[28px] border border-[#c5a45c]/25 bg-gradient-to-br from-[#211c12] via-[#15171b] to-[#0e1014] p-7 md:p-12 shadow-2xl shadow-black/30">
<div className="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-[#d4b36b]/10" />
<div className="absolute -right-10 -top-14 h-52 w-52 rounded-full border border-[#d4b36b]/10" />
<div className="absolute right-16 top-20 h-28 w-28 rounded-full bg-[#d4b36b]/5 blur-3xl" />

<div className="relative z-10 max-w-3xl">
<div className="inline-flex items-center gap-2 rounded-full border border-[#d4b36b]/25 bg-[#d4b36b]/5 px-4 py-2">
<span className="h-2 w-2 rounded-full bg-[#d4b36b]" />
<span className="text-[10px] font-semibold tracking-[0.2em] text-[#e2c17c]">
AI TRADING INTELLIGENCE PLATFORM
</span>
</div>

<h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
Think Intelligent.
<br />
<span className="bg-gradient-to-r from-[#f0d99f] via-[#d4b36b] to-[#a78342] bg-clip-text text-transparent">
Trade Confidently.
</span>
</h1>

<p className="mt-6 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
Welcome to RAFIONIQ — an educational environment for
exploring financial markets, understanding analytical
concepts, and tracking simulated performance.
</p>

<div className="mt-8 flex flex-wrap gap-3">
<Link
href="/calculator"
className="rounded-xl bg-gradient-to-r from-[#e3c47e] to-[#bd9651] px-6 py-3 text-sm font-bold text-[#17130a] shadow-lg shadow-[#c5a45c]/10 transition hover:brightness-110"
>
Open Calculator →
</Link>

<Link
href="/about"
className="rounded-xl border border-[#c5a45c]/40 bg-black/20 px-6 py-3 text-sm font-semibold text-[#e2c17c] transition hover:bg-[#c5a45c]/10"
>
Discover RAFIONIQ
</Link>
</div>
</div>

<div className="relative z-10 mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-6">
<div>
<p className="text-[10px] tracking-widest text-gray-500">PLATFORM</p>
<p className="mt-1 text-sm font-semibold text-gray-200">Educational</p>
</div>
<div>
<p className="text-[10px] tracking-widest text-gray-500">MARKETS</p>
<p className="mt-1 text-sm font-semibold text-gray-200">4 Categories</p>
</div>
<div>
<p className="text-[10px] tracking-widest text-gray-500">ENVIRONMENT</p>
<p className="mt-1 text-sm font-semibold text-[#d4b36b]">Simulation Only</p>
</div>
</div>
</section>

{/* MARKETS */}
<section>
<div className="mb-6 flex flex-wrap items-end justify-between gap-4">
<div>
<p className="text-[10px] font-bold tracking-[0.28em] text-[#d4b36b]">
GLOBAL MARKETS
</p>
<h2 className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
Market Overview
</h2>
<p className="mt-2 text-sm text-gray-500">
Explore four major financial market categories.
</p>
</div>

<span className="rounded-full border border-[#d4b36b]/20 bg-[#d4b36b]/5 px-4 py-2 text-xs font-medium text-[#e2c17c]">
04 Markets Available
</span>
</div>

<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
{markets.map((market) => (
<Link
key={market.name}
href="/calculator"
className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#1b1d21] to-[#101114] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b36b]/50 hover:shadow-xl hover:shadow-[#d4b36b]/[0.06]"
>
<div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#d4b36b]/[0.04] blur-2xl transition group-hover:bg-[#d4b36b]/10" />

<div className="relative flex items-center justify-between">
<span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d4b36b]/20 bg-[#d4b36b]/[0.08] text-2xl text-[#e2c17c] transition group-hover:bg-[#d4b36b]/15">
{market.icon}
</span>
<span className="text-xs font-medium tracking-widest text-gray-600">
{market.number}
</span>
</div>

<div className="relative mt-7">
<h3 className="text-xl font-bold text-white transition group-hover:text-[#e2c17c]">
{market.name}
</h3>
<p className="mt-2 text-sm text-gray-500">
{market.subtitle}
</p>
</div>

<div className="relative mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
<span className="text-xs text-gray-500">Explore Category</span>
<span className="text-[#d4b36b] transition-transform duration-300 group-hover:translate-x-1">
→
</span>
</div>
</Link>
))}
</div>
</section>


{/* PERFORMANCE */}
<section>
<div className="mb-6 flex flex-wrap items-end justify-between gap-4">
<div>
<p className="text-[10px] font-bold tracking-[0.28em] text-[#d4b36b]">
YOUR STATISTICS
</p>
<h2 className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
Performance Overview
</h2>
<p className="mt-2 text-sm text-gray-500">
A clear summary of your saved simulated activity.
</p>
</div>

{loggedIn && loaded && !errorMessage && (
<Link
href="/analytics"
className="rounded-xl border border-[#d4b36b]/20 bg-[#d4b36b]/[0.05] px-4 py-2.5 text-xs font-semibold text-[#e2c17c] transition hover:border-[#d4b36b]/50 hover:bg-[#d4b36b]/10"
>
View Analytics →
</Link>
)}
</div>

{!loaded ? (
<div className="rounded-2xl border border-white/[0.07] bg-[#14161a] p-8 text-sm text-gray-400">
Loading performance data...
</div>
) : !loggedIn ? (
<div className="relative overflow-hidden rounded-2xl border border-[#d4b36b]/20 bg-gradient-to-br from-[#211e17] via-[#15171b] to-[#101114] p-7 md:p-9">
<div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#d4b36b]/[0.06] blur-3xl" />
<div className="relative">
<span className="text-2xl text-[#d4b36b]">◈</span>
<h3 className="mt-4 text-xl font-bold text-white">
Welcome to RAFIONIQ
</h3>
<p className="mt-2 max-w-lg text-sm leading-6 text-gray-400">
Login to explore your saved simulated performance statistics and personal activity.
</p>
<Link
href="/login"
className="mt-6 inline-flex rounded-xl bg-gradient-to-r from-[#e3c47e] to-[#bd9651] px-5 py-3 text-sm font-bold text-[#17130a] transition hover:brightness-110"
>
Login to RAFIONIQ →
</Link>
</div>
</div>
) : errorMessage ? (
<div className="rounded-2xl border border-red-900/40 bg-[#171113] p-6 text-sm text-red-400">
{errorMessage}
</div>
) : (
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
{stats.map((stat, index) => (
<div
key={stat.title}
className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#1b1e23] via-[#15171b] to-[#101114] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b36b]/40 hover:shadow-xl hover:shadow-[#d4b36b]/[0.05]"
>
<div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#d4b36b]/[0.035] blur-2xl transition group-hover:bg-[#d4b36b]/10" />

<div className="relative flex items-center justify-between">
<p className="text-sm font-medium text-gray-400">
{stat.title}
</p>
<span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d4b36b]/20 bg-[#d4b36b]/[0.08] text-lg text-[#e2c17c]">
{stat.icon}
</span>
</div>

<div className="relative mt-6">
<h3 className={`break-words text-3xl font-bold tracking-tight tabular-nums ${stat.color}`}>
{stat.value}
</h3>
<p className="mt-3 text-xs text-gray-500">
{stat.note}
</p>
</div>

<div className="relative mt-5 h-1 overflow-hidden rounded-full bg-white/[0.05]">
<div
className="h-full rounded-full bg-gradient-to-r from-[#92713a] to-[#e2c17c] transition-all duration-700"
style={{ width: `${[75, 60, 45, 70][index]}%` }}
/>
</div>
</div>
))}
</div>
)}

<p className="mt-4 text-xs leading-6 text-gray-600">
All statistics are calculated from simulated records stored in your RAFIONIQ account. Educational simulation only.
</p>
</section>

{/* RECENT TRADES */}
<section>
<div className="mb-6 flex flex-wrap items-end justify-between gap-4">
<div>
<p className="text-[10px] font-bold tracking-[0.28em] text-[#d4b36b]">
RECENT ACTIVITY
</p>
<h2 className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
Recent Simulated Trades
</h2>
<p className="mt-2 text-sm text-gray-500">
Your latest recorded activity in one place.
</p>
</div>

<Link
href="/journal"
className="inline-flex items-center gap-2 rounded-xl border border-[#d4b36b]/20 bg-[#d4b36b]/[0.05] px-4 py-2.5 text-xs font-semibold text-[#e2c17c] transition hover:border-[#d4b36b]/50 hover:bg-[#d4b36b]/10"
>
View Full Journal <span>→</span>
</Link>
</div>

<div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#191c21] to-[#101114] shadow-xl shadow-black/20">
{!loaded ? (
<p className="p-7 text-sm text-gray-400">Loading trades...</p>
) : !loggedIn ? (
<div className="p-9 text-center">
<p className="text-sm text-gray-400">
Login to view your recent simulated activity.
</p>
<Link
href="/login"
className="mt-4 inline-block text-sm font-semibold text-[#d4b36b] hover:text-[#f0d99f]"
>
Login to RAFIONIQ →
</Link>
</div>
) : errorMessage ? (
<p className="p-7 text-sm text-red-400">{errorMessage}</p>
) : trades.length === 0 ? (
<div className="p-10 text-center">
<div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d4b36b]/20 bg-[#d4b36b]/[0.07] text-2xl text-[#d4b36b]">
▤
</div>
<p className="mt-5 font-semibold text-gray-200">
No simulated trades yet
</p>
<p className="mt-2 text-sm text-gray-500">
Your recorded activity will appear here.
</p>
<Link
href="/journal"
className="mt-5 inline-flex text-sm font-semibold text-[#d4b36b] hover:text-[#f0d99f]"
>
Open Trading Journal →
</Link>
</div>
) : (
<>
<div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-4">
<div>
<p className="text-sm font-semibold text-white">
Activity History
</p>
<p className="mt-1 text-xs text-gray-500">
Showing your latest {Math.min(trades.length, 5)} records
</p>
</div>
<span className="rounded-lg border border-[#d4b36b]/20 bg-[#d4b36b]/[0.06] px-3 py-1.5 text-xs text-[#d4b36b]">
{totalTrades} Total Records
</span>
</div>

<div className="overflow-x-auto">
<table className="w-full min-w-[650px] text-left text-sm">
<thead className="bg-white/[0.025]">
<tr>
<th className="px-5 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-500">Market</th>
<th className="px-5 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-500">Symbol</th>
<th className="px-5 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-500">Direction</th>
<th className="px-5 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-500">Result</th>
<th className="px-5 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-500">Date</th>
</tr>
</thead>

<tbody>
{trades.slice(0, 5).map((trade) => (
<tr
key={trade.id}
className="border-t border-white/[0.05] transition-colors hover:bg-[#d4b36b]/[0.035]"
>
<td className="whitespace-nowrap px-5 py-4 font-medium text-[#d4b36b]">
{trade.market}
</td>

<td className="whitespace-nowrap px-5 py-4 font-semibold text-white">
{trade.symbol}
</td>

<td className="px-5 py-4">
<span
className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
trade.direction.toLowerCase() === "buy"
? "border-emerald-400/20 bg-emerald-400/10 text-emerald-400"
: "border-red-400/20 bg-red-400/10 text-red-400"
}`}
>
{trade.direction}
</span>
</td>

<td
className={`whitespace-nowrap px-5 py-4 font-bold tabular-nums ${
Number(trade.result) >= 0
? "text-emerald-400"
: "text-red-400"
}`}
>
<span
className={`inline-flex rounded-lg border px-3 py-1.5 text-xs ${
Number(trade.result) >= 0
? "border-emerald-400/20 bg-emerald-400/[0.07]"
: "border-red-400/20 bg-red-400/[0.07]"
}`}
>
{Number(trade.result) > 0 ? "+" : ""}
{money(Number(trade.result))}
</span>
</td>

<td className="whitespace-nowrap px-5 py-4 text-gray-500">
{trade.trade_date}
</td>
</tr>
))}
</tbody>
</table>
</div>
</>
)}
</div>
</section>

{/* PLATFORM TOOLS */}
<section>
<div className="mb-6 flex flex-wrap items-end justify-between gap-4">
<div>
<p className="text-[10px] font-bold tracking-[0.28em] text-[#d4b36b]">
PLATFORM TOOLS
</p>
<h2 className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
Your Workspace
</h2>
<p className="mt-2 text-sm text-gray-500">
Tools designed to support your educational market research.
</p>
</div>

<span className="rounded-full border border-white/[0.07] bg-white/[0.025] px-4 py-2 text-xs text-gray-400">
04 Available Tools
</span>
</div>

<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
{tools.map((tool, index) => (
<Link
key={tool.name}
href={tool.href}
className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#1b1e23] to-[#101114] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b36b]/40 hover:shadow-xl hover:shadow-[#d4b36b]/[0.05]"
>
<div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#d4b36b]/[0.035] blur-2xl transition group-hover:bg-[#d4b36b]/10" />

<div className="relative flex items-center justify-between">
<span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d4b36b]/20 bg-[#d4b36b]/[0.08] text-2xl text-[#e2c17c]">
{tool.icon}
</span>
<span className="text-xs font-medium tracking-widest text-gray-600">
0{index + 1}
</span>
</div>

<div className="relative mt-6 flex-1">
<h3 className="text-lg font-bold text-white transition group-hover:text-[#e2c17c]">
{tool.name}
</h3>

<p className="mt-3 text-sm leading-6 text-gray-500">
{tool.description}
</p>
</div>

<div className="relative mt-7 flex items-center justify-between border-t border-white/[0.07] pt-5">
<span className="text-xs font-semibold text-[#d4b36b]">
Open Tool
</span>
<span className="text-[#d4b36b] transition-transform duration-300 group-hover:translate-x-1">
→
</span>
</div>
</Link>
))}
<Link
href="/assistant"
className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#1b1e23] to-[#101114] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b36b]/40 hover:shadow-xl hover:shadow-[#d4b36b]/[0.05]"
>
<div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#d4b36b]/[0.035] blur-2xl transition group-hover:bg-[#d4b36b]/10" />

<div className="relative flex items-center justify-between">
<span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d4b36b]/20 bg-[#d4b36b]/[0.08] text-2xl text-[#e2c17c]">
✦
</span>
<span className="text-xs font-medium tracking-widest text-gray-600">
04
</span>
</div>

<div className="relative mt-6 flex-1">
<h3 className="text-lg font-bold text-white transition group-hover:text-[#e2c17c]">
RAFIONIQ AI Assistant
</h3>

<p className="mt-3 text-sm leading-6 text-gray-500">
Your educational AI companion for market knowledge, financial concepts and platform guidance.
</p>
</div>

<div className="relative mt-7 flex items-center justify-between border-t border-white/[0.07] pt-5">
<span className="text-xs font-semibold text-[#d4b36b]">
Open Assistant
</span>
<span className="text-[#d4b36b] transition-transform duration-300 group-hover:translate-x-1">
→
</span>
</div>
</Link>
</div>
</section>

{/* FOOTER */}
<footer className="border-t border-[#292a2b] pt-8 pb-5 text-center">
<p className="text-lg font-black tracking-[0.2em] text-[#d4b36b]">
RAFIONIQ
</p>

<p className="mt-2 text-xs text-gray-500">
Think Intelligent. Trade Confidently.
</p>

<p className="mt-3 text-[10px] text-gray-700">
© 2026 RAFIONIQ. All rights reserved.
</p>
</footer>

</main>
);
}
