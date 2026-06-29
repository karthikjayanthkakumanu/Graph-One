"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '../../../services/api';
import { useStore } from '../../../store/useStore';
import { Building, ShieldCheck, Globe, Calendar, Users, DollarSign, ArrowLeft, Bookmark, Plus, FileText, Briefcase, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CompanyDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [company, setCompany] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('about');
  const { toggleBookmark, isBookmarked } = useStore();

  useEffect(() => {
    async function fetchCompany() {
      try {
        setLoading(true);
        const res = await api.getCompanyById(id);
        setCompany(res.company);
      } catch (err) {
        console.error('[CompanyDetail] Failed to load company detail:', err);
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchCompany();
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

  if (!company) {
    return (
      <div className="text-center py-20 bg-background text-foreground">
        <Building className="mx-auto h-16 w-16 text-muted-foreground" />
        <h2 className="mt-4 text-2xl font-bold">Company not found</h2>
        <Link href="/" className="mt-4 text-primary font-bold inline-flex items-center gap-1 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to startups
        </Link>
      </div>
    );
  }

  const totalFunding = company.funding_rounds?.reduce((acc: number, r: any) => acc + parseFloat(r.amount || 0), 0) || 0;

  return (
    <div className="relative min-h-screen pb-20 bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-primary transition-colors">Startups</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-semibold">{company.name}</span>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-border">
          <div className="flex items-center gap-4">
            {company.logo_url ? (
              <img
                src={company.logo_url}
                alt={company.name}
                className="h-20 w-20 rounded-2xl border border-border bg-white p-2 object-contain shadow-sm"
              />
            ) : (
              <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-primary text-3xl font-extrabold shadow-sm">
                {company.name[0]}
              </span>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-3xl font-extrabold text-foreground tracking-tight">{company.name}</h1>
                {company.is_verified && (
                  <ShieldCheck className="h-6 w-6 text-blue-500 fill-blue-500/10" />
                )}
              </div>
              <p className="text-muted-foreground mt-1 font-semibold">{company.hq_location}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => toggleBookmark('COMPANY', company.id)}
              className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold hover:bg-muted transition-colors ${
                isBookmarked('COMPANY', company.id)
                  ? 'text-primary border-primary/30 bg-primary/5'
                  : 'text-muted-foreground border-border bg-card'
              }`}
            >
              <Bookmark className="h-4 w-4" />
              <span>{isBookmarked('COMPANY', company.id) ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
            {company.website && (
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-bold text-white shadow-sm hover:bg-primary/95 transition-all"
              >
                <Globe className="h-4 w-4" />
                <span>Visit Website</span>
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Valuation</p>
            <h3 className="text-2xl font-extrabold text-foreground">
              {company.valuation ? `$${(company.valuation / 1e9).toFixed(1)}B` : 'Undisclosed'}
            </h3>
            <p className="text-xs text-muted-foreground">{company.stage}</p>
          </div>
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total Funding</p>
            <h3 className="text-2xl font-extrabold text-foreground">
              {totalFunding ? `$${(totalFunding / 1e9).toFixed(1)}B` : 'Undisclosed'}
            </h3>
            <p className="text-xs text-muted-foreground">{company.funding_rounds?.length || 0} rounds</p>
          </div>
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Employees</p>
            <h3 className="text-2xl font-extrabold text-foreground">
              {company.employees ? company.employees.toLocaleString() : 'N/A'}
            </h3>
            <p className="text-xs text-muted-foreground">Team Size</p>
          </div>
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Founded</p>
            <h3 className="text-2xl font-extrabold text-foreground">
              {company.founded_year || 'N/A'}
            </h3>
            <p className="text-xs text-muted-foreground">Launch Year</p>
          </div>
        </div>

        <div className="flex border-b border-border mt-10 gap-6 text-sm font-semibold text-muted-foreground">
          {[
            { id: 'about', label: 'Overview' },
            { id: 'funding', label: `Funding History (${company.funding_rounds?.length || 0})` },
            { id: 'founders', label: `Team (${company.founders?.length || 0})` },
            { id: 'ecosystem', label: 'Ecosystem Graph' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 transition-colors ${
                activeTab === tab.id ? 'text-primary border-b-2 border-primary' : 'hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {activeTab === 'about' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8 bg-card border border-border rounded-2xl p-6 shadow-sm">
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-foreground">About the Company</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {company.description}
                  </p>
                </div>
                {company.products && company.products.length > 0 && (
                  <div className="space-y-4 pt-6 border-t border-border/50">
                    <h3 className="text-lg font-bold text-foreground">Products & Solutions</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {company.products.map((prod: any) => (
                        <div key={prod.id} className="border border-border bg-background p-4 rounded-xl flex gap-3">
                          <div className="h-10 w-10 rounded-lg bg-primary/5 text-primary flex items-center justify-center font-bold">
                            {prod.name[0]}
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-foreground">{prod.name}</h4>
                            <p className="text-xs text-muted-foreground mt-1">{prod.tagline}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-8">
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
                  <h3 className="text-lg font-bold text-foreground">Active Openings</h3>
                  {company.jobs && company.jobs.length > 0 ? (
                    <div className="space-y-3">
                      {company.jobs.map((job: any) => (
                        <div key={job.id} className="p-3 border border-border/50 rounded-xl hover:border-primary/20 transition-all">
                          <h4 className="font-bold text-sm text-foreground">{job.title}</h4>
                          <p className="text-xs text-muted-foreground mt-1">{job.location}</p>
                          <p className="text-xs text-primary font-bold mt-2">{job.salary_range}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No active jobs listed at this time.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'funding' && (
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-8">
              <h3 className="text-lg font-bold text-foreground">Funding History</h3>
              {company.funding_rounds && company.funding_rounds.length > 0 ? (
                <div className="relative border-l border-border pl-6 space-y-8 ml-3">
                  {company.funding_rounds.map((round: any) => (
                    <div key={round.id} className="relative">
                      <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary border-4 border-card" />
                      
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-background border border-border p-5 rounded-2xl hover:border-primary/20 transition-all">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-xs font-extrabold uppercase">
                              {round.stage}
                            </span>
                            <span className="text-xs text-muted-foreground font-semibold">
                              {new Date(round.announced_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                            </span>
                          </div>
                          <h4 className="text-2xl font-extrabold text-foreground mt-2">
                            {round.amount ? `$${(round.amount / 1e6).toFixed(1)}M` : 'Undisclosed amount'}
                          </h4>
                          {round.valuation_at_round && (
                            <p className="text-xs text-muted-foreground mt-1">
                              Valuation at round: <span className="font-bold text-foreground">${(round.valuation_at_round / 1e9).toFixed(1)}B</span>
                            </p>
                          )}
                        </div>

                        <div className="text-right">
                          <p className="text-xs font-semibold text-muted-foreground">Participating Investors</p>
                          <div className="flex flex-wrap justify-end gap-1 mt-2">
                            {round.investors && round.investors.length > 0 ? (
                              round.investors.map((inv: any, idx: number) => (
                                <span key={idx} className="rounded-md border border-border bg-card px-2 py-0.5 text-xs font-semibold text-foreground">
                                  {inv.name} {inv.is_lead && '👑'}
                                </span>
                              ))
                            ) : (
                              <span className="text-xs text-muted-foreground">Undisclosed</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No funding rounds registered for this company.</p>
              )}
            </div>
          )}

          {activeTab === 'founders' && (
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-foreground">Executive Leadership</h3>
              {company.founders && company.founders.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {company.founders.map((founder: any, i: number) => (
                    <div key={i} className="flex gap-4 border border-border/50 bg-background p-5 rounded-2xl hover:border-primary/10 transition-all">
                      <img
                        src={founder.avatar_url}
                        alt={founder.name}
                        className="h-16 w-16 rounded-full border border-border object-cover"
                      />
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-foreground">{founder.name}</h4>
                        <p className="text-xs text-primary font-bold">Co-founder & Leadership</p>
                        <p className="text-xs text-muted-foreground leading-relaxed pt-1">{founder.bio}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Founder detail data is not currently listed.</p>
              )}
            </div>
          )}

          {activeTab === 'ecosystem' && (
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-6 text-center">
              <div>
                <h3 className="text-lg font-bold text-foreground">AI Ecosystem Graph</h3>
                <p className="text-sm text-muted-foreground">Interactive map of relationships, investors, and products</p>
              </div>

              <div className="relative h-96 border border-border bg-background/50 rounded-2xl overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />

                <div className="absolute z-10 flex flex-col items-center">
                  <div className="h-16 w-16 rounded-full bg-primary border-4 border-card text-white flex items-center justify-center font-extrabold text-xl shadow-lg ring-4 ring-primary/20 animate-pulse">
                    {company.name[0]}
                  </div>
                  <span className="mt-2 font-bold text-sm text-foreground bg-card border border-border px-3 py-1 rounded-full shadow-sm">
                    {company.name}
                  </span>
                </div>

                <div className="absolute top-12 left-16 flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-blue-500 border-2 border-card text-white flex items-center justify-center text-xs font-bold shadow-md">
                    Sequoia
                  </div>
                  <span className="text-[10px] text-muted-foreground mt-1">Lead Investor</span>
                </div>
                
                <div className="absolute top-16 right-20 flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-indigo-500 border-2 border-card text-white flex items-center justify-center text-xs font-bold shadow-md">
                    a16z
                  </div>
                  <span className="text-[10px] text-muted-foreground mt-1">Co-Investor</span>
                </div>

                <div className="absolute bottom-16 left-24 flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-green-500 border-2 border-card text-white flex items-center justify-center text-xs font-bold shadow-md">
                    Prod
                  </div>
                  <span className="text-[10px] text-muted-foreground mt-1">AI Solution</span>
                </div>

                <div className="absolute bottom-12 right-28 flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-red-500 border-2 border-card text-white flex items-center justify-center text-xs font-bold shadow-md">
                    Market
                  </div>
                  <span className="text-[10px] text-muted-foreground mt-1">Competitor</span>
                </div>

                <svg className="absolute inset-0 h-full w-full pointer-events-none">
                  <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="var(--border)" strokeWidth="2" strokeDasharray="4" />
                  <line x1="50%" y1="50%" x2="80%" y2="25%" stroke="var(--border)" strokeWidth="2" strokeDasharray="4" />
                  <line x1="50%" y1="50%" x2="25%" y2="80%" stroke="var(--border)" strokeWidth="2" />
                  <line x1="50%" y1="50%" x2="75%" y2="80%" stroke="var(--border)" strokeWidth="2" />
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
