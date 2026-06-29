"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '../../services/api';
import { Search, ChevronRight, TrendingUp, Sparkles, Building, Globe, Zap, ArrowRight, ShieldCheck, HeartPulse, Laptop, Code, Award, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FundingPage() {
  const [fundingData, setFundingData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchFunding() {
      try {
        setLoading(true);
        const res = await api.getFunding();
        setFundingData(res);
      } catch (err) {
        console.error('[Funding] Failed to load funding data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchFunding();
  }, []);

  const stats = [
    { label: 'Funding Tracked', value: '$542B', change: '+18% vs last year' },
    { label: 'Funding Rounds', value: '18,420', change: '+15% vs last year' },
    { label: 'Funded Startups', value: '4,800', change: '+16% vs last year' },
    { label: 'Active Investors', value: '7,320', change: '+12% vs last year' },
    { label: 'Acquisitions', value: '214', change: '+20% vs last year' },
    { label: 'AI Unicorns', value: '38', change: '+19% vs last year' }
  ];

  const biggestRounds = [
    { company: 'OpenAI', amount: '$40B', stage: 'Series F', date: 'Mar 2025', lead: 'Microsoft', logo: 'https://img.logo.dev/openai.com?token=pk_Yn4wX-p0T-uSg0aPsw7dSw' },
    { company: 'Anthropic', amount: '$4B', stage: 'Series E', date: 'Mar 2025', lead: 'Amazon', logo: 'https://img.logo.dev/anthropic.com?token=pk_Yn4wX-p0T-uSg0aPsw7dSw' },
    { company: 'Cursor', amount: '$900M', stage: 'Series C', date: 'Feb 2025', lead: 'Thrive Capital', logo: 'https://img.logo.dev/cursor.com?token=pk_Yn4wX-p0T-uSg0aPsw7dSw' },
    { company: 'Perplexity', amount: '$500M', stage: 'Series D', date: 'Jan 2025', lead: 'NEA', logo: 'https://img.logo.dev/perplexity.ai?token=pk_Yn4wX-p0T-uSg0aPsw7dSw' },
    { company: 'ElevenLabs', amount: '$180M', stage: 'Series C', date: 'Jan 2025', lead: 'Iconiq', logo: 'https://img.logo.dev/elevenlabs.io?token=pk_Yn4wX-p0T-uSg0aPsw7dSw' }
  ];

  const activityFeed = [
    { company: 'Cursor', amount: '$900M', stage: 'Series C', lead: 'Thrive Capital led the round', time: '2h' },
    { company: 'Anthropic', amount: '$4B', stage: 'Series E', lead: 'Amazon led the round', time: '4h' },
    { company: 'Lovable', amount: '$45M', stage: 'Series A', lead: 'Accel led the round', time: '6h' },
    { company: 'Harvey', amount: '$300M', stage: 'Series D', lead: 'Sequoia led the round', time: '8h' },
    { company: 'Synthesia', amount: '$180M', stage: 'Series C', lead: 'NEA led the round', time: '10h' }
  ];

  const capitalFlows = [
    { name: 'AI Infrastructure', amount: '$12.1B', change: '28% vs last year', bg: 'bg-indigo-500/10' },
    { name: 'AI Agents', amount: '$8.4B', change: '32% vs last year', bg: 'bg-emerald-500/10' },
    { name: 'AI Coding', amount: '$4.3B', change: '24% vs last year', bg: 'bg-purple-500/10' },
    { name: 'AI Search', amount: '$3.8B', change: '18% vs last year', bg: 'bg-blue-500/10' },
    { name: 'AI Healthcare', amount: '$2.9B', change: '22% vs last year', bg: 'bg-pink-500/10' },
    { name: 'AI Robotics', amount: '$1.7B', change: '15% vs last year', bg: 'bg-amber-500/10' }
  ];

  const stageOverview = [
    { stage: 'Pre-Seed', rounds: '2,840', amount: '$1.2B', avg: 'Total Raised' },
    { stage: 'Seed', rounds: '5,120', amount: '$6.1B', avg: 'Total Raised' },
    { stage: 'Series A', rounds: '2,340', amount: '$9.8B', avg: 'Total Raised' },
    { stage: 'Series B', rounds: '1,420', amount: '$7.2B', avg: 'Total Raised' },
    { stage: 'Growth', rounds: '620', amount: '$8.3B', avg: 'Total Raised' },
    { stage: 'IPO', rounds: '18 Events', amount: '$24.5B', avg: 'Total Raised' }
  ];

  const movementThisMonth = [
    { category: 'AI Agents', amount: '$2.3B', change: '34%', status: 'up' },
    { category: 'AI Coding', amount: '$1.4B', change: '18%', status: 'up' },
    { category: 'AI Healthcare', amount: '$320M', change: '12%', status: 'down' },
    { category: 'AI Infrastructure', amount: '$5.1B', change: '41%', status: 'up' }
  ];

  const topInvestors = [
    { rank: '1', name: 'Sequoia Capital', deals: '32 deals' },
    { rank: '2', name: 'Accel', deals: '28 deals' },
    { rank: '3', name: 'Lightspeed', deals: '24 deals' },
    { rank: '4', name: 'General Catalyst', deals: '22 deals' },
    { rank: '5', name: 'Andreessen Horowitz', deals: '20 deals' }
  ];

  const newUnicorns = [
    { name: 'Cursor', valuation: '$10B+', date: 'Feb 2025' },
    { name: 'Perplexity', valuation: '$18B+', date: 'Jan 2025' },
    { name: 'ElevenLabs', valuation: '$3B+', date: 'Jan 2025' },
    { name: 'Harvey', valuation: '$5B+', date: 'Dec 2024' },
    { name: 'Synthesia', valuation: '$2B+', date: 'Dec 2024' }
  ];

  const latestAcquisitions = [
    { parent: 'OpenAI', target: 'Global Illumination', date: 'Mar 2025' },
    { parent: 'Perplexity', target: 'Read.cv', date: 'Feb 2025' },
    { parent: 'Anthropic', target: 'Quill', date: 'Jan 2025' },
    { parent: 'NVIDIA', target: 'Run:ai', date: 'Dec 2024' }
  ];

  return (
    <div className="relative min-h-screen pb-20 bg-background text-foreground">
      
      {/* Background gradients */}
      <div className="absolute top-0 right-1/2 -z-10 h-[500px] w-full max-w-7xl translate-x-1/2 bg-[radial-gradient(ellipse_at_top,_rgba(255,79,94,0.08),_transparent_70%)] blur-3xl" />

      {/* Hero Header */}
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="flex justify-center lg:justify-start items-center gap-2 text-sm font-semibold text-primary">
              <span>Home</span>
              <ChevronRight className="h-3.5 w-3.5" />
              <span>Funding</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl max-w-xl leading-tight">
              Follow the capital behind the <span className="text-primary">AI economy</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base max-w-md">
              Track every funding round, acquisition, investor activity, and capital trend shaping the future of artificial intelligence.
            </p>

            {/* Search */}
            <div className="max-w-md relative flex items-center bg-card border border-border shadow-sm rounded-full p-1.5 focus-within:ring-1 focus-within:ring-primary focus-within:border-primary">
              <Search className="ml-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search startups, rounds, investors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-0 py-2 pl-3 pr-10 text-xs focus:outline-none text-foreground"
              />
            </div>
          </div>

          {/* Right Visual Stats (Mock Globe Drawing representation) */}
          <div className="relative h-64 border border-border bg-card rounded-2xl p-6 shadow-sm flex flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(255,79,94,0.05),_transparent_60%)]" />
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Total Funding Tracked</p>
              <h3 className="text-3xl font-extrabold text-foreground">$542B</h3>
              <p className="text-xs text-green-500 font-bold">&uarr; 18% vs last year</p>
            </div>
            
            <div className="flex justify-between items-center border-t border-border/50 pt-4">
              <div>
                <p className="text-[10px] font-semibold text-muted-foreground">Active Investors</p>
                <p className="font-extrabold text-foreground text-lg">7,320</p>
                <p className="text-[10px] text-green-500 font-bold">&uarr; 12% vs last year</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-semibold text-muted-foreground">Funding Rounds</p>
                <p className="font-extrabold text-foreground text-lg">18,420</p>
                <p className="text-[10px] text-green-500 font-bold">&uarr; 16% vs last year</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Stats Middle Strip */}
      <div className="mx-auto max-w-7xl px-4 mt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 bg-card border border-border rounded-2xl p-6 shadow-sm">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-1 text-center md:text-left">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-xl font-extrabold text-foreground">{stat.value}</h3>
              <p className="text-[10px] text-green-500 font-bold">{stat.change}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Biggest Rounds & Activity Feed Grid */}
      <div className="mx-auto max-w-7xl px-4 mt-16 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Biggest Rounds */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-foreground">Biggest Funding Rounds</h2>
            <span className="text-xs text-primary font-bold hover:underline cursor-pointer">View all rounds &rarr;</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {biggestRounds.map((round, idx) => (
              <div
                key={idx}
                className="border border-border/50 bg-card rounded-2xl p-5 shadow-sm hover:border-primary/20 transition-all flex flex-col justify-between h-48"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <img src={round.logo} className="h-8 w-8 rounded-lg border border-border bg-white p-0.5 object-contain" />
                    <div>
                      <h4 className="font-extrabold text-xs text-foreground truncate max-w-[70px]">{round.company}</h4>
                      <span className="text-[10px] text-muted-foreground font-semibold">{round.stage}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-extrabold text-primary mt-2">{round.amount}</h3>
                  <p className="text-[10px] text-muted-foreground">{round.date}</p>
                </div>
                <div className="border-t border-border/30 pt-3 text-[10px] text-muted-foreground">
                  <span>Lead: </span>
                  <span className="font-extrabold text-foreground">{round.lead}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Column: Activity Feed */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-foreground">Funding Activity Feed</h2>
            <span className="text-xs text-primary font-bold hover:underline cursor-pointer">View all &rarr;</span>
          </div>

          <div className="relative border-l border-border pl-6 space-y-5 ml-2">
            {activityFeed.map((item, idx) => (
              <div key={idx} className="relative">
                <span className="absolute -left-[30px] top-1.5 h-3.5 w-3.5 rounded-full bg-primary border-2 border-card" />
                <div className="text-xs">
                  <div className="flex justify-between items-center text-muted-foreground font-semibold">
                    <span className="text-foreground font-extrabold">{item.company} raised {item.amount}</span>
                    <span>{item.time} ago</span>
                  </div>
                  <p className="text-muted-foreground mt-1 text-[11px]">{item.lead}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Capital Flows & stage Overview */}
      <div className="mx-auto max-w-7xl px-4 mt-20 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Where Capital Flowing */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-bold text-foreground">Where Capital is Flowing</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {capitalFlows.map((flow, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:border-primary/10 transition-all flex flex-col justify-between h-36"
              >
                <div>
                  <h3 className="font-extrabold text-foreground text-sm leading-snug">{flow.name}</h3>
                  <h2 className="text-2xl font-extrabold text-foreground mt-2">{flow.amount}</h2>
                </div>
                <p className="text-[10px] text-green-500 font-bold">&uarr; {flow.change}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Column: Capital movement this month */}
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-foreground">Capital Movement (This Month)</h2>
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-3">
            {movementThisMonth.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs py-1 border-b border-border/30 last:border-0 pb-1.5 last:pb-0">
                <span className="font-bold text-foreground">{item.category}</span>
                <div className="text-right">
                  <span className="font-extrabold text-foreground mr-2">{item.amount}</span>
                  <span className={`font-bold ${item.status === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                    {item.status === 'up' ? '▲' : '▼'} {item.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Stage Overview */}
      <div className="mx-auto max-w-7xl px-4 mt-20 sm:px-6 lg:px-8 space-y-6">
        <h2 className="text-lg font-bold text-foreground">Funding by Stage</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {stageOverview.map((item, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:border-primary/15 transition-all text-center sm:text-left space-y-1"
            >
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{item.stage}</p>
              <h3 className="text-xl font-extrabold text-foreground">{item.rounds}</h3>
              <p className="text-xs text-foreground font-extrabold">{item.amount}</p>
              <p className="text-[10px] text-muted-foreground">{item.avg}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Listings Columns: Top active investors, acquisitions, new unicorns */}
      <div className="mx-auto max-w-7xl px-4 mt-20 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Most Active Investors */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-foreground">Most Active Investors</h2>
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm divide-y divide-border/50">
            {topInvestors.map((inv, idx) => (
              <div key={idx} className="flex justify-between items-center py-3 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-muted-foreground w-4">{inv.rank}</span>
                  <span className="font-bold text-foreground">{inv.name}</span>
                </div>
                <span className="font-semibold text-muted-foreground">{inv.deals}</span>
              </div>
            ))}
          </div>
        </div>

        {/* New AI Unicorns */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-foreground">New AI Unicorns</h2>
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm divide-y divide-border/50">
            {newUnicorns.map((uni, idx) => (
              <div key={idx} className="flex justify-between items-center py-3 text-xs">
                <div>
                  <h4 className="font-bold text-foreground">{uni.name}</h4>
                  <span className="text-[10px] text-muted-foreground">{uni.date}</span>
                </div>
                <span className="font-extrabold text-primary">{uni.valuation}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Latest Acquisitions */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-foreground">Latest Acquisitions</h2>
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm divide-y divide-border/50">
            {latestAcquisitions.map((acq, idx) => (
              <div key={idx} className="flex justify-between items-center py-3 text-xs">
                <div>
                  <h4 className="font-bold text-foreground">{acq.parent} acquired {acq.target}</h4>
                  <span className="text-[10px] text-muted-foreground">{acq.date}</span>
                </div>
                <span className="rounded bg-muted px-2 py-0.5 text-[10px] font-bold text-muted-foreground uppercase">Done</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
