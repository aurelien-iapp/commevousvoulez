"use client";

import { Button } from "@/components/ui/button";
import { Calendar, Menu } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-violet-100 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent font-bold text-xl">
              CoParent
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-700 hover:text-violet-600 transition-colors">
              Fonctionnalités
            </a>
            <a href="#solution" className="text-slate-700 hover:text-violet-600 transition-colors">
              Solution
            </a>
            <a href="#testimonials" className="text-slate-700 hover:text-violet-600 transition-colors">
              Témoignages
            </a>
            <a href="#pricing" className="text-slate-700 hover:text-violet-600 transition-colors">
              Tarifs
            </a>
          </nav>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:inline-flex text-slate-700 hover:text-violet-600" asChild>
              <Link href="/login">Connexion</Link>
            </Button>
            <Button className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white" asChild>
              <Link href="/signup">Commencer</Link>
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

