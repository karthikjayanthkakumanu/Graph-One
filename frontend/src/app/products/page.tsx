"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '../../services/api';
import { useStore } from '../../store/useStore';
import { Search, Sparkles, Star, ArrowRight, Bookmark, Filter, ChevronRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [pricingFilter, setPricingFilter] = useState('All');
  const { toggleBookmark, isBookmarked } = useStore();

  const categories = ['All', 'Chat', 'Coding', 'Image', 'Video', 'Audio'];

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        // Map 'All' to empty string for backend
        const catParam = activeCategory === 'All' ? '' : activeCategory;
        const res = await api.getProducts(catParam);
        
        let list = res.products || [];
        if (pricingFilter !== 'All') {
          list = list.filter((p: any) => p.pricing_model === pricingFilter);
        }
        
        setProducts(list);
      } catch (err) {
        console.error('[Products] Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [activeCategory, pricingFilter]);

  return (
    <div className="relative min-h-screen pb-20 bg-background text-foreground">
      
      {/* Background gradients */}
      <div className="absolute top-0 left-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(99,102,241,0.06),_transparent_60%)] blur-3xl" />

      {/* Header */}
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 text-center space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl max-w-3xl mx-auto leading-tight">
          Discover Trending <span className="text-primary">AI Products</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
          Find the best and most popular generative AI tools, software platforms, and helper utilities.
        </p>

        {/* Tab & Filter Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-b border-border pb-6 max-w-5xl mx-auto">
          {/* Categories Tab list */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Pricing Filters */}
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground mr-1">Pricing Model:</span>
            {['All', 'Free', 'Freemium', 'Paid'].map((model) => (
              <button
                key={model}
                onClick={() => setPricingFilter(model)}
                className={`rounded-lg border px-3 py-1.5 transition-all bg-card ${
                  pricingFilter === model
                    ? 'border-primary text-primary font-bold shadow-sm'
                    : 'border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {model}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="mx-auto max-w-5xl px-4 mt-12 sm:px-6 lg:px-8">
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-pulse">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-40 border border-border bg-card rounded-2xl" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-border rounded-2xl bg-card">
            <Sparkles className="mx-auto h-12 w-12 text-muted-foreground animate-bounce" />
            <h3 className="mt-4 text-lg font-bold text-foreground">No products found</h3>
            <p className="mt-2 text-sm text-muted-foreground">Try clearing filters or checking other categories.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {products.map((prod, index) => (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all hover-glow"
              >
                <div className="space-y-4">
                  {/* Top line header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-11 rounded-xl bg-primary/5 text-primary flex items-center justify-center font-extrabold text-sm border border-primary/10">
                        {prod.name[0]}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-base text-foreground group-hover:text-primary transition-colors">
                          {prod.name}
                        </h3>
                        <p className="text-[10px] text-muted-foreground font-semibold">By {prod.company_name}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleBookmark('PRODUCT', prod.id)}
                      className={`rounded-full p-2 border hover:bg-muted transition-colors ${
                        isBookmarked('PRODUCT', prod.id)
                          ? 'text-primary border-primary/30 bg-primary/5'
                          : 'text-muted-foreground border-border'
                      }`}
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {prod.description}
                  </p>
                </div>

                {/* Footing tags and rating */}
                <div className="mt-6 pt-4 border-t border-border/50 flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-muted px-2.5 py-0.5 font-semibold text-muted-foreground">
                      {prod.category}
                    </span>
                    <span className="rounded-full bg-primary/5 border border-primary/10 text-primary px-2.5 py-0.5 font-bold">
                      {prod.pricing_model}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-extrabold text-foreground">{prod.rating.toFixed(2)}</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
}
