"use client";

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '../../services/api';
import { Search, Building, Users, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<any>({ companies: [], investors: [], products: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function performSearch() {
      if (!query.trim()) {
        setResults({ companies: [], investors: [], products: [] });
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const res = await api.globalSearch(query);
        setResults(res.results || { companies: [], investors: [], products: [] });
      } catch (err) {
        console.error('[Search] Search error:', err);
      } finally {
        setLoading(false);
      }
    }
    performSearch();
  }, [query]);

  const totalResults = results.companies.length + results.investors.length + results.products.length;

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Search Results</h1>
        <p className="text-sm text-muted-foreground">
          Found {totalResults} matches for &ldquo;<span className="text-primary font-bold">{query}</span>&rdquo;
        </p>
      </div>

      {loading ? (
        <div className="space-y-4 animate-pulse">
          <div className="h-20 bg-muted rounded-2xl" />
          <div className="h-20 bg-muted rounded-2xl" />
          <div className="h-20 bg-muted rounded-2xl" />
        </div>
      ) : totalResults === 0 ? (
        <div className="text-center py-20 border border-dashed border-border rounded-3xl bg-card">
          <Search className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-bold">No results found</h3>
          <p className="mt-2 text-sm text-muted-foreground">Try double-checking spelling or testing other keywords.</p>
        </div>
      ) : (
        <div className="space-y-12">
          
          {/* Companies Section */}
          {results.companies.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground border-b border-border pb-2 flex items-center gap-2">
                <Building className="h-5 w-5 text-primary" /> Startups ({results.companies.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {results.companies.map((comp: any) => (
                  <div key={comp.id} className="border border-border bg-card p-5 rounded-2xl hover:border-primary/20 transition-all flex flex-col justify-between h-40 shadow-sm">
                    <div>
                      <h4 className="font-extrabold text-foreground">{comp.name}</h4>
                      <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">{comp.description}</p>
                    </div>
                    <Link href={`/companies/${comp.id}`} className="text-xs font-bold text-primary inline-flex items-center gap-1 hover:underline mt-2">
                      View profile <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Investors Section */}
          {results.investors.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground border-b border-border pb-2 flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" /> Investors ({results.investors.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {results.investors.map((inv: any) => (
                  <div key={inv.id} className="border border-border bg-card p-5 rounded-2xl hover:border-primary/20 transition-all flex flex-col justify-between h-40 shadow-sm">
                    <div>
                      <h4 className="font-extrabold text-foreground">{inv.name}</h4>
                      <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">{inv.description || inv.investment_thesis}</p>
                    </div>
                    <Link href={`/investors/${inv.id}`} className="text-xs font-bold text-primary inline-flex items-center gap-1 hover:underline mt-2">
                      View portfolio <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Products Section */}
          {results.products.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground border-b border-border pb-2 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" /> AI Products ({results.products.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {results.products.map((prod: any) => (
                  <div key={prod.id} className="border border-border bg-card p-5 rounded-2xl hover:border-primary/20 transition-all flex flex-col justify-between h-40 shadow-sm">
                    <div>
                      <h4 className="font-extrabold text-foreground">{prod.name}</h4>
                      <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">{prod.description}</p>
                    </div>
                    <Link href="/products" className="text-xs font-bold text-primary inline-flex items-center gap-1 hover:underline mt-2">
                      Explore products <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}

export default function SearchResultsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 bg-background text-foreground">
      <Suspense fallback={<div className="text-center py-20 text-muted-foreground font-semibold">Loading search results...</div>}>
        <SearchResults />
      </Suspense>
    </div>
  );
}
