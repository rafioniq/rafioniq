import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
variable: "--font-geist-sans",
subsets: ["latin"],
});

const geistMono = Geist_Mono({
variable: "--font-geist-mono",
subsets: ["latin"],
});

export const metadata: Metadata = {
title: "RAFIONIQ | AI Trading Intelligence",
description: "Think Intelligent. Trade Confidently.",
};

const navigation = [
{ name: "Dashboard", href: "/", icon: "⌂", number: "01" },
{ name: "Calculator", href: "/calculator", icon: "◈", number: "02" },
{ name: "Trading Journal", href: "/journal", icon: "▤", number: "03" },
{ name: "Performance Analytics", href: "/analytics", icon: "▥", number: "04" },
{ name: "About RAFIONIQ", href: "/about", icon: "◇", number: "05" },
];

export default function RootLayout({
children,
}: LayoutProps<"/">) {
return (
<html
lang="en"
className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
>
<body className="min-h-screen bg-[#08090b] text-white flex flex-col lg:flex-row">

<aside className="w-full lg:w-[270px] lg:min-h-screen bg-[#0d0f12] border-b lg:border-b-0 lg:border-r border-[#28231b] p-5 lg:p-6 flex flex-col shrink-0">

<div className="mb-10">
<div className="flex items-center gap-3">
<div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#f0d28e] to-[#98713a] flex items-center justify-center shadow-lg shadow-[#c5a45c]/10">
<span className="text-[#17120a] text-2xl font-black">
R
</span>
</div>

<div>
<h1 className="text-[25px] font-black tracking-[0.16em] text-[#e2c17c]">
RAFIONIQ
</h1>
<p className="text-[9px] tracking-[0.23em] text-gray-500 mt-1">
INTELLIGENCE PLATFORM
</p>
</div>
</div>

<div className="h-px bg-gradient-to-r from-[#c5a45c]/50 via-[#c5a45c]/10 to-transparent mt-7" />

<p className="text-[10px] leading-5 tracking-[0.17em] text-gray-500 mt-5">
THINK INTELLIGENT.
<br />
TRADE CONFIDENTLY.
</p>
</div>

<div className="mb-4">
<p className="text-[10px] font-semibold tracking-[0.22em] text-[#a18a5d]">
WORKSPACE
</p>
<p className="text-xs text-gray-600 mt-1">
Main Navigation
</p>
</div>

<nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
{navigation.map((item) => (
<a
key={item.name}
href={item.href}
className="group flex shrink-0 items-center gap-3 rounded-xl border border-transparent px-4 py-3.5 text-sm text-gray-400 transition-all duration-200 hover:border-[#c5a45c]/20 hover:bg-[#191711] hover:text-[#e4c47f]"
>
<span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#191b1e] text-[#c5a45c] text-lg transition group-hover:bg-[#302719]">
{item.icon}
</span>

<span className="whitespace-nowrap font-medium">
{item.name}
</span>

<span className="ml-auto hidden lg:block text-[9px] text-gray-600">
{item.number}
</span>
</a>
))}
</nav>

<div className="hidden lg:block mt-auto">
<div className="rounded-2xl border border-[#c5a45c]/20 bg-gradient-to-br from-[#191711] to-[#101114] p-4">
<div className="flex items-center gap-2">
<span className="h-2 w-2 rounded-full bg-[#c5a45c] shadow-[0_0_10px_#c5a45c]" />
<p className="text-[10px] font-semibold tracking-[0.16em] text-[#d9bb7b]">
PLATFORM STATUS
</p>
</div>

<p className="text-sm text-gray-200 mt-4 font-medium">
RAFIONIQ Intelligence
</p>

<p className="text-xs text-gray-500 mt-2 leading-5">
Educational market analytics and simulated performance environment.
</p>

<div className="h-px bg-[#34302a] my-4" />

<div className="flex justify-between text-[10px] text-gray-500">
<span>VERSION</span>
<span className="text-[#c5a45c]">1.0</span>
</div>
</div>

<p className="text-center text-[10px] text-gray-700 mt-5">
© 2026 RAFIONIQ
</p>
</div>

</aside>

<main className="flex-1 min-w-0 min-h-screen">
{children}
</main>

</body>
</html>
);
}