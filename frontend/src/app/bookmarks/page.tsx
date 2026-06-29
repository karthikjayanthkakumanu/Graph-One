"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '../../store/useStore';
import { api } from '../../services/api';
import { Bookmark, Building, Users, Sparkles, ArrowRight, ShieldAlert } from 'lucide-react';

export default function BookmarksPage() {
  const router = useRouter();
  const { user, token, bookmarks, toggleBookmark } = useStore();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      router.push('/login');
      return;
    }

    async function loadBookmarkedDetails() {
      try {
        setLoading(true);
        // Load all companies, investors, and products to resolve details
        const [compRes, invRes, prodRes] = await Promise.all([
          api.getCompanies(),
          api.getInvestors(),
          api.getProducts()
        ]);

        const resolved = bookmarks.map(b => {
          if (b.item_type === 'COMPANY') {
            const comp = compRes.companies.find((c: any) => c.id === b.item_id);
            return comp ? { ...comp, type: 'COMPANY' } : null;
          } else if (b.item_type === 'INVESTOR') {
            const inv = invRes.investors.find((i: any) => i.id === b.item_id);
            return inv ? { ...inv, type: 'INVESTOR' } : null;
          } else if (b.item_type === 'PRODUCT') {
            const prod = prodRes.products.find((p: any) => p.id === b.item_id);
            return prod ? { ...prod, type: 'PRODUCT' } : null;
          }
          return null;
        }).filter(Boolean);

        setItems(resolved);
      } catch (err) {
        console.error('[Bookmarks] Failed to resolve bookmarked details:', err);
      } finally {
        setLoading(false);
      }
    }

    loadBookmarkedDetails();
  }, [token, bookmarks, router]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 space-y-4 animate-pulse">
        <div className="h-8 bg-muted rounded w-1/3" />
        <div className="h-4 bg-muted rounded w-1/2" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
          <div className="h-32 bg-muted rounded-2xl" />
          <div className="h-32 bg-muted rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-background text-foreground">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Your Bookmarks</h1>
        <p className="text-sm text-muted-foreground">Keep track of the companies, investors, and products you follow.</p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-border rounded-3xl bg-card">
          <Bookmark className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-bold">No bookmarks yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">Browse companies, investors, or products to add bookmarks.</p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-primary/95 transition-all"
          >
            Explore Startups
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-card border border-border rounded-2xl p-5 hover:border-primary/20 transition-all flex flex-col justify-between h-44 shadow-sm"
            >
              <div>
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/5 text-primary flex items-center justify-center font-extrabold">
                      {item.name[0]}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-foreground">{item.name}</h4>
                      <span className="rounded bg-muted px-2 py-0.5 text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                        {item.type}
                      </span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => toggleBookmark(item.type, item.id)}
                    className="text-primary hover:text-destructive transition-colors text-xs font-bold"
                  >
                    Remove
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mt-3 line-clamp-2 leading-relaxed">
                  {item.description || item.tagline}
                </p>
              </div>

              <div className="border-t border-border/50 pt-3 flex justify-between items-center text-xs">
                {item.type === 'COMPANY' && (
                  <Link href={`/companies/${item.id}`} className="text-primary font-bold inline-flex items-center gap-1">
                    View profile <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                {item.type === 'INVESTOR' && (
                  <Link href={`/investors/${item.id}`} className="text-primary font-bold inline-flex items-center gap-1">
                    View portfolio <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                {item.type === 'PRODUCT' && (
                  <Link href="/products" className="text-primary font-bold inline-flex items-center gap-1">
                    View products <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
