"use client";

import { useState } from "react";
import Link from "next/link";

export default function CalculatorPage() {
const [market, setMarket] = useState("Forex");
const [symbol, setSymbol] = useState("EUR/USD");
const [balance, setBalance] = useState("10000");
const [risk, setRisk] = useState("1");
const [entry, setEntry] = useState("1.1000");
const [stop, setStop] = useState("1.0950");
const [multiplier, setMultiplier] = useState("10000");

const balanceValue = Number(balance);
const riskValue = Number(risk);
const entryValue = Number(entry);
const stopValue = Number(stop);
const multiplierValue = Number(multiplier);

const riskAmount = balanceValue * riskValue / 100;
const distance = Math.abs(entryValue - stopValue);

const positionSize =
distance > 0 && multiplierValue > 0
? riskAmount / (distance * multiplierValue)
: 0;

const valid =
balance.trim() !== "" &&
risk.trim() !== "" &&
entry.trim() !== "" &&
stop.trim() !== "" &&
multiplier.trim() !== "" &&
Number.isFinite(balanceValue) &&
Number.isFinite(riskValue) &&
Number.isFinite(entryValue) &&
Number.isFinite(stopValue) &&
Number.isFinite(multiplierValue) &&
balanceValue > 0 &&
riskValue > 0 &&
riskValue <= 100 &&
entryValue > 0 &&
stopValue > 0 &&
entryValue !== stopValue &&
multiplierValue > 0 &&
symbol.trim().length > 0;

const money = (value: number) =>
"$" + value.toLocaleString("en-US", {
minimumFractionDigits: 2,
maximumFractionDigits: 2,
});

const reset = () => {
setBalance("10000");
setRisk("1");
setEntry("1.1000");
setStop("1.0950");
setMultiplier("10000");
setSymbol("EUR/USD");
setMarket("Forex");
};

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

{/* INTRO */}
<section className="relative overflow-hidden rounded-[28px] border border-[#c5a45c]/25 bg-gradient-to-br from-[#211c12] via-[#15171b] to-[#0e1014] p-7 shadow-2xl shadow-black/30 md:p-10">
<div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#d4b36b]/10" />

<div className="relative z-10">
<p className="text-[10px] font-bold tracking-[0.25em] text-[#d4b36b]">
RAFIONIQ INTELLIGENCE
</p>

<h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
Multi-Market <span className="text-[#d4b36b]">Calculator.</span>
</h1>

<p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
Explore educational financial calculations with
configurable inputs and instant mathematical results.
</p>

<div className="mt-6 inline-flex rounded-full border border-[#d4b36b]/20 bg-[#d4b36b]/5 px-4 py-2 text-xs text-[#e2c17c]">
EDUCATIONAL CALCULATION ENVIRONMENT
</div>
</div>
</section>

{/* CALCULATOR WORKSPACE */}
<section className="grid grid-cols-1 gap-6 lg:grid-cols-5">

{/* INPUT SETTINGS */}
<div className="rounded-2xl border border-[#c5a45c]/20 bg-gradient-to-br from-[#191a1c] to-[#101216] p-6 shadow-xl shadow-black/20 lg:col-span-3">
<p className="text-[10px] font-bold tracking-[0.25em] text-[#c5a45c]">
INPUT CONFIGURATION
</p>

<h2 className="mt-2 text-xl font-bold">
Calculation Settings
</h2>

<p className="mt-2 text-xs text-gray-500">
Adjust the values below to explore the calculation.
</p>

<div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">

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
placeholder="Enter symbol"
className={inputClass}
/>
</label>

<label className="block text-sm text-gray-400">
Account Balance (USD)
<input
type="number"
min="0"
value={balance}
onChange={(e) => setBalance(e.target.value)}
className={inputClass}
/>
</label>

<label className="block text-sm text-gray-400">
Risk Percentage (%)
<input
type="number"
min="0"
max="100"
step="0.1"
value={risk}
onChange={(e) => setRisk(e.target.value)}
className={inputClass}
/>
</label>

<label className="block text-sm text-gray-400">
Entry Price
<input
type="number"
step="any"
value={entry}
onChange={(e) => setEntry(e.target.value)}
className={inputClass}
/>
</label>

<label className="block text-sm text-gray-400">
Stop Loss Price
<input
type="number"
step="any"
value={stop}
onChange={(e) => setStop(e.target.value)}
className={inputClass}
/>
</label>
</div>

<div className="mt-5">
<label className="block text-sm text-gray-400">
P&L Value per 1.00 Price Move (USD per unit)
<input
type="number"
min="0"
step="any"
value={multiplier}
onChange={(e) => setMultiplier(e.target.value)}
className={inputClass}
/>
</label>

<p className="mt-2 text-xs leading-5 text-gray-500">
Generic educational multiplier. Actual instrument
specifications may differ.
</p>
</div>

{!valid && (
<div className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm leading-6 text-amber-300">
Please enter valid values. All fields must contain
positive numbers, risk must not exceed 100%, and
entry and stop prices must be different.
</div>
)}

<div className="mt-7 flex flex-wrap gap-3">
<button
onClick={reset}
className="rounded-xl border border-[#c5a45c]/40 px-6 py-3 text-sm font-semibold text-[#d4b36b] transition hover:bg-[#c5a45c] hover:text-black"
>
↻ Reset Calculator
</button>
</div>
</div>

{/* RESULTS */}
<div className="space-y-4 lg:col-span-2">
<div>
<p className="text-[10px] font-bold tracking-[0.25em] text-[#c5a45c]">
CALCULATION OUTPUT
</p>

<h2 className="mt-2 text-xl font-bold">
Results Overview
</h2>
</div>

<div className="rounded-2xl border border-[#c5a45c]/25 bg-gradient-to-br from-[#211e17] via-[#15171b] to-[#101114] p-6 shadow-lg shadow-black/20 transition hover:border-[#d4b36b]/60">
<p className="text-sm text-gray-400">
Potential Risk Amount
</p>

<h3 className="mt-4 text-3xl font-bold text-[#e2c17c]">
{valid ? money(riskAmount) : "—"}
</h3>

<p className="mt-3 text-xs text-gray-500">
Mathematical output from the entered values.
</p>
</div>

<div className="rounded-2xl border border-[#c5a45c]/20 bg-gradient-to-br from-[#20232b] via-[#151820] to-[#101114] p-6">
<p className="text-sm text-gray-400">
Price Distance
</p>

<h3 className="mt-4 text-3xl font-bold text-white">
{valid ? distance.toFixed(5) : "—"}
</h3>
</div>

<div className="rounded-2xl border border-[#c5a45c]/20 bg-gradient-to-br from-[#20232b] via-[#151820] to-[#101114] p-6">
<p className="text-sm text-gray-400">
Estimated Position Size
</p>

<h3 className="mt-4 text-3xl font-bold text-[#d4b36b]">
{valid ? positionSize.toFixed(4) : "—"}
</h3>

<p className="mt-3 text-xs text-gray-500">
Illustrative mathematical estimate only.
</p>
</div>

<div className="rounded-2xl border border-[#c5a45c]/20 bg-gradient-to-br from-[#20232b] via-[#151820] to-[#101114] p-6">
<p className="text-sm text-gray-400">
Selected Instrument
</p>

<h3 className="mt-4 break-words text-xl font-bold text-white">
{market} / {symbol.trim() || "Not specified"}
</h3>
</div>
</div>
</section>

{/* EDUCATIONAL NOTE */}
<section className="rounded-2xl border border-[#c5a45c]/15 bg-[#111317] p-6">
<p className="text-sm font-semibold text-[#d4b36b]">
Important Calculation Note
</p>

<p className="mt-3 text-xs leading-6 text-gray-500">
This calculator is an educational mathematical tool.
Its outputs depend entirely on the values entered and
the generic multiplier selected. They are not trading
instructions, recommendations, or guarantees of actual
results. Real instrument specifications can differ.
</p>
</section>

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
Educational use only.
</p>
</footer>
</div>
</main>
);
}