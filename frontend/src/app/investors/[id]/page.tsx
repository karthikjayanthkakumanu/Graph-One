"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '../../../services/api';
import { useStore } from '../../../store/useStore';
import { Building, ShieldCheck, Globe, Calendar, Users, DollarSign, ArrowLeft, Bookmark, Plus, FileText, ChevronRight, Activity, TrendingUp, PieChart, BarChart2 } from 'lucide-react';
import { Cell, PieChart as RePieChart, Pie } from 'recharts';

export default function InvestorProfilePage() {
  const params = useParams();
  const id = params.id as string;
  const [investor, setInvestor] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { toggleBookmark, isBookmarked } = useStore();

  useEffect(() => {
    async function fetchInvestor() {
      try {
        setLoading(true);
        const res = await api.getInvestorById(id);
        setInvestor(res.investor);
      } catch (err) {
        console.error('[InvestorProfile] Failed to load investor:', err);
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchInvestor();
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 animate-pulse">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 bg-muted rounded-2xl" />
          <div className="space-y-2 w-1/3">
            <div className="h-6 bg-muted rounded" />
            <div className="h-4 bg-muted rounded w-1/2" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 bg-muted rounded-xl" />
          ))}
        </div>
        <div className="h-64 bg-muted rounded-2xl" />
      </div>
    );
  }

  if (!investor) {
    return (
      <div className="text-center py-20 bg-background text-foreground">
        <Building className="mx-auto h-16 w-16 text-muted-foreground" />
        <h2 className="mt-4 text-2xl font-bold">Investor not found</h2>
        <Link href="/investors" className="mt-4 text-primary font-bold inline-flex items-center gap-1 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to investors
        </Link>
      </div>
    );
  }

  // Key People list from screenshot (4- investor profile.png)
  const keyPeople = [
    { name: 'Roelof Botha', role: 'Managing Partner', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80' },
    { name: 'Pat Grady', role: 'Managing Partner', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
    { name: 'Doug Leone', role: 'Managing Partner', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
    { name: 'Alfred Lin', role: 'Partner', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80' }
  ];

  // Portfolio concentration PieChart data from screenshot
  const pieData = [
    { name: 'AI Infrastructure', value: 35, color: '#3b82f6' },
    { name: 'AI Agents', value: 22, color: '#ff4f5e' },
    { name: 'AI Coding', value: 18, color: '#10b981' },
    { name: 'Healthcare AI', value: 15, color: '#8b5cf6' },
    { name: 'Other', value: 10, color: '#f59e0b' }
  ];

  // Investment velocity over years
  const investmentVelocity = [
    { year: 2022, deals: '14 AI Deals' },
    { year: 2023, deals: '21 AI Deals' },
    { year: 2024, deals: '36 AI Deals' },
    { year: 2025, deals: '48 AI Deals' },
    { year: 2026, deals: '31 Deals YTD' }
  ];

  // Capital Flow
  const capitalFlow = {
    increasing: ['AI Agents', 'AI Coding', 'AI Infrastructure'],
    decreasing: ['Enterprise AI', 'Traditional SaaS', 'Consumer Apps']
  };

  // Co-Investors network list
  const coInvestors = [
    { name: 'a16z', logo: 'https://img.logo.dev/a16z.com?token=pk_Yn4wX-p0T-uSg0aPsw7dSw' },
    { name: 'Lightspeed', logo: 'https://img.logo.dev/lsvp.com?token=pk_Yn4wX-p0T-uSg0aPsw7dSw' },
    { name: 'Accel', logo: 'https://img.logo.dev/accel.com?token=pk_Yn4wX-p0T-uSg0aPsw7dSw' },
    { name: 'Index', logo: 'https://img.logo.dev/indexventures.com?token=pk_Yn4wX-p0T-uSg0aPsw7dSw' }
  ];

  return (
    <div className="relative min-h-screen pb-20 bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/investors" className="hover:text-primary transition-colors">Investors</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-semibold">{investor.name}</span>
        </div>

        {/* Profile Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-8 border-b border-border">
          <div className="lg:col-span-2 flex flex-col sm:flex-row gap-6 items-start">
            <div className="h-24 w-24 rounded-2xl border border-border bg-white p-3 object-contain shadow-sm flex items-center justify-center">
              {investor.logo_url ? (
                <img src={investor.logo_url} alt={investor.name} />
              ) : (
                <span className="text-3xl font-extrabold text-primary">{investor.name[0]}</span>
              )}
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-3xl font-extrabold text-foreground tracking-tight">{investor.name}</h1>
                  <span className="inline-flex items-center gap-1 rounded-full border border-green-500/20 bg-green-500/5 px-3 py-1 text-xs font-semibold text-green-500">
                    <ShieldCheck className="h-3.5 w-3.5 fill-green-500/10" />
                    Verified Investor
                  </span>
                </div>
                <p className="text-lg font-bold text-foreground mt-2">Backing the daring from idea to iconic.</p>
                <div className="flex flex-wrap gap-2 text-xs text-muted-foreground mt-2 font-semibold">
                  <span>{investor.hq_location}</span>
                  <span>&bull;</span>
                  <span>Founded {investor.founded_year}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleBookmark('INVESTOR', investor.id)}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold hover:bg-muted transition-colors ${
                    isBookmarked('INVESTOR', investor.id)
                      ? 'text-primary border-primary/30 bg-primary/5'
                      : 'text-muted-foreground border-border bg-card'
                  }`}
                >
                  <Bookmark className="h-4 w-4" />
                  <span>{isBookmarked('INVESTOR', investor.id) ? 'Following' : 'Follow Investor'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Key People Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Key People</h4>
            <div className="grid grid-cols-2 gap-3">
              {keyPeople.map((person, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <img src={person.avatar} className="h-9 w-9 rounded-full object-cover border border-border" />
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-foreground">{person.name}</p>
                    <p className="text-[10px] text-muted-foreground">{person.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Highlight Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-8 bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="text-center sm:text-left space-y-1">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Deals last 90 days</p>
            <h3 className="text-xl font-extrabold text-foreground text-primary">+12</h3>
            <p className="text-[10px] text-muted-foreground">Active deployment</p>
          </div>
          <div className="text-center sm:text-left space-y-1">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Lead Investments</p>
            <h3 className="text-xl font-extrabold text-foreground text-emerald-500">+4</h3>
            <p className="text-[10px] text-muted-foreground">In rounds</p>
          </div>
          <div className="text-center sm:text-left space-y-1">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Most Active Stage</p>
            <h3 className="text-xl font-extrabold text-foreground text-indigo-500">Series A</h3>
            <p className="text-[10px] text-muted-foreground">Primary focus</p>
          </div>
          <div className="text-center sm:text-left space-y-1">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Top Partner</p>
            <h3 className="text-xl font-extrabold text-foreground text-orange-500">a16z</h3>
            <p className="text-[10px] text-muted-foreground">Co-investments</p>
          </div>
          <div className="text-center sm:text-left space-y-1">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">AI Unicorns</p>
            <h3 className="text-xl font-extrabold text-foreground text-purple-500">38</h3>
            <p className="text-[10px] text-muted-foreground">Portfolio winners</p>
          </div>
          <div className="text-center sm:text-left space-y-1">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Top Focus Area</p>
            <h3 className="text-xl font-extrabold text-foreground text-amber-500">Agents</h3>
            <p className="text-[10px] text-muted-foreground">Sector concentration</p>
          </div>
        </div>

        {/* Thesis & Portfolio Concentration Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          
          {/* Thesis */}
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold text-foreground">Investment Thesis</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                {investor.investment_thesis}
              </p>
            </div>
            
            <div className="border-t border-border/50 pt-6">
              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Preferred Stages</h4>
              <div className="flex gap-2 mt-3 flex-wrap">
                {['Seed', 'Series A', 'Series B', 'Growth'].map((stage) => (
                  <span key={stage} className="rounded-full border border-border bg-background px-4 py-1.5 text-xs font-bold text-foreground">
                    {stage}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Portfolio Concentration Chart */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-foreground">Portfolio Concentration</h3>
            
            <div className="flex items-center justify-center h-44">
              <RePieChart width={160} height={160}>
                <Pie
                  data={pieData}
                  cx={75}
                  cy={75}
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </RePieChart>
            </div>

            <div className="space-y-2 text-xs">
              {pieData.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground font-semibold">{item.name}</span>
                  </div>
                  <span className="font-extrabold text-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Recent Investments Section */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm mt-8 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-foreground">Recent Investments</h3>
            <span className="text-xs text-primary font-bold hover:underline cursor-pointer">View all investments &rarr;</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {investor.investments && investor.investments.length > 0 ? (
              investor.investments.map((inv: any, idx: number) => (
                <div
                  key={idx}
                  className="border border-border/50 bg-background rounded-2xl p-5 hover:border-primary/20 transition-all flex flex-col justify-between h-44 shadow-sm"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {inv.company_logo_url ? (
                        <img src={inv.company_logo_url} className="h-9 w-9 rounded-lg object-contain bg-white border border-border p-1" />
                      ) : (
                        <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                          {inv.company_name[0]}
                        </div>
                      )}
                      <div>
                        <h4 className="font-extrabold text-xs text-foreground truncate max-w-[90px]">{inv.company_name}</h4>
                        <span className="text-[10px] text-muted-foreground font-semibold">{inv.stage}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-extrabold text-foreground mt-2">${(inv.amount / 1e6).toFixed(1)}M</h3>
                    <p className="text-[10px] text-muted-foreground">{new Date(inv.announced_date).toLocaleDateString()}</p>
                  </div>
                  <span className="text-[10px] font-bold text-primary px-2 py-0.5 bg-primary/5 border border-primary/10 rounded-md self-start">
                    {inv.is_lead ? 'Lead Investor' : 'Co-led'}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground col-span-full py-4 text-center">No investments listed.</p>
            )}
          </div>
        </div>

        {/* Charts & Capital Flow Analytics Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          
          {/* Investment Velocity List */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-foreground">Investment Velocity</h3>
            <div className="space-y-3 pt-2">
              {investmentVelocity.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs border-b border-border/30 pb-2">
                  <span className="font-extrabold text-foreground">{item.year}</span>
                  <span className="text-muted-foreground font-semibold">{item.deals}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Capital Flow (Increasing/Decreasing) */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-foreground">Capital Flow</h3>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Increasing Capital</p>
                <div className="mt-2 space-y-1 text-xs">
                  {capitalFlow.increasing.map((t, i) => (
                    <div key={i} className="flex items-center gap-2 text-muted-foreground font-semibold py-1">
                      <span className="text-emerald-500 font-extrabold">&uarr;</span> {t}
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-border/30 pt-3">
                <p className="text-[10px] font-bold text-red-500 uppercase tracking-wider">Decreasing Capital</p>
                <div className="mt-2 space-y-1 text-xs">
                  {capitalFlow.decreasing.map((t, i) => (
                    <div key={i} className="flex items-center gap-2 text-muted-foreground font-semibold py-1">
                      <span className="text-red-500 font-extrabold">&darr;</span> {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Co-Investor Network list */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-foreground">Co-Investor Network</h3>
            <div className="space-y-3">
              {coInvestors.map((invNetwork, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs py-1">
                  <div className="flex items-center gap-2">
                    <img src={invNetwork.logo} className="h-6 w-6 rounded-md object-contain border border-border bg-white" />
                    <span className="font-bold text-foreground">{invNetwork.name}</span>
                  </div>
                  <span className="text-muted-foreground font-semibold">Frequent</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
