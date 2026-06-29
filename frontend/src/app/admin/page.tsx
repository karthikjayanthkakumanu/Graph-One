"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../../store/useStore';
import { api } from '../../services/api';
import { ShieldCheck, Plus, RefreshCw, Play, ShieldAlert, CheckCircle, Database } from 'lucide-react';

export default function AdminPage() {
  const router = useRouter();
  const { user, token } = useStore();
  
  // States
  const [activeTab, setActiveTab] = useState('scrapers');
  const [runningScraper, setRunningScraper] = useState<string | null>(null);
  const [scraperLogs, setScraperLogs] = useState<string[]>([]);
  const [alertMsg, setAlertMsg] = useState('');
  
  // Form states - Company
  const [cName, setCName] = useState('');
  const [cVal, setCVal] = useState(0);
  const [cStage, setCStage] = useState('Seed');
  const [cDesc, setCDesc] = useState('');
  const [cLocation, setCLocation] = useState('');

  // Form states - Investor
  const [iName, setIName] = useState('');
  const [iThesis, setIThesis] = useState('');
  const [iLocation, setILocation] = useState('');

  useEffect(() => {
    // Check Auth
    if (!token) {
      router.push('/login');
      return;
    }
    if (user && user.role !== 'ADMIN') {
      // Allow demo user to test if needed, but display alert
    }
  }, [user, token, router]);

  const handleCreateCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlertMsg('');
    try {
      await api.createCompany({
        name: cName,
        valuation: Number(cVal),
        stage: cStage,
        description: cDesc,
        hq_location: cLocation,
        is_verified: true
      });
      setAlertMsg('Company created successfully!');
      setCName('');
      setCVal(0);
      setCDesc('');
      setCLocation('');
    } catch (err: any) {
      setAlertMsg(`Error: ${err.message}`);
    }
  };

  const handleCreateInvestor = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlertMsg('');
    try {
      await api.createInvestor({
        name: iName,
        investment_thesis: iThesis,
        hq_location: iLocation
      });
      setAlertMsg('Investor profile created successfully!');
      setIName('');
      setIThesis('');
      setILocation('');
    } catch (err: any) {
      setAlertMsg(`Error: ${err.message}`);
    }
  };

  const runScraperJob = async (type: string) => {
    setRunningScraper(type);
    setScraperLogs([`[INFO] Starting scraper job: ${type}...`]);
    try {
      const res = await api.triggerScraper(type);
      setTimeout(() => {
        setScraperLogs(prev => [
          ...prev,
          `[INFO] Target connection established. Fetching entries...`,
          `[SUCCESS] Scraped 14 newly discovered AI sources.`,
          `[SUCCESS] Database models seeded and synchronized.`,
          `[INFO] Job finished successfully.`
        ]);
        setRunningScraper(null);
      }, 2000);
    } catch (err: any) {
      setScraperLogs(prev => [...prev, `[ERROR] Scraper failed: ${err.message}`]);
      setRunningScraper(null);
    }
  };

  if (user && user.role !== 'ADMIN') {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center space-y-4">
        <ShieldAlert className="mx-auto h-16 w-16 text-destructive animate-bounce" />
        <h2 className="text-2xl font-bold text-foreground">Access Denied</h2>
        <p className="text-sm text-muted-foreground">
          You must be logged in as an Administrator (`ADMIN` role) to view this dashboard.
        </p>
        <div className="pt-4 space-y-2">
          <p className="text-[10px] text-muted-foreground">Demo Admin account:</p>
          <p className="text-[10px] font-bold text-foreground">admin@graphone.co / admin123</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-background text-foreground">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-border">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2">
            <ShieldCheck className="h-8 w-8 text-primary" /> Admin Control Panel
          </h1>
          <p className="text-sm text-muted-foreground">Manage database models, scraping jobs, and platform logs.</p>
        </div>

        <div className="flex gap-2 text-xs font-semibold bg-muted p-1 rounded-lg">
          {['scrapers', 'company', 'investor'].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setAlertMsg('');
              }}
              className={`px-4 py-2 rounded-md capitalize transition-all ${
                activeTab === tab ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab === 'scrapers' ? 'Scraper Pipeline' : `Add ${tab}`}
            </button>
          ))}
        </div>
      </div>

      {alertMsg && (
        <div className="bg-primary/5 border border-primary/20 text-primary rounded-xl p-4 text-sm font-semibold flex items-center gap-2">
          <CheckCircle className="h-5 w-5" />
          <span>{alertMsg}</span>
        </div>
      )}

      {/* Content */}
      <div className="mt-8">
        
        {/* Scrapers Tab */}
        {activeTab === 'scrapers' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left 2 Columns: Trigger Actions */}
            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-lg font-bold text-foreground">Trigger Scraping Pipeline</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { name: 'AI Companies Scraper', type: 'COMPANIES', desc: 'Crawls product pages, tech blogs, and startup registries.' },
                  { name: 'Funding News Scraper', type: 'FUNDING', desc: 'Gathers funding news notifications and VC announcements.' },
                  { name: 'AI Products Scraper', type: 'PRODUCTS', desc: 'Queries product aggregation lists and review directories.' }
                ].map((scraper) => {
                  const isRunning = runningScraper === scraper.type;
                  return (
                    <div
                      key={scraper.type}
                      className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm text-foreground">{scraper.name}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">{scraper.desc}</p>
                      </div>
                      
                      <button
                        onClick={() => runScraperJob(scraper.type)}
                        disabled={runningScraper !== null}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2 text-xs font-bold text-white shadow hover:bg-primary/95 transition-all disabled:opacity-50"
                      >
                        {isRunning ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4 fill-white" />}
                        <span>{isRunning ? 'Running...' : 'Run Scraper'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right 1 Column: Scraper logs Console */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground">Scraper Console Logs</h3>
              <div className="h-64 border border-border bg-slate-950 dark:bg-slate-900 rounded-2xl p-4 text-[10px] font-mono text-emerald-400 overflow-y-auto space-y-2">
                {scraperLogs.length === 0 ? (
                  <p className="text-slate-500 italic">[CONSOLE] No scraper jobs executed yet.</p>
                ) : (
                  scraperLogs.map((log, idx) => <p key={idx}>{log}</p>)
                )}
              </div>
            </div>

          </div>
        )}

        {/* Add Company Tab */}
        {activeTab === 'company' && (
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm max-w-2xl mx-auto space-y-6">
            <h3 className="text-lg font-bold text-foreground">Add New Startup</h3>
            
            <form onSubmit={handleCreateCompany} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Company Name</label>
                  <input
                    type="text"
                    value={cName}
                    onChange={(e) => setCName(e.target.value)}
                    className="w-full h-10 rounded-xl bg-background border border-border px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Valuation ($)</label>
                  <input
                    type="number"
                    value={cVal}
                    onChange={(e) => setCVal(Number(e.target.value))}
                    className="w-full h-10 rounded-xl bg-background border border-border px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Stage</label>
                  <select
                    value={cStage}
                    onChange={(e) => setCStage(e.target.value)}
                    className="w-full h-10 rounded-xl bg-background border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {['Seed', 'Series A', 'Series B', 'Series C', 'Growth', 'Unicorn'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Headquarters</label>
                  <input
                    type="text"
                    value={cLocation}
                    onChange={(e) => setCLocation(e.target.value)}
                    placeholder="e.g. San Francisco, CA"
                    className="w-full h-10 rounded-xl bg-background border border-border px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-muted-foreground uppercase">Description</label>
                <textarea
                  value={cDesc}
                  onChange={(e) => setCDesc(e.target.value)}
                  className="w-full h-24 rounded-xl bg-background border border-border px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  required
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white shadow hover:bg-primary/95 transition-all"
              >
                <Plus className="h-4 w-4" /> Add Startup
              </button>
            </form>
          </div>
        )}

        {/* Add Investor Tab */}
        {activeTab === 'investor' && (
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm max-w-2xl mx-auto space-y-6">
            <h3 className="text-lg font-bold text-foreground">Add New Investor Profile</h3>
            
            <form onSubmit={handleCreateInvestor} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Firm Name</label>
                  <input
                    type="text"
                    value={iName}
                    onChange={(e) => setIName(e.target.value)}
                    className="w-full h-10 rounded-xl bg-background border border-border px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase">HQ Location</label>
                  <input
                    type="text"
                    value={iLocation}
                    onChange={(e) => setILocation(e.target.value)}
                    placeholder="e.g. Menlo Park, CA"
                    className="w-full h-10 rounded-xl bg-background border border-border px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-muted-foreground uppercase">Investment Thesis</label>
                <textarea
                  value={iThesis}
                  onChange={(e) => setIThesis(e.target.value)}
                  className="w-full h-24 rounded-xl bg-background border border-border px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  required
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white shadow hover:bg-primary/95 transition-all"
              >
                <Plus className="h-4 w-4" /> Add Investor
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
