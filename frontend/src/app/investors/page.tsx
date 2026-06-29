"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '../../services/api';
import { useStore } from '../../store/useStore';
import { Search, ChevronRight, TrendingUp, Sparkles, Network, ArrowRight, Bookmark, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InvestorsPage() {
  const [investors, setInvestors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const { toggleBookmark, isBookmarked } = useStore();

  useEffect(() => {
    async function fetchInvestors() {
      try {
        setLoading(true);
        const res = await api.getInvestors(searchQuery);
        setInvestors(res.investors || []);
      } catch (err) {
        console.error('[Investors] Failed to load investors:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchInvestors();
  }, [searchQuery]);

  // Match the Trending Investors in 4-investors.png
  const trendingInvestors = [
    {
      name: 'a16z',
      gradient: 'from-orange-500 to-red-500',
      description: 'AI Infrastructure, AI Agents, Developer Tools',
      slug: 'i2b975aa-43d5-45d2-9694-df7643f8e578'
    },
    {
      name: 'Sequoia Capital',
      gradient: 'from-emerald-600 to-teal-500',
      description: 'AI Infra, Enterprise AI, Global Scale',
      slug: 'i1b975aa-43d5-45d2-9694-df7643f8e578'
    },
    {
      name: 'Lightspeed',
      gradient: 'from-blue-600 to-indigo-500',
      description: 'Early Stage, AI/ML, Enterprise',
      slug: 'i3b975aa-43d5-45d2-9694-df7643f8e578'
    },
    {
      name: 'Khosla Ventures',
      gradient: 'from-slate-700 to-slate-900',
      description: 'Deep Tech, AI, Frontier',
      slug: 'i4b975aa-43d5-45d2-9694-df7643f8e578'
    },
    {
      name: 'Accel',
      gradient: 'from-purple-600 to-pink-500',
      description: 'Early Stage, Consumer AI, Enterprise',
      slug: 'i5b975aa-43d5-45d2-9694-df7643f8e578'
    },
    {
      name: 'General Catalyst',
      gradient: 'from-cyan-600 to-blue-500',
      description: 'Seed to Growth, AI First, Platform',
      slug: 'i6b975aa-43d5-45d2-9694-df7643f8e578'
    }
  ];

  const collections = [
    { title: 'Investors Backing AI Agents', count: '120 Investors', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80' },
    { title: 'Investors Backing Indian AI Startups', count: '96 Investors', image: 'https://images.unsplash.com/photo-1598977123418-45f04b615e0e?auto=format&fit=crop&w=400&q=80' },
    { title: 'Top Seed Investors', count: '214 Investors', image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f311?auto=format&fit=crop&w=400&q=80' },
    { title: 'Operator Angels', count: '178 Investors', image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=400&q=80' },
    { title: 'OpenAI Alumni Investors', count: '86 Investors', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80' },
    { title: 'Enterprise AI Investors', count: '64 Investors', image: 'https://images.unsplash.com/photo-1598977123418-45f04b615e0e?auto=format&fit=crop&w=400&q=80' },
    { title: 'Developer Tool Specialists', count: '92 Investors', image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f311?auto=format&fit=crop&w=400&q=80' },
    { title: 'Healthcare AI Investors', count: '58 Investors', image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=400&q=80' }
  ];

  const investorTypes = [
    { type: 'Seed Investors', count: '1,248 Investors' },
    { type: 'Series A Investors', count: '896 Investors' },
    { type: 'Angel Investors', count: '2,734 Investors' },
    { type: 'Corporate Venture Funds', count: '612 Investors' },
    { type: 'Late Stage Investors', count: '432 Investors' },
    { type: 'Family Offices', count: '218 Investors' }
  ];

  const activePortfolios = [
    {
      name: 'a16z',
      count: '120 portfolio companies',
      companies: ['OpenAI', 'Cursor', 'Perplexity', 'Harvey', 'Anysphere'],
      id: 'i2b975aa-43d5-45d2-9694-df7643f8e578'
    },
    {
      name: 'Sequoia Capital',
      count: '98 portfolio companies',
      companies: ['Anthropic', 'Glean', 'Decagon', 'Mercor', 'Pika'],
      id: 'i1b975aa-43d5-45d2-9694-df7643f8e578'
    },
    {
      name: 'Lightspeed',
      count: '86 portfolio companies',
      companies: ['Mistral AI', 'Cohere', 'Gamma', 'Rippling', 'Browserbase'],
      id: 'i3b975aa-43d5-45d2-9694-df7643f8e578'
    },
    {
      name: 'Accel',
      count: '72 portfolio companies',
      companies: ['Krutrim', 'Meesho', 'Shiprocket', 'Kloud', 'Razorpay'],
      id: 'i5b975aa-43d5-45d2-9694-df7643f8e578'
    }
  ];

  const themes = [
    'AI Agents', 'AI Coding', 'AI Infrastructure', 'Developer Tools',
    'Robotics', 'Healthcare AI', 'Defense AI', 'Video AI'
  ];

  const research = [
    { title: 'Who Leads Most Seed Rounds?', date: '2026', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=300&q=80' },
    { title: 'The Rise of Operator Angels', date: '2026', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=300&q=80' },
    { title: 'State of AI Venture Capital', date: '2026', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=300&q=80' },
    { title: 'AI Capital Flows Report', date: '2026', image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=300&q=80' }
  ];

  return (
    <div className="relative min-h-screen pb-20 bg-background text-foreground">
      
      {/* Background visual */}
      <div className="absolute top-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(255,79,94,0.08),_transparent_60%)] blur-3xl" />

      {/* Hero & Search Header */}
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 text-center space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl max-w-3xl mx-auto leading-tight">
          Discover Investors Building the <span className="text-primary">AI Economy</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
          Find VCs, angels, operators, corporate funds, and emerging managers backing the next generation of AI companies.
        </p>

        {/* Search */}
        <div className="max-w-xl mx-auto relative flex items-center bg-card border border-border shadow-sm rounded-full p-1.5 focus-within:ring-1 focus-within:ring-primary focus-within:border-primary">
          <Search className="ml-3 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search investors, funds, firms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-0 py-2.5 pl-3 pr-10 text-sm focus:outline-none text-foreground"
          />
        </div>
      </div>

      {/* 01 Trending Investors Slider */}
      <div className="mx-auto max-w-7xl px-4 mt-20 sm:px-6 lg:px-8 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <span className="text-primary font-extrabold">01</span> Trending Investors
          </h2>
          <span className="text-xs text-primary font-bold hover:underline cursor-pointer">View all &rarr;</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {trendingInvestors.map((inv, idx) => (
            <Link
              key={idx}
              href={`/investors/${inv.slug}`}
              className={`rounded-2xl border border-border bg-gradient-to-br bg-card p-5 hover:border-primary/20 hover-glow transition-all flex flex-col justify-between h-44`}
            >
              <div>
                <h3 className="font-extrabold text-foreground text-xl tracking-tight">{inv.name}</h3>
                <p className="text-xs text-muted-foreground mt-3 line-clamp-3 leading-relaxed">
                  {inv.description}
                </p>
              </div>
              <span className="text-xs font-bold text-primary inline-flex items-center gap-1 group">
                View portfolio <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* 02 Investor Collections */}
      <div className="mx-auto max-w-7xl px-4 mt-20 sm:px-6 lg:px-8 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <span className="text-primary font-extrabold">02</span> Investor Collections
          </h2>
          <span className="text-xs text-primary font-bold hover:underline cursor-pointer">View all &rarr;</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {collections.map((coll, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 h-36 flex flex-col justify-between group hover:border-primary/20 transition-all shadow-sm"
            >
              <div className="absolute inset-0 -z-10 bg-cover bg-center opacity-10 transition-transform duration-300 group-hover:scale-105" style={{ backgroundImage: `url(${coll.image})` }} />
              <div>
                <h3 className="font-extrabold text-foreground text-base tracking-tight leading-snug">{coll.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{coll.count}</p>
              </div>
              <span className="h-8 w-8 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary/20 transition-colors shadow-sm self-start">
                &rarr;
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 03 Browse by Investor Type */}
      <div className="mx-auto max-w-7xl px-4 mt-20 sm:px-6 lg:px-8 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <span className="text-primary font-extrabold">03</span> Browse by Investor Type
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {investorTypes.map((type, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-xl p-4 hover:border-primary/10 transition-all shadow-sm text-center md:text-left"
            >
              <h3 className="font-extrabold text-foreground text-sm tracking-tight">{type.type}</h3>
              <p className="text-xs text-muted-foreground mt-1">{type.count}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 04 Most Active Investors */}
      <div className="mx-auto max-w-7xl px-4 mt-20 sm:px-6 lg:px-8 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <span className="text-primary font-extrabold">04</span> Most Active Investors
          </h2>
          <span className="text-xs text-primary font-bold hover:underline cursor-pointer">View all &rarr;</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activePortfolios.map((port, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between h-72 hover:border-primary/20 transition-all"
            >
              <div>
                <h3 className="font-extrabold text-foreground text-lg">{port.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{port.count}</p>
                <div className="mt-4 space-y-2">
                  {port.companies.map((comp, cidx) => (
                    <div key={cidx} className="flex justify-between text-xs text-muted-foreground border-b border-border/30 pb-1.5">
                      <span>{comp}</span>
                      <span className="font-semibold text-foreground">Backed</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link href={`/investors/${port.id}`} className="text-xs font-bold text-primary hover:underline mt-4">
                View portfolio &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* 05 Capital Themes */}
      <div className="mx-auto max-w-7xl px-4 mt-20 sm:px-6 lg:px-8 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <span className="text-primary font-extrabold">05</span> Capital Themes
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {themes.map((theme, idx) => (
            <span
              key={idx}
              className="rounded-full border border-border bg-card px-4 py-1.5 text-xs sm:text-sm font-semibold hover:border-primary/30 hover:text-primary transition-all cursor-pointer shadow-sm"
            >
              {theme}
            </span>
          ))}
        </div>
      </div>

      {/* 06 Emerging Investors & Research */}
      <div className="mx-auto max-w-7xl px-4 mt-20 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Emerging Investors */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              <span className="text-primary font-extrabold">06</span> Emerging Investors
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {['Theory Ventures', 'Conviction Partners', 'Radical Ventures', 'NFDG'].map((item, idx) => (
              <div key={idx} className="flex gap-4 items-center bg-card border border-border rounded-xl p-5 shadow-sm hover:border-primary/10 transition-all">
                <div className="h-10 w-10 rounded-lg bg-primary/5 text-primary flex items-center justify-center font-extrabold">
                  {item[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground">{item}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">Pre-seed & Seed Focus</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Column: Research */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              <span className="text-primary font-extrabold">07</span> Investor Research
            </h2>
          </div>
          <div className="space-y-3">
            {research.map((item, idx) => (
              <div key={idx} className="flex gap-3 items-center border border-border/50 bg-card rounded-xl p-3 shadow-sm hover:border-primary/20 transition-all">
                <img src={item.image} className="h-12 w-12 rounded-lg object-cover" />
                <div>
                  <h4 className="font-bold text-xs text-foreground leading-snug">{item.title}</h4>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{item.date} Report</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 08 Explore the Capital Graph Banner */}
      <div className="mx-auto max-w-7xl px-4 mt-20 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden border border-primary/20 bg-primary/5 p-8 sm:p-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-8 shadow-sm">
          <div className="absolute top-0 right-0 -z-10 h-full w-[300px] bg-[radial-gradient(circle_at_right,_rgba(255,79,94,0.06),_transparent_70%)]" />
          <div className="space-y-3 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">Visualize How Capital Moves in the AI Economy</h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Explore structural relationships between top venture capital funds, founders, funding stages, and product outcomes using our dynamic interactive graph.
            </p>
          </div>
          <button className="rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-white shadow-md hover:bg-primary/95 transition-all hover:scale-105 active:scale-95 whitespace-nowrap">
            Explore Capital Graph
          </button>
        </div>
      </div>

    </div>
  );
}
