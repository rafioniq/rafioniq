"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const suggestions = [
"Explain Forex market basics",
"What are currency pairs?",
"What is Gold (XAU/USD)?",
"What is Bitcoin?",
"What is Ethereum?",
"What is Blockchain?",
"What is risk management?",
"What is diversification?",
"What does win rate mean?",
"What is market capitalization?",
"What is inflation?",
"What is the difference between stocks and crypto?",
];

export default function AssistantPage() {
const [message, setMessage] = useState("");
const [selectedCategory, setSelectedCategory] = useState("All");
const filteredSuggestions = suggestions.filter((suggestion) => {
if (selectedCategory === "All") return true;

const question = suggestion.toLowerCase();

if (selectedCategory === "Forex") {
return question.includes("forex") || question.includes("currency pairs");
}

if (selectedCategory === "Gold") {
return question.includes("gold");
}

if (selectedCategory === "Crypto") {
return (
question.includes("bitcoin") ||
question.includes("ethereum") ||
question.includes("blockchain")
);
}

if (selectedCategory === "Stocks") {
return (
question.includes("stocks") ||
question.includes("market capitalization")
);
}

if (selectedCategory === "Risk") {
return (
question.includes("risk") ||
question.includes("diversification") ||
question.includes("win rate")
);
}

return true;
});
const [chatLoaded, setChatLoaded] = useState(false);
const [messages, setMessages] = useState<
{ role: "user" | "assistant"; content: string }[]
>([]);

useEffect(() => {
const savedMessages = localStorage.getItem("rafioniq-chat");

if (savedMessages) {
try {
setMessages(JSON.parse(savedMessages));
} catch {
localStorage.removeItem("rafioniq-chat");
}
}
setChatLoaded(true);
}, []);

useEffect(() => {

if (!chatLoaded) return;

localStorage.setItem("rafioniq-chat", JSON.stringify(messages));
}, [messages, chatLoaded]);

const [loading, setLoading] = useState(false);

const handleSend = () => {
if (!message.trim() || loading) return;

const userMessage = message.trim();

setMessages((prev) => [
...prev,
{ role: "user", content: userMessage },
]);

setMessage("");
setLoading(true);

setTimeout(() => {
const question = userMessage.toLowerCase();

let answer =
"I'm RAFIONIQ AI, your educational assistant. I can explain Forex, Gold, Crypto, Stocks, Blockchain, Inflation, Risk Management, and financial terminology. Please try asking a specific educational question.";

if (question.includes("forex")) {
answer =
"Forex is the global market where currencies are exchanged. Examples include EUR/USD and GBP/USD. Important concepts include currency pairs, pips, and spreads.";
} else if (question.includes("gold")) {
answer =
"Gold is a precious metal studied in financial markets. Its price can be influenced by supply and demand, economic conditions, and currency movements. XAU/USD represents gold priced in US dollars.";
} else if (question.includes("crypto") || question.includes("bitcoin")) {
answer =
"Cryptocurrency is a digital asset that uses cryptographic technology. Bitcoin and Ethereum are well-known examples. Important topics include blockchain, digital wallets, and volatility.";
} else if (question.includes("stock")) {
answer =
"Stocks represent ownership shares in a company. Important concepts include shares, dividends, earnings, and market capitalization.";
} else if (question.includes("risk")) {
answer =
"Risk management means understanding and controlling uncertainty. Important educational concepts include risk exposure, diversification, and drawdown. No method can eliminate all risk.";
} else if (question.includes("win rate")) {
answer =
"Win rate is the percentage of recorded trades that have a positive result. Formula: (Winning Trades / Total Trades) × 100. For example, 6 wins out of 10 trades equals 60%.";
} else if (question.includes("pip") || question.includes("spread")) {
answer =
"A pip is a standard unit used to describe price movement in many Forex currency pairs. A spread is the difference between the bid price and the ask price.";
} else if (question.includes("bitcoin")) {
answer =
"Bitcoin is a decentralized digital currency introduced in 2009. It operates on a blockchain network without a central bank. Important educational topics include mining, wallets, and decentralization.";
} else if (question.includes("ethereum")) {
answer =
"Ethereum is a blockchain platform that supports smart contracts and decentralized applications. Ether (ETH) is its native cryptocurrency.";
} else if (question.includes("blockchain")) {
answer =
"Blockchain is a digital record system that stores information in connected blocks. Records can be verified across a distributed network. It is the technology behind many cryptocurrencies.";
} else if (question.includes("market capitalization") || question.includes("market cap")) {
answer =
"Market capitalization is the total market value of a company's outstanding shares. Formula: Share Price × Number of Outstanding Shares. It is commonly used to describe company size.";
} else if (question.includes("inflation")) {
answer =
"Inflation is the general increase in prices of goods and services over time. When inflation rises, the purchasing power of money generally decreases.";
} else if (question.includes("diversification")) {
answer =
"Diversification means spreading exposure across different assets or categories instead of depending on just one. It is an important concept in understanding and managing financial risk.";
} else if (question.includes("hello") || question.includes("hi")) {
answer =
"Hello! Welcome to RAFIONIQ AI. I can help you learn about Forex, Gold, Crypto, Stocks, and financial terminology.";
}

setMessages((prev) => [
...prev,
{ role: "assistant", content: answer },
]);

setLoading(false);
}, 700);
};
return (
<main className="mx-auto min-h-screen max-w-[1200px] space-y-8 px-4 py-6 md:px-8 md:py-10">
<div className="flex items-center justify-between gap-4">
<Link
href="/"
className="text-sm text-[#d4b36b] transition hover:text-[#f0d99f]"
>
← Back to Dashboard
</Link>

<span className="rounded-full border border-[#d4b36b]/20 bg-[#d4b36b]/[0.06] px-4 py-2 text-xs text-[#e2c17c]">
RAFIONIQ AI
</span>
</div>

<section className="relative overflow-hidden rounded-[28px] border border-[#d4b36b]/20 bg-gradient-to-br from-[#211e17] via-[#15171b] to-[#0e1014] p-7 shadow-2xl shadow-black/30 md:p-12">
<div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#d4b36b]/[0.06] blur-3xl" />

<div className="relative max-w-3xl">
<span className="inline-flex items-center gap-2 rounded-full border border-[#d4b36b]/25 bg-[#d4b36b]/[0.06] px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[#e2c17c]">
<span className="h-2 w-2 rounded-full bg-[#d4b36b]" />
EDUCATIONAL AI ASSISTANT
</span>

<h1 className="mt-7 text-4xl font-bold tracking-tight text-white md:text-6xl">
Meet RAFIONIQ
<br />
<span className="bg-gradient-to-r from-[#f0d99f] via-[#d4b36b] to-[#a78342] bg-clip-text text-transparent">
AI Assistant.
</span>
</h1>

<p className="mt-6 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
Your educational companion for understanding financial markets,
analytical concepts, market terminology, and simulated performance.
</p>
</div>
</section>

<section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
{[
{
title: "Market Education",
description: "Learn the fundamentals of Forex, Gold, Crypto, and Stocks.",
icon: "◈",
},
{
title: "Financial Concepts",
description: "Understand risk, volatility, indicators, and market terminology.",
icon: "▦",
},
{
title: "Performance Learning",
description: "Understand statistics from your simulated journal records.",
icon: "▥",
},
{
title: "Platform Guidance",
description: "Learn how to use RAFIONIQ tools and features.",
icon: "◇",
},
].map((item) => (
<div
key={item.title}
className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#1b1e23] to-[#101114] p-6 transition hover:border-[#d4b36b]/40"
>
<span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d4b36b]/20 bg-[#d4b36b]/[0.08] text-xl text-[#e2c17c]">
{item.icon}
</span>

<h3 className="mt-5 font-bold text-white">{item.title}</h3>
<p className="mt-2 text-sm leading-6 text-gray-500">
{item.description}
</p>
</div>
))}
</section>

<section className="rounded-2xl border border-white/[0.07] bg-[#14161a] p-6 md:p-8">
<div className="mb-6">
<p className="text-[10px] font-bold tracking-[0.25em] text-[#d4b36b]">
START LEARNING
</p>
<h2 className="mt-2 text-2xl font-bold text-white">
Ask RAFIONIQ AI
</h2>
<p className="mt-2 text-sm text-gray-500">
Choose a suggested topic to get started.
</p>
</div>
<div className="mb-5 flex flex-wrap gap-2">
{["All", "Forex", "Gold", "Crypto", "Stocks", "Risk"].map((category) => (
<button
key={category}
onClick={() => {
const categoryQuestions: Record<string, string> = {
All: suggestions.join("|"),
Forex: "Explain Forex market basics|What are currency pairs?",
Gold: "What is Gold (XAU/USD)?",
Crypto: "What is Bitcoin?|What is Ethereum?|What is Blockchain?",
Stocks: "What is market capitalization?|What is the difference between stocks and crypto?",
Risk: "What is risk management?|What is diversification?|What does win rate mean?",
};

setSelectedCategory(category);
}}
className={`rounded-full border px-4 py-2 text-xs transition ${
selectedCategory === category
? "border-[#d4b36b] bg-[#d4b36b] text-black"
: "border-[#d4b36b]/20 bg-[#111317] text-gray-300 hover:border-[#d4b36b]/60 hover:text-[#e2c17c]"
}`}
>
{category}
<span className="ml-1 opacity-70">
(
{category === "All"
? suggestions.length
: category === "Forex"
? 2
: category === "Gold"
? 1
: category === "Crypto"
? 3
: category === "Stocks"
? 2
: 3}
)
</span>
</button>
))}
</div>
<div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
{filteredSuggestions.map((suggestion) => (
<button
key={suggestion}
onClick={() => setMessage(suggestion)}
className="rounded-xl border border-white/[0.07] bg-[#1b1e23] p-4 text-left text-sm text-gray-300 transition hover:border-[#d4b36b]/40 hover:text-[#e2c17c]"
>
{suggestion} →
</button>
))}
</div>
<div className="mb-4 flex items-center justify-between">
<p className="text-sm font-semibold text-gray-300">
Conversation
</p>

<button
onClick={() => setMessages([])}
disabled={messages.length === 0}
className="rounded-lg border border-red-500/20 px-4 py-2 text-xs text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-40"
>
Clear Chat
</button>
</div>
<div className="space-y-4">
{messages.map((item, index) => (
<div
key={index}
className={`rounded-xl border p-4 ${
item.role === "user"
? "border-[#d4b36b]/20 bg-[#d4b36b]/[0.06]"
: "border-white/[0.08] bg-[#111317]"
}`}
>
<p className="mb-2 text-xs font-bold text-[#d4b36b]">
{item.role === "user" ? "YOU" : "RAFIONIQ AI"}
</p>
<p className="whitespace-pre-wrap text-sm leading-7 text-gray-300">
{item.content}
</p>
</div>
))}

{loading && (
<p className="text-sm text-[#d4b36b]">
RAFIONIQ AI is preparing a response...
</p>
)}
</div>

<textarea
value={message}
onChange={(e) => setMessage(e.target.value)}
onKeyDown={(e) => {
if (e.key === "Enter" && !e.shiftKey) {
e.preventDefault();
handleSend();
}
}}
placeholder="Ask an educational question..."
rows={4}
className="mt-5 w-full resize-none rounded-xl border border-white/[0.09] bg-[#0d0f12] p-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#d4b36b]/50"
/>

<button
onClick={handleSend}
disabled={!message.trim() || loading}
className="mt-4 rounded-xl bg-gradient-to-r from-[#e3c47e] to-[#bd9651] px-6 py-3 text-sm font-bold text-[#17130a] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
>
{loading ? "Please wait..." : "Send Question →"}
</button>

<p className="mt-5 text-xs leading-6 text-gray-600">
Educational use only. RAFIONIQ AI does not provide financial advice,
trading signals, or real-money trading services.
</p>
</section>
</main>
);
}
