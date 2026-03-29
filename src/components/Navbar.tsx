"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks } from "@/data/navigation";
import { CigaleLogo } from "@/components/ui/CigaleLogo";

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-primary/10">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-20 h-20 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="text-primary">
                        <CigaleLogo className="size-8" />
                    </div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-primary">
                        La Cigale
                    </h2>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-slate-700 dark:text-slate-200 hover:text-primary transition-colors font-medium"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <Link
                        href="#reserver"
                        className="hidden md:block bg-primary text-white px-6 py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-all shadow-md active:scale-95"
                    >
                        Réserver une table
                    </Link>
                    <button
                        aria-label="Rechercher"
                        className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                    >
                        <span className="material-symbols-outlined">search</span>
                    </button>
                    {/* Mobile menu toggle */}
                    <button
                        aria-label="Menu"
                        className="md:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        <span className="material-symbols-outlined">
                            {mobileOpen ? "close" : "menu"}
                        </span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-background-dark px-6 py-4 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-slate-700 dark:text-slate-200 hover:text-primary transition-colors font-medium py-2"
                            onClick={() => setMobileOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="#reserver"
                        className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold text-center hover:bg-primary/90 transition-all"
                        onClick={() => setMobileOpen(false)}
                    >
                        Réserver une table
                    </Link>
                </div>
            )}
        </header>
    );
}
