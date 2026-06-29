"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '../services/api';
import { useStore } from '../store/useStore';
import { Search, Flame, Award, HelpCircle, TrendingUp, Sparkles, Building, ArrowRight, ShieldCheck, Bookmark } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomePage() {
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState('');
  const [news, setNews] = useState<any[]>([]);
  const { toggleBookmark, isBookmarked, token } = useStore();

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [compRes, newsRes] = await Promise.all([
          api.getCompanies(searchQuery, selectedStage),
          api.getNews()
        ]);
        setCompanies(compRes.companies || []);
        setNews((newsRes.news || []).slice(0, 3));
      } catch (err) {
        console.error('[Home] Failed to load page data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [searchQuery, selectedStage]);

  const stats = [
    { label: 'Funding Tracked', value: '$542B', change: '+18% vs last year' },
    { label: 'Funding Rounds', value: '18,420', change: '+15% vs last year' },
    { label: 'Funded Startups', value: '4,800', change: '+16% vs last year' },
    { label: 'Active Investors', value: '7,320', change: '+12% vs last year' },
    { label: 'Acquisitions', value: '214', change: '+20% vs last year' },
    { label: 'AI Unicorns', value: '38', change: '+19% vs last year' }
  ];

  const popularSearches = ['AI Agents', 'Series A', 'Seed Rounds', 'AI Infrastructure', 'YC Companies'];

  // Categories list matching the icons in screenshots
  const categories = [
    { name: 'AI Agents', count: 1248 },
    { name: 'AI Coding', count: 896 },
    { name: 'AI Infrastructure', count: 214 },
    { name: 'AI Search', count: 178 },
    { name: 'AI Video', count: 86 },
    { name: 'AI Voice', count: 64 },
    { name: 'AI Healthcare', count: 92 },
    { name: 'AI Legal', count: 58 }
  ];

  return (
    <div className="relative min-h-screen pb-20 bg-background text-foreground">
      
      {/* Background radial gradient accent */}
      <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-full max-w-7xl -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent blur-3xl" />

      {/* Hero Section */}
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs sm:text-sm font-semibold text-primary">
            <Flame className="h-4 w-4 fill-primary" />
            <span>Discover the Fastest Growing AI Companies</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl max-w-4xl mx-auto leading-none text-foreground">
            Follow the innovation behind the <span className="text-primary">AI economy</span>
          </h1>
          
          <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
            Track startups, funding rounds, valuations, and trending tools. Real-time market intelligence at your fingertips.
          </p>

          {/* Search Box */}
          <div className="max-w-2xl mx-auto">
            <div className="relative flex items-center shadow-lg rounded-full bg-card border border-border p-1.5 focus-within:ring-1 focus-within:ring-primary focus-within:border-primary">
              <Search className="ml-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search startups, sectors, locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-0 py-2.5 pl-3 pr-10 text-sm focus:outline-none text-foreground"
              />
              <button className="rounded-full bg-primary px-6 py-2 text-sm font-bold text-white hover:bg-primary/95 transition-all">
                Search
              </button>
            </div>
            {/* Popular Searches */}
            <div className="mt-4 flex flex-wrap justify-center items-center gap-2 text-xs sm:text-sm text-muted-foreground">
              <span>Popular searches:</span>
              {popularSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchQuery(term)}
                  className="rounded-full border border-border bg-card/50 px-3 py-1 text-xs hover:border-primary hover:text-primary transition-all font-semibold"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats Strip */}
      <div className="mx-auto max-w-7xl px-4 mt-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 bg-card border border-border rounded-2xl p-6 shadow-sm">
          {stats.map((stat, i) => (
            <div key={i} className="text-center md:text-left space-y-1">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-extrabold text-foreground">{stat.value}</h3>
              <p className="text-xs text-green-500 font-bold">{stat.change}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="mx-auto max-w-7xl px-4 mt-16 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Companies Grid */}
        <div className="lg:col-span-2 space-y-12">
          
          {/* Header & Filter Row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-foreground">Featured Startups</h2>
              <p className="text-sm text-muted-foreground">Vetted companies pushing the boundaries of AI.</p>
            </div>
            {/* Stage Filter */}
            <div className="flex gap-2 bg-muted p-1 rounded-lg text-xs font-semibold">
              {['All', 'Seed', 'Series A', 'Unicorn', 'Growth'].map((stage) => {
                const isSel = stage === 'All' ? selectedStage === '' : selectedStage === stage;
                return (
                  <button
                    key={stage}
                    onClick={() => setSelectedStage(stage === 'All' ? '' : stage)}
                    className={`px-3 py-1.5 rounded-md transition-all ${
                      isSel ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {stage}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Companies Cards Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[...Array(4)].map((_, idx) => (
                <div key={idx} className="h-44 rounded-2xl border border-border bg-card animate-pulse p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-muted" />
                    <div className="space-y-2 w-1/2">
                      <div className="h-4 bg-muted rounded" />
                      <div className="h-3 bg-muted rounded" />
                    </div>
                  </div>
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : companies.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-border rounded-2xl bg-card">
              <Building className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-bold text-foreground">No companies found</h3>
              <p className="mt-2 text-sm text-muted-foreground">Try clearing filters or updating search query.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {companies.map((company, index) => (
                <motion.div
                  key={company.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm hover:shadow-md hover:border-primary/30 hover-glow transition-all"
                >
                  <div className="space-y-4">
                    {/* Header: Logo, Verified status, Bookmark */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {company.logo_url ? (
                          <img
                            src={company.logo_url}
                            alt={company.name}
                            className="h-12 w-12 rounded-xl border border-border bg-white object-contain p-1"
                            onError={(e) => {
                              // Fallback image in case of block/fail
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary font-bold">
                            {company.name[0]}
                          </span>
                        )}
                        <div>
                          <div className="flex items-center gap-1">
                            <h3 className="font-extrabold text-foreground text-lg group-hover:text-primary transition-colors">
                              {company.name}
                            </h3>
                            {company.is_verified && (
                              <ShieldCheck className="h-4 w-4 text-blue-500 fill-blue-500/10" />
                            )}
                          </div>
                          <span className="inline-block rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                            {company.stage}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleBookmark('COMPANY', company.id);
                        }}
                        className={`rounded-full p-2 border hover:bg-muted transition-colors ${
                          isBookmarked('COMPANY', company.id)
                            ? 'text-primary border-primary/30 bg-primary/5'
                            : 'text-muted-foreground border-border'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {company.description}
                    </p>
                  </div>

                  {/* Footing info */}
                  <div className="mt-5 pt-4 border-t border-border/50 flex justify-between items-center text-xs">
                    <div>
                      <p className="text-muted-foreground font-semibold">Valuation</p>
                      <p className="font-extrabold text-foreground text-sm">
                        {company.valuation ? `$${(company.valuation / 1e9).toFixed(1)}B` : 'Undisclosed'}
                      </p>
                    </div>
                    <Link
                      href={`/companies/${company.id}`}
                      className="inline-flex items-center gap-1 font-bold text-primary hover:gap-2 transition-all text-sm"
                    >
                      <span>Profile</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

        </div>

        {/* Right 1 Column: Categories, News & Insights */}
        <div className="space-y-12">
          
          {/* Categories card list */}
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-extrabold text-foreground">AI Categories</h2>
              <p className="text-sm text-muted-foreground">Browse by specialization.</p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-4 shadow-sm divide-y divide-border/50">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setSearchQuery(cat.name)}
                  className="flex w-full items-center justify-between py-3 text-left hover:text-primary transition-colors group"
                >
                  <span className="text-sm font-semibold text-foreground group-hover:text-primary">
                    {cat.name}
                  </span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-bold text-muted-foreground">
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* AI News Feed */}
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-extrabold text-foreground">AI News & Funding</h2>
              <p className="text-sm text-muted-foreground">Stay ahead on major deals.</p>
            </div>
            <div className="space-y-4">
              {news.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col gap-2 bg-card border border-border rounded-2xl p-5 shadow-sm hover:border-primary/20 transition-all"
                >
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-semibold text-primary">{item.source}</span>
                    <span>{new Date(item.published_at).toLocaleDateString()}</span>
                  </div>
                  <h4 className="font-extrabold text-foreground text-sm leading-snug hover:text-primary transition-colors">
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      {item.title}
                    </a>
                  </h4>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to action card */}
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 shadow-sm space-y-4 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-primary" />
            <h3 className="text-lg font-bold text-foreground">Unlock deeper insights</h3>
            <p className="text-sm text-muted-foreground">
              Get advanced filters, custom alerts, export data, and exclusive market intelligence.
            </p>
            <Link
              href="/signup"
              className="inline-flex w-full items-center justify-center rounded-full bg-primary py-2.5 text-sm font-bold text-white shadow-sm hover:bg-primary/95 transition-all"
            >
              Get Pro Access
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
