export default function AboutPage() {
const markets = [
{
name: "Forex",
description: "Educational foreign exchange market tools and analytical concepts.",
icon: "⇄",
number: "01",
},
{
name: "Gold",
description: "Gold market education and mathematical calculation tools.",
icon: "◇",
number: "02",
},
{
name: "Cryptocurrency",
description: "Digital asset market education and simulated performance tracking.",
icon: "₿",
number: "03",
},
{
name: "Stocks",
description: "Stock market learning and educational analytical resources.",
icon: "▥",
number: "04",
},
];

const principles = [
{
number: "01",
title: "Intelligence",
description: "Encouraging analytical thinking and a deeper understanding of market concepts.",
},
{
number: "02",
title: "Technology",
description: "Bringing educational tools and organized information into one digital platform.",
},
{
number: "03",
title: "Transparency",
description: "Supporting responsible learning through clear information and simulated results.",
},
];

return (
<main className="mx-auto max-w-7xl space-y-20 p-5 pb-12 md:p-10">

{/* HERO */}
<section className="relative overflow-hidden rounded-3xl border border-[#c5a45c]/20 bg-gradient-to-br from-[#211e17] via-[#141519] to-[#0b0c0f] px-6 py-20 text-center md:px-14 md:py-28">
<div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#c5a45c]/10 blur-3xl" />
<div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#c5a45c]/5 blur-3xl" />

<div className="relative">
<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d4b36b]/40 bg-[#c5a45c]/10 text-3xl font-bold text-[#d4b36b] shadow-lg shadow-black/30">
R
</div>

<p className="mt-8 text-xs font-semibold tracking-[0.4em] text-[#c5a45c]">
ABOUT OUR PLATFORM
</p>

<h1 className="mt-5 text-4xl font-bold tracking-tight text-white md:text-6xl">
About <span className="text-[#d4b36b]">RAFIONIQ</span>
</h1>

<p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-400 md:text-base">
An independent educational platform bringing market
learning, analytical tools, simulated trading journals,
and performance insights together in one intelligent
digital environment.
</p>

<div className="mx-auto mt-9 h-px w-24 bg-gradient-to-r from-transparent via-[#d4b36b] to-transparent" />

<p className="mt-7 text-xs font-semibold tracking-[0.3em] text-[#d4b36b] md:text-sm">
THINK INTELLIGENT. TRADE CONFIDENTLY.
</p>

<p className="mt-5 text-[11px] tracking-widest text-gray-600">
INDEPENDENT EDUCATIONAL PLATFORM
</p>
</div>
</section>

{/* STORY AND MISSION */}
<section className="grid grid-cols-1 gap-6 md:grid-cols-2">

<div className="group rounded-2xl border border-[#c5a45c]/15 bg-gradient-to-br from-[#191a1c] to-[#101114] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#c5a45c]/40 md:p-9">
<div className="flex items-center justify-between">
<p className="text-xs font-semibold tracking-[0.3em] text-[#c5a45c]">
OUR STORY
</p>
<span className="text-3xl text-[#d4b36b]">✦</span>
</div>

<h2 className="mt-6 text-2xl font-bold text-white">
The Beginning of RAFIONIQ
</h2>

<p className="mt-5 text-sm leading-8 text-gray-400">
RAFIONIQ was founded with the idea of creating
a modern digital environment where users can
explore financial markets, understand analytical
concepts, and evaluate simulated trading performance.
</p>

<p className="mt-4 text-sm leading-8 text-gray-400">
The platform combines educational resources and
practical tools with a focus on clarity,
accessibility, and continuous development.
</p>
</div>

<div className="group rounded-2xl border border-[#c5a45c]/15 bg-gradient-to-br from-[#191a1c] to-[#101114] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#c5a45c]/40 md:p-9">
<div className="flex items-center justify-between">
<p className="text-xs font-semibold tracking-[0.3em] text-[#c5a45c]">
OUR MISSION
</p>
<span className="text-3xl text-[#d4b36b]">◎</span>
</div>

<h2 className="mt-6 text-2xl font-bold text-white">
Knowledge Through Technology
</h2>

<p className="mt-5 text-sm leading-8 text-gray-400">
Our mission is to make educational market tools
more accessible through technology, organized
information, and practical learning experiences.
</p>

<p className="mt-4 text-sm leading-8 text-gray-400">
We aim to encourage informed learning,
independent analytical thinking, and responsible
use of financial information.
</p>
</div>

</section>

{/* FOUNDER */}
<section className="relative overflow-hidden rounded-3xl border border-[#c5a45c]/30 bg-gradient-to-br from-[#211e17] via-[#15171b] to-[#101114] p-8 shadow-xl shadow-black/20 md:p-14">

<div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#c5a45c]/10 blur-3xl" />

<div className="relative">
<div className="flex flex-col gap-8 md:flex-row md:items-start">

<div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[#d4b36b]/40 bg-[#c5a45c]/10 text-4xl font-bold text-[#d4b36b]">
AR
</div>

<div className="flex-1">
<p className="text-xs font-semibold tracking-[0.35em] text-[#c5a45c]">
FOUNDER & CREATOR
</p>

<h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
Abdul Rafi Qazizada
</h2>

<p className="mt-3 font-medium text-[#d4b36b]">
Founder of RAFIONIQ
</p>

<div className="mt-7 h-1 w-16 rounded-full bg-[#c5a45c]" />

<p className="mt-7 max-w-4xl text-sm leading-8 text-gray-300">
Abdul Rafi Qazizada is the founder and creator
of RAFIONIQ. He established the platform with
a vision of bringing technology, business
thinking, and educational market tools together
in one digital environment.
</p>

<p className="mt-4 max-w-4xl text-sm leading-8 text-gray-400">
His vision is to develop RAFIONIQ into a modern
international educational platform that makes
market learning, analytical tools, and simulated
performance tracking accessible to users around
the world.
</p>
</div>

</div>

<div className="mt-10 border-t border-[#c5a45c]/20 pt-7">
<p className="text-[10px] font-semibold tracking-[0.3em] text-gray-500">
FOUNDER'S PRINCIPLE
</p>
<p className="mt-3 text-xl font-semibold text-[#d4b36b] md:text-2xl">
Think Intelligent. Trade Confidently.
</p>
</div>
</div>
</section>

{/* CORE PRINCIPLES */}
<section>
<div className="mb-8">
<p className="text-xs font-semibold tracking-[0.3em] text-[#c5a45c]">
OUR FOUNDATION
</p>
<h2 className="mt-3 text-3xl font-bold text-white">
Principles That Guide Us
</h2>
<p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
The values behind our approach to educational
technology and platform development.
</p>
</div>

<div className="grid grid-cols-1 gap-5 md:grid-cols-3">
{principles.map((item) => (
<div
key={item.number}
className="rounded-2xl border border-[#c5a45c]/15 bg-gradient-to-br from-[#191a1c] to-[#101114] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#c5a45c]/40"
>
<p className="text-sm font-semibold tracking-widest text-[#d4b36b]">
{item.number}
</p>
<h3 className="mt-6 text-xl font-bold text-white">
{item.title}
</h3>
<p className="mt-3 text-sm leading-7 text-gray-400">
{item.description}
</p>
</div>
))}
</div>
</section>

{/* MARKETS */}
<section>
<div className="mb-8">
<p className="text-xs font-semibold tracking-[0.3em] text-[#c5a45c]">
WHAT WE ARE BUILDING
</p>
<h2 className="mt-3 text-3xl font-bold text-white">
One Platform. Multiple Markets.
</h2>
<p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
A unified educational environment covering
different financial market categories.
</p>
</div>

<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
{markets.map((item) => (
<div
key={item.name}
className="group rounded-2xl border border-[#c5a45c]/15 bg-gradient-to-br from-[#191a1c] to-[#101114] p-6 transition duration-300 hover:-translate-y-2 hover:border-[#c5a45c]/50 hover:shadow-xl hover:shadow-[#c5a45c]/5"
>
<div className="flex items-center justify-between">
<span className="text-3xl text-[#d4b36b]">
{item.icon}
</span>
<span className="text-xs tracking-widest text-gray-600">
{item.number}
</span>
</div>

<h3 className="mt-7 text-lg font-bold text-white">
{item.name}
</h3>

<p className="mt-3 text-sm leading-7 text-gray-400">
{item.description}
</p>
</div>
))}
</div>
</section>

{/* FUTURE VISION */}
<section className="rounded-3xl border border-[#c5a45c]/20 bg-gradient-to-r from-[#1c1a15] via-[#141519] to-[#111216] px-7 py-12 text-center md:px-14 md:py-16">
<p className="text-xs font-semibold tracking-[0.35em] text-[#c5a45c]">
LOOKING AHEAD
</p>

<h2 className="mt-5 text-3xl font-bold text-white md:text-4xl">
Our Vision for the Future
</h2>

<p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-400">
RAFIONIQ is a growing project committed to
continuous improvement, educational innovation,
and building useful digital experiences for a
global audience.
</p>

<div className="mx-auto mt-8 h-px w-20 bg-[#c5a45c]/60" />

<p className="mt-7 text-sm font-semibold tracking-[0.2em] text-[#d4b36b]">
RAFIONIQ © 2026
</p>
</section>

{/* DISCLAIMER */}
<footer className="border-t border-[#25282e] pt-8 text-center">
<p className="mx-auto max-w-3xl text-xs leading-7 text-gray-500">
RAFIONIQ currently provides educational and simulated
tools only. It does not execute live trades, connect
to brokerage accounts, or provide personalized
investment advice. All simulated results are for
educational purposes.
</p>
<p className="mt-5 text-[10px] tracking-[0.25em] text-gray-700">
RAFIONIQ — EDUCATION • TECHNOLOGY • ANALYSIS
</p>
</footer>

</main>
);
}
