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
};

export default function Journal() {
const [trades, setTrades] = useState<Trade[]>([]);
const [market, setMarket] = useState("Forex");
const [symbol, setSymbol] = useState("EUR/USD");
const [direction, setDirection] = useState("Buy");
const [entry, setEntry] = useState("");
const [exit, setExit] = useState("");
const [result, setResult] = useState("");
const [loaded, setLoaded] = useState(false);
const [saving, setSaving] = useState(false);
const [message, setMessage] = useState("");
const [loggedIn, setLoggedIn] = useState(false);
const [searchTerm, setSearchTerm] = useState("");
const [marketFilter, setMarketFilter] = useState("All");
const [sortBy, setSortBy] = useState("newest");
async function loadTrades() {
setLoaded(false);

const { data: userData, error: userError } =
await supabase.auth.getUser();

if (userError || !userData.user) {
setTrades([]);
setLoggedIn(false);
setLoaded(true);
setMessage("Please log in to access your journal.");
return;
}

setLoggedIn(true);

const { data, error } = await supabase
.from("trades")
.select("*")
.eq("user_id", userData.user.id)
.order("created_at", { ascending: false });

if (error) {
setMessage("Unable to load trades: " + error.message);
setTrades([]);
} else {
setTrades((data || []) as Trade[]);
setMessage("");
}

setLoaded(true);
}

useEffect(() => {
loadTrades();
}, []);

const wins = trades.filter(
(trade) => Number(trade.result) > 0
).length;

const losses = trades.filter(
(trade) => Number(trade.result) < 0
).length;

const total = trades.reduce(
(sum, trade) => sum + Number(trade.result || 0),
0
);

const winRate = trades.length
? (wins / trades.length) * 100
: 0;

const money = (value: number) =>
`${value < 0 ? "-" : ""}$${Math.abs(value).toFixed(2)}`;

async function addTrade() {
setMessage("");

const e = Number(entry);
const x = Number(exit);
const r = Number(result);

if (
!symbol.trim() ||
entry.trim() === "" ||
exit.trim() === "" ||
result.trim() === "" ||
!Number.isFinite(e) ||
!Number.isFinite(x) ||
!Number.isFinite(r) ||
e <= 0 ||
x <= 0
) {
setMessage("Please enter valid trade information.");
return;
}

setSaving(true);

const { data: userData, error: userError } =
await supabase.auth.getUser();

if (userError || !userData.user) {
setMessage("Please log in before saving a trade.");
setSaving(false);
return;
}

const { error } = await supabase.from("trades").insert({
user_id: userData.user.id,
market,
symbol: symbol.trim().toUpperCase(),
direction,
entry: e,
exit: x,
result: r,
trade_date: new Date().toISOString().slice(0, 10),
});

if (error) {
setMessage("Could not save trade: " + error.message);
} else {
setEntry("");
setExit("");
setResult("");
setMessage("Simulated trade saved successfully.");
await loadTrades();
}

setSaving(false);
}

async function removeTrade(id: string) {
setMessage("");

const { data: userData, error: userError } =
await supabase.auth.getUser();

if (userError || !userData.user) {
setMessage("Please log in first.");
return;
}

const { error } = await supabase
.from("trades")
.delete()
.eq("id", id)
.eq("user_id", userData.user.id);

if (error) {
setMessage("Could not delete trade: " + error.message);
return;
}

setTrades((old) =>
old.filter((trade) => trade.id !== id)
);

setMessage("Trade deleted successfully.");
}
const filteredTrades = trades
.filter((trade) => {
const matchesMarket =
marketFilter === "All" || trade.market === marketFilter;

const matchesSearch = trade.symbol
.toLowerCase()
.includes(searchTerm.trim().toLowerCase());

return matchesMarket && matchesSearch;
})
.sort((a, b) => {
if (sortBy === "oldest") {
return new Date(a.trade_date).getTime() - new Date(b.trade_date).getTime();
}

if (sortBy === "highest") {
return Number(b.result) - Number(a.result);
}

if (sortBy === "lowest") {
return Number(a.result) - Number(b.result);
}

return new Date(b.trade_date).getTime() - new Date(a.trade_date).getTime();
});
const stats = [
{
label: "Total Trades",
value: trades.length.toString(),
note: "Recorded simulations",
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
note: "Based on saved records",
color: "text-[#e2c17c]",
},
{
label: "Net Result",
value: money(total),
note: "Simulated account result",
color: total >= 0 ? "text-emerald-400" : "text-red-400",
},
];

const inputClass =
"mt-2 w-full rounded-xl border border-[#c5a45c]/20 bg-[#090b0e] px-4 py-3.5 text-sm text-white outline-none transition focus:border-[#d4b36b]/70 focus:ring-1 focus:ring-[#d4b36b]/20";

return (
<main className="min-h-screen bg-[#08090b] text-white">
<div className="mx-auto max-w-[1500px] space-y-8 px-4 py-7 md:px-8 md:py-10">

{/* HEADER */}
<header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#c5a45c]/20 bg-[#111317] px-5 py-4 shadow-lg shadow-black/20">
<Link href="/" className="text-2xl font-black tracking-[0.2em]">
RAFI<span className="text-[#d4b36b]">ONIQ</span>
</Link>

<Link
href="/"
className="text-sm text-gray-400 transition hover:text-[#e2c17c]"
>
← Back to Dashboard
</Link>
</header>

{/* PAGE INTRO */}
<section className="relative overflow-hidden rounded-[28px] border border-[#c5a45c]/25 bg-gradient-to-br from-[#211c12] via-[#15171b] to-[#0e1014] p-7 shadow-2xl shadow-black/30 md:p-10">
<div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#d4b36b]/10" />

<div className="relative z-10">
<p className="text-[10px] font-bold tracking-[0.25em] text-[#d4b36b]">
PERFORMANCE TRACKING
</p>

<h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
Trading <span className="text-[#d4b36b]">Journal.</span>
</h1>

<p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
Record simulated activity, review historical records,
and understand your performance through educational statistics.
</p>

<div className="mt-6 inline-flex rounded-full border border-[#d4b36b]/20 bg-[#d4b36b]/5 px-4 py-2 text-xs text-[#e2c17c]">
EDUCATIONAL SIMULATION ENVIRONMENT
</div>
</div>
</section>

{/* MESSAGE */}
{message && (
<div className="rounded-xl border border-[#c5a45c]/20 bg-[#17140e] p-4 text-sm text-[#e2c17c]">
{message}
</div>
)}

{!loaded ? (
<div className="rounded-2xl border border-[#c5a45c]/20 bg-[#111317] p-8 text-sm text-gray-400">
Loading your journal...
</div>
) : !loggedIn ? (
<div className="rounded-2xl border border-[#c5a45c]/20 bg-[#111317] p-8">
<h2 className="text-xl font-bold">Welcome to RAFIONIQ</h2>
<p className="mt-2 text-sm text-gray-400">
Please log in to access your simulated trading journal.
</p>
<Link
href="/login"
className="mt-5 inline-block rounded-xl bg-[#d4b36b] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#e8cc8b]"
>
Login to RAFIONIQ →
</Link>
</div>
) : (
<>
{/* STATISTICS */}
<section>
<div className="mb-5">
<p className="text-[10px] font-bold tracking-[0.25em] text-[#c5a45c]">
YOUR STATISTICS
</p>
<h2 className="mt-2 text-2xl font-bold">
Performance Overview
</h2>
</div>

<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
{stats.map((stat) => (
<div
key={stat.label}
className="group rounded-2xl border border-[#c5a45c]/20 bg-gradient-to-br from-[#20232b] via-[#151820] to-[#101114] p-6 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b36b]/70 hover:shadow-xl hover:shadow-[#c5a45c]/10"
>
<p className="text-sm text-gray-400">{stat.label}</p>
<h3 className={`mt-4 break-words text-3xl font-bold ${stat.color}`}>
{stat.value}
</h3>
<p className="mt-3 text-xs text-gray-500">{stat.note}</p>
</div>
))}
</div>
</section>

{/* JOURNAL WORKSPACE */}
<section className="grid grid-cols-1 gap-6 lg:grid-cols-5">

{/* ADD TRADE FORM */}
<div className="rounded-2xl border border-[#c5a45c]/20 bg-gradient-to-br from-[#191a1c] to-[#101216] p-6 shadow-xl shadow-black/20 lg:col-span-2">
<p className="text-[10px] font-bold tracking-[0.25em] text-[#c5a45c]">
SIMULATION ENTRY
</p>

<h2 className="mt-2 text-xl font-bold">
Add New Trade
</h2>

<p className="mt-2 text-xs text-gray-500">
Enter an educational simulated record.
</p>

<div className="mt-7 space-y-5">
<label className="block text-sm text-gray-400">
Market
<select
value={market}
onChange={(e) => setMarket(e.target.value)}
className={inputClass}
>
<option>Forex</option>
<option>Gold</option>
<option>Crypto</option>
<option>Stocks</option>
</select>
</label>

<label className="block text-sm text-gray-400">
Symbol
<input
value={symbol}
onChange={(e) => setSymbol(e.target.value)}
placeholder="EUR/USD"
className={inputClass}
/>
</label>

<label className="block text-sm text-gray-400">
Direction
<select
value={direction}
onChange={(e) => setDirection(e.target.value)}
className={inputClass}
>
<option>Buy</option>
<option>Sell</option>
</select>
</label>

<div className="grid grid-cols-2 gap-3">
<label className="text-sm text-gray-400">
Entry Price
<input
type="number"
step="any"
value={entry}
onChange={(e) => setEntry(e.target.value)}
className={inputClass}
/>
</label>

<label className="text-sm text-gray-400">
Exit Price
<input
type="number"
step="any"
value={exit}
onChange={(e) => setExit(e.target.value)}
className={inputClass}
/>
</label>
</div>

<label className="block text-sm text-gray-400">
Simulated Profit / Loss (USD)
<input
type="number"
step="any"
value={result}
onChange={(e) => setResult(e.target.value)}
placeholder="Example: 25 or -15"
className={inputClass}
/>
</label>

<button
onClick={addTrade}
disabled={saving}
className="w-full rounded-xl bg-gradient-to-r from-[#e3c47e] to-[#bd9651] py-4 text-sm font-bold text-[#17130a] shadow-lg shadow-[#c5a45c]/10 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
>
{saving ? "Saving..." : "+ Save Simulated Trade"}
</button>
</div>
</div>

{/* TRADE HISTORY */}
<div className="overflow-hidden rounded-2xl border border-[#c5a45c]/25 bg-gradient-to-br from-[#191a1c] via-[#121418] to-[#0e0f11] shadow-xl shadow-black/30 lg:col-span-3">
<div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#c5a45c]/10 p-6">
<div>
<p className="text-[10px] font-bold tracking-[0.25em] text-[#c5a45c]">
RECORDS
</p>
<h2 className="mt-2 text-xl font-bold">
Trade History
</h2>
</div>

<span className="rounded-full border border-[#c5a45c]/20 bg-[#c5a45c]/5 px-3 py-2 text-xs text-[#d4b36b]">
{trades.length} Records
</span>
</div>
<div className="grid grid-cols-1 gap-3 border-b border-[#c5a45c]/10 p-5 md:grid-cols-3">
<input
value={searchTerm}
onChange={(e) => setSearchTerm(e.target.value)}
placeholder="Search by symbol..."
className="w-full rounded-xl border border-[#c5a45c]/20 bg-[#090b0e] px-4 py-3 text-sm text-white outline-none focus:border-[#d4b36b]/70"
/>

<select
value={marketFilter}
onChange={(e) => setMarketFilter(e.target.value)}
className="w-full rounded-xl border border-[#c5a45c]/20 bg-[#090b0e] px-4 py-3 text-sm text-white outline-none focus:border-[#d4b36b]/70"
>
<option value="All">All Markets</option>
<option value="Forex">Forex</option>
<option value="Gold">Gold</option>
<option value="Crypto">Crypto</option>
<option value="Stocks">Stocks</option>
</select>

<select
value={sortBy}
onChange={(e) => setSortBy(e.target.value)}
className="w-full rounded-xl border border-[#c5a45c]/20 bg-[#090b0e] px-4 py-3 text-sm text-white outline-none focus:border-[#d4b36b]/70"
>
<option value="newest">Newest First</option>
<option value="oldest">Oldest First</option>
<option value="highest">Highest Result</option>
<option value="lowest">Lowest Result</option>
</select>
</div>

{trades.length === 0 ? (
<div className="px-6 py-20 text-center">
<p className="text-4xl text-[#d4b36b]">▤</p>
<p className="mt-5 font-semibold text-gray-200">
No simulated trades yet
</p>
<p className="mt-2 text-sm text-gray-500">
Your saved records will appear here.
</p>
</div>
) : filteredTrades.length === 0 ? (
<div className="px-6 py-16 text-center">
<p className="font-semibold text-gray-200">
No matching records
</p>
<p className="mt-2 text-sm text-gray-500">
Try changing your search or filters.
</p>
</div>
) : (
<div className="overflow-x-auto">
<table className="w-full min-w-[650px] text-left text-sm">
<thead className="bg-[#c5a45c]/[0.06] text-xs uppercase tracking-wider text-[#d4b36b]">
<tr>
<th className="px-5 py-4">Symbol</th>
<th className="px-5 py-4">Market</th>
<th className="px-5 py-4">Direction</th>
<th className="px-5 py-4">Result</th>
<th className="px-5 py-4">Date</th>
<th className="px-5 py-4">Action</th>
</tr>
</thead>

<tbody>
{filteredTrades.map((trade) => (
<tr
key={trade.id}
className="border-t border-[#c5a45c]/10 transition hover:bg-[#c5a45c]/[0.05]"
>
<td className="whitespace-nowrap px-5 py-4 font-semibold text-white">
{trade.symbol}
</td>

<td className="px-5 py-4 text-[#d4b36b]">
{trade.market}
</td>

<td className="px-5 py-4">
<span
className={`rounded-lg px-3 py-1 text-xs font-semibold ${
trade.direction.toLowerCase() === "buy"
? "bg-emerald-500/10 text-emerald-400"
: "bg-red-500/10 text-red-400"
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
{Number(trade.result) > 0 ? "+" : ""}
{money(Number(trade.result))}
</td>

<td className="whitespace-nowrap px-5 py-4 text-gray-500">
{trade.trade_date}
</td>

<td className="px-5 py-4">
<button
onClick={() => removeTrade(trade.id)}
className="rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2 text-xs text-red-400 transition hover:bg-red-500/10"
>
Delete
</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
)}
</div>
</section>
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