"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";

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

export default function AnalyticsPage() {
const [trades, setTrades] = useState<Trade[]>([]);
const [dateFilter, setDateFilter] = useState("all");
const [loaded, setLoaded] = useState(false);
const [loggedIn, setLoggedIn] = useState(false);
const [errorMessage, setErrorMessage] = useState("");

useEffect(() => {
let mounted = true;

async function loadAnalytics() {
setLoaded(false);
setErrorMessage("");

const { data: authData, error: authError } =
await supabase.auth.getUser();

if (!mounted) return;

if (authError || !authData.user) {
setLoggedIn(false);
setTrades([]);
setLoaded(true);
return;
}

setLoggedIn(true);

const { data, error } = await supabase
.from("trades")
.select(
"id, market, symbol, direction, entry, exit, result, trade_date, created_at"
)
.eq("user_id", authData.user.id)
.order("created_at", { ascending: false });

if (!mounted) return;

if (error) {
setErrorMessage(
"Unable to load your analytics. Please try again."
);
setTrades([]);
} else {
setTrades((data || []) as Trade[]);
}

setLoaded(true);
}

loadAnalytics();

return () => {
mounted = false;
};
}, []);
const filteredTrades = trades.filter((trade) => {
if (dateFilter === "all") return true;

const days = dateFilter === "30" ? 30 : 90;

const cutoff = new Date();
cutoff.setDate(cutoff.getDate() - days);

return trade.trade_date >= cutoff.toISOString().slice(0, 10);
});
const totalTrades = filteredTrades.length;

const wins = filteredTrades.filter(
(trade) => Number(trade.result) > 0
).length;

const losses = filteredTrades.filter(
(trade) => Number(trade.result) < 0
).length;

const breakeven = totalTrades - wins - losses;

const winRate = totalTrades
? (wins / totalTrades) * 100
: 0;

const netResult = filteredTrades.reduce(
(sum, trade) => sum + (Number(trade.result) || 0),
0
);

const bestTrade = totalTrades
? Math.max(...trades.map((trade) => Number(trade.result) || 0))
: 0;

const worstTrade = totalTrades
? Math.min(...trades.map((trade) => Number(trade.result) || 0))
: 0;

const averageResult = totalTrades
? netResult / totalTrades
: 0;

const marketCounts = ["Forex", "Gold", "Crypto", "Stocks"].map(
(market) => ({
market,
count: trades.filter(
(trade) => trade.market === market
).length,
})
);

const maxCount = Math.max(
1,
...marketCounts.map((item) => item.count)
);

const recentTrades = [...filteredTrades].slice(0, 8);
const chronologicalTrades = [...filteredTrades].sort(
(a, b) =>
new Date(a.trade_date).getTime() -
new Date(b.trade_date).getTime()
);

let runningTotal = 0;

const performanceData = chronologicalTrades.map((trade) => {
runningTotal += Number(trade.result) || 0;

return {
date: trade.trade_date,
result: runningTotal,
};
});

const chartValues = performanceData.map((trade) => trade.result);

const chartMin = Math.min(0, ...chartValues);
const chartMax = Math.max(0, ...chartValues);
const chartRange = chartMax - chartMin || 1;

const chartWidth = 700;
const chartHeight = 240;
const chartLeft = 45;
const chartTop = 20;

const chartPoints = chartValues
.map((value, index) => {
const x =
chartLeft +
(index / Math.max(chartValues.length - 1, 1)) * chartWidth;

const y =
chartTop +
((chartMax - value) / chartRange) * chartHeight;

return `${x},${y}`;
})
.join(" ");

const money = (value: number) =>
`${value < 0 ? "-" : ""}$${Math.abs(value).toFixed(2)}`;

const stats = [
{
label: "Total Trades",
value: totalTrades.toString(),
note: "All recorded simulations",
color: "text-white",
},
{
label: "Winning Trades",
value: wins.toString(),
note: "Positive results",
color: "text-emerald-400",
},
{
label: "Win Rate",
value: `${winRate.toFixed(1)}%`,
note: "Winning records percentage",
color: "text-[#e2c17c]",
},
{
label: "Net Result",
value: money(netResult),
note: "Simulated total result",
color: netResult >= 0 ? "text-emerald-400" : "text-red-400",
},
{
label: "Losing Trades",
value: losses.toString(),
note: "Negative results",
color: "text-red-400",
},
{
label: "Break-even",
value: breakeven.toString(),
note: "Zero-result records",
color: "text-gray-300",
},
{
label: "Average Result",
value: money(averageResult),
note: "Average per record",
color: averageResult >= 0 ? "text-emerald-400" : "text-red-400",
},
{
label: "Best Trade",
value: money(bestTrade),
note: "Highest recorded result",
color: "text-emerald-400",
},
];

return (
<main className="min-h-screen bg-[#08090b] text-white">
<div className="mx-auto max-w-[1500px] space-y-8 px-4 py-7 md:px-8 md:py-10">

{/* HEADER */}
<header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#c5a45c]/20 bg-[#111317] px-5 py-4 shadow-lg shadow-black/20">
<Link href="/" className="text-2xl font-black tracking-[0.2em]">
RAFI<span className="text-[#d4b36b]">ONIQ</span>
</Link>

<Link
href="/journal"
className="rounded-xl border border-[#c5a45c]/30 px-5 py-3 text-sm text-[#d4b36b] transition hover:bg-[#c5a45c] hover:text-black"
>
Open Trading Journal →
</Link>
</header>

{/* PAGE INTRO */}
<section className="relative overflow-hidden rounded-[28px] border border-[#c5a45c]/25 bg-gradient-to-br from-[#211c12] via-[#15171b] to-[#0e1014] p-7 shadow-2xl shadow-black/30 md:p-10">
<div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#d4b36b]/10" />

<div className="relative z-10">
<p className="text-[10px] font-bold tracking-[0.25em] text-[#d4b36b]">
RAFIONIQ INTELLIGENCE
</p>

<h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
Performance <span className="text-[#d4b36b]">Analytics.</span>
</h1>

<p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
Understand your simulated performance through
detailed statistics, market distribution and
historical records.
</p>

<div className="mt-6 inline-flex rounded-full border border-[#d4b36b]/20 bg-[#d4b36b]/5 px-4 py-2 text-xs text-[#e2c17c]">
EDUCATIONAL ANALYTICS ENVIRONMENT
</div>
</div>
</section>

{/* LOADING */}
{!loaded ? (
<div className="rounded-2xl border border-[#c5a45c]/20 bg-[#111317] p-8 text-sm text-gray-400">
Loading your analytics...
</div>
) : !loggedIn ? (
<section className="rounded-2xl border border-[#c5a45c]/20 bg-[#111317] p-8 text-center">
<h2 className="text-xl font-semibold">
Login Required
</h2>

<p className="mt-3 text-sm text-gray-400">
Please log in to view your simulated trading analytics.
</p>

<Link
href="/login"
className="mt-5 inline-block rounded-xl bg-[#d4b36b] px-6 py-3 font-semibold text-black transition hover:bg-[#e8cc8b]"
>
Login to RAFIONIQ →
</Link>
</section>
) : errorMessage ? (
<section className="rounded-2xl border border-red-900/50 bg-[#171114] p-6">
<p className="text-sm text-red-400">{errorMessage}</p>
</section>
) : (
<>
{/* MAIN STATISTICS */}
<section>
<div className="mb-5">
<p className="text-[10px] font-bold tracking-[0.25em] text-[#c5a45c]">
PERFORMANCE OVERVIEW
</p>
<h2 className="mt-2 text-2xl font-bold">
Key Statistics
</h2>
</div>

<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
{stats.map((item) => (
<div
key={item.label}
className="group rounded-2xl border border-[#c5a45c]/20 bg-gradient-to-br from-[#20232b] via-[#151820] to-[#101114] p-6 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b36b]/70 hover:shadow-xl hover:shadow-[#c5a45c]/10"
>
<p className="text-sm text-gray-400">
{item.label}
</p>

<h3 className={`mt-4 break-words text-3xl font-bold ${item.color}`}>
{item.value}
</h3>

<p className="mt-3 text-xs text-gray-500">
{item.note}
</p>
</div>
))}
</div>
</section>

{/* BEST AND WORST */}
<section className="grid grid-cols-1 gap-4 md:grid-cols-2">
<div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-[#102019] to-[#111317] p-6">
<p className="text-sm text-gray-400">
Best Recorded Trade
</p>
<h2 className="mt-3 text-3xl font-bold text-emerald-400">
{money(bestTrade)}
</h2>
</div>

<div className="rounded-2xl border border-red-500/20 bg-gradient-to-br from-[#241316] to-[#111317] p-6">
<p className="text-sm text-gray-400">
Worst Recorded Trade
</p>
<h2 className="mt-3 text-3xl font-bold text-red-400">
{money(worstTrade)}
</h2>
</div>
</section>

{/* DISTRIBUTION */}
<section className="grid grid-cols-1 gap-6 lg:grid-cols-2">

{/* MARKET DISTRIBUTION */}
<div className="rounded-2xl border border-[#c5a45c]/20 bg-gradient-to-br from-[#191a1c] to-[#101216] p-6 shadow-xl shadow-black/20">
<p className="text-[10px] font-bold tracking-[0.25em] text-[#c5a45c]">
MARKET OVERVIEW
</p>

<h2 className="mt-2 text-xl font-bold">
Market Distribution
</h2>

<p className="mt-2 text-xs text-gray-500">
Number of simulated records by market.
</p>

<div className="mt-8 space-y-7">
{marketCounts.map((item) => (
<div key={item.market}>
<div className="mb-2 flex justify-between text-sm">
<span className="font-medium text-gray-200">
{item.market}
</span>
<span className="text-[#d4b36b]">
{item.count} trades
</span>
</div>

<div className="h-3 overflow-hidden rounded-full bg-[#292a2b]">
<div
className="h-full rounded-full bg-gradient-to-r from-[#92713a] to-[#e2c17c] transition-all duration-500"
style={{
width: `${(item.count / maxCount) * 100}%`,
}}
/>
</div>
</div>
))}
</div>
</div>

{/* TRADE OUTCOMES */}
<div className="rounded-2xl border border-[#c5a45c]/20 bg-gradient-to-br from-[#191a1c] to-[#101216] p-6 shadow-xl shadow-black/20">
<p className="text-[10px] font-bold tracking-[0.25em] text-[#c5a45c]">
RESULTS BREAKDOWN
</p>

<h2 className="mt-2 text-xl font-bold">
Trade Outcomes
</h2>

<p className="mt-2 text-xs text-gray-500">
Distribution of positive, negative and zero results.
</p>

<div className="mt-8 space-y-6">
<div className="flex items-center justify-between">
<span className="text-sm text-gray-400">Winning</span>
<span className="font-semibold text-emerald-400">{wins}</span>
</div>

<div className="flex items-center justify-between">
<span className="text-sm text-gray-400">Losing</span>
<span className="font-semibold text-red-400">{losses}</span>
</div>

<div className="flex items-center justify-between">
<span className="text-sm text-gray-400">Break-even</span>
<span className="font-semibold text-gray-300">{breakeven}</span>
</div>

<div className="flex h-4 overflow-hidden rounded-full bg-[#292a2b]">
{totalTrades > 0 && (
<>
<div
className="bg-emerald-500 transition-all duration-500"
style={{ width: `${(wins / totalTrades) * 100}%` }}
/>

<div
className="bg-red-500 transition-all duration-500"
style={{ width: `${(losses / totalTrades) * 100}%` }}
/>

<div
className="bg-gray-500 transition-all duration-500"
style={{ width: `${(breakeven / totalTrades) * 100}%` }}
/>
</>
)}
</div>

<div className="flex flex-wrap gap-4 text-xs text-gray-500">
<span>● Winning</span>
<span>● Losing</span>
<span>● Break-even</span>
</div>
</div>
</div>
</section>
<section className="rounded-2xl border border-[#292a2b] bg-gradient-to-br from-[#17191d] to-[#101114] p-6">
<div className="mb-6">
<h2 className="text-xl font-semibold text-white">
Cumulative Performance
</h2>
<p className="mt-2 text-sm text-gray-400">
Educational overview of your simulated trade results over time.
</p>
<div className="mt-5 flex flex-wrap gap-3">
{[
{ label: "All Time", value: "all" },
{ label: "Last 30 Days", value: "30" },
{ label: "Last 90 Days", value: "90" },
].map((filter) => (
<button
key={filter.value}
onClick={() => setDateFilter(filter.value)}
className={`rounded-xl border px-4 py-2 text-sm transition ${
dateFilter === filter.value
? "border-[#d4af65] bg-[#d4af65] text-black"
: "border-[#292a2b] bg-[#111317] text-gray-400 hover:border-[#d4af65]/50 hover:text-white"
}`}
>
{filter.label}
</button>
))}
</div>
</div>

{performanceData.length === 0 ? (
<p className="py-12 text-center text-gray-500">
No simulated trade data available yet.
</p>
) : (
<div className="w-full overflow-x-auto">
<svg
viewBox="0 0 800 320"
className="w-full min-w-[500px]"
role="img"
aria-label="Cumulative simulated performance chart"
>
{[0, 1, 2, 3, 4].map((step) => {
const y = 25 + step * 60;

return (
<line
key={step}
x1="55"
y1={y}
x2="780"
y2={y}
stroke="#292a2b"
strokeWidth="1"
/>
);
})}

<polyline
points={chartPoints}
fill="none"
stroke="#d4af65"
strokeWidth="3"
strokeLinecap="round"
strokeLinejoin="round"
/>

{chartPoints.split(" ").map((point, index) => {
const [x, y] = point.split(",");

return (
<circle
key={index}
cx={x}
cy={y}
r="4"
fill="#d4af65"
/>
);
})}
</svg>
</div>
)}
</section>
{/* RECENT TRADES */}
<section className="overflow-hidden rounded-2xl border border-[#c5a45c]/25 bg-gradient-to-br from-[#191a1c] via-[#121418] to-[#0e0f11] shadow-xl shadow-black/30">
<div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#c5a45c]/10 p-6">
<div>
<p className="text-[10px] font-bold tracking-[0.25em] text-[#c5a45c]">
ACTIVITY
</p>

<h2 className="mt-2 text-xl font-bold">
Recent Trades
</h2>
</div>

<Link
href="/journal"
className="text-xs text-[#d4b36b] transition hover:text-[#e8cc8b]"
>
View Full Journal →
</Link>
</div>

{recentTrades.length === 0 ? (
<div className="px-6 py-16 text-center">
<p className="text-3xl text-[#d4b36b]">▤</p>
<p className="mt-4 font-semibold text-gray-200">
No simulated trades recorded yet
</p>
<p className="mt-2 text-sm text-gray-500">
Add records in your Trading Journal to see analytics here.
</p>
</div>
) : (
<div className="overflow-x-auto">
<table className="w-full min-w-[650px] text-left text-sm">
<thead className="bg-[#c5a45c]/[0.06] text-xs uppercase tracking-wider text-[#d4b36b]">
<tr>
<th className="px-5 py-4">Market</th>
<th className="px-5 py-4">Symbol</th>
<th className="px-5 py-4">Direction</th>
<th className="px-5 py-4">Result</th>
<th className="px-5 py-4">Date</th>
</tr>
</thead>

<tbody>
{recentTrades.map((trade) => (
<tr
key={trade.id}
className="border-t border-[#c5a45c]/10 transition hover:bg-[#c5a45c]/[0.05]"
>
<td className="px-5 py-4 text-[#d4b36b]">
{trade.market}
</td>

<td className="whitespace-nowrap px-5 py-4 font-semibold text-white">
{trade.symbol}
</td>

<td className="px-5 py-4">
<span className={`rounded-lg px-3 py-1 text-xs font-semibold ${
trade.direction.toLowerCase() === "buy"
? "bg-emerald-500/10 text-emerald-400"
: "bg-red-500/10 text-red-400"
}`}>
{trade.direction}
</span>
</td>

<td className={`whitespace-nowrap px-5 py-4 font-bold tabular-nums ${
Number(trade.result) >= 0
? "text-emerald-400"
: "text-red-400"
}`}>
{Number(trade.result) > 0 ? "+" : ""}
{money(Number(trade.result) || 0)}
</td>

<td className="whitespace-nowrap px-5 py-4 text-gray-500">
{trade.trade_date}
</td>
</tr>
))}
</tbody>
</table>
</div>
)}
</section>

<p className="text-xs leading-6 text-gray-500">
Educational simulation only. Analytics are calculated from
simulated records saved in your RAFIONIQ account and do not
represent live market performance.
</p>
</>
)}

{/* FOOTER */}
<footer className="border-t border-[#c5a45c]/10 pt-7 pb-4 text-center">
<p className="text-lg font-black tracking-[0.2em] text-[#d4b36b]">
RAFIONIQ
</p>
<p className="mt-2 text-xs text-gray-500">
Think Intelligent. Trade Confidently.
</p>
<p className="mt-3 text-[10px] text-gray-700">
© 2026 RAFIONIQ. All rights reserved.
</p>
<p className="mt-2 text-[10px] text-gray-600">
Educational simulation only.
</p>
</footer>
</div>
</main>
);
}