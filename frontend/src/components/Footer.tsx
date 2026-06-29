"use client";

import Link from 'next/link';
import { Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
  const platformLinks = [
    { name: 'For Founders', href: '/founders' },
    { name: 'Startups', href: '/' },
    { name: 'Investors', href: '/investors' },
    { name: 'AI News', href: '/news' },
    { name: 'AI Products', href: '/products' },
    { name: 'AI Jobs', href: '/jobs' },
  ];

  const resourceLinks = [
    { name: 'Blog', href: '#' },
    { name: 'Research', href: '/research' },
    { name: 'Reports', href: '#' },
    { name: 'API', href: '#' },
    { name: 'Help Center', href: '#' },
  ];

  const companyLinks = [
    { name: 'About', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
  ];

  return (
    <footer className="w-full border-t border-border bg-card text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          
          {/* Brand Column */}
          <div className="space-y-6 xl:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-extrabold text-sm shadow-sm">
                G1
              </span>
              <span className="font-extrabold text-lg tracking-tight text-foreground">
                GraphOne
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              The intelligence layer for the AI economy. Track funding rounds, investor networks, and trending products in real-time.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">LinkedIn</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">X (Twitter)</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">GitHub</a>
            </div>
          </div>

          {/* Links Grid */}
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0 md:grid-cols-3">
            <div>
              <h3 className="text-sm font-bold tracking-wider text-foreground uppercase">Platform</h3>
              <ul className="mt-4 space-y-2">
                {platformLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-wider text-foreground uppercase">Resources</h3>
              <ul className="mt-4 space-y-2">
                {resourceLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h3 className="text-sm font-bold tracking-wider text-foreground uppercase">Stay Updated</h3>
              <p className="mt-4 text-sm text-muted-foreground">
                Get the latest investor insights and AI capital flows delivered to your inbox.
              </p>
              <form className="mt-4 flex max-w-md items-center" onSubmit={(e) => e.preventDefault()}>
                <div className="relative w-full">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                  </span>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full h-10 rounded-full bg-background border border-border pl-10 pr-12 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                    required
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-all"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-border/50 pt-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} GraphOne, Inc. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground mt-2 md:mt-0">
            Designed for institutional-grade intelligence in the AI economy.
          </p>
        </div>
      </div>
    </footer>
  );
}
