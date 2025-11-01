"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 pt-20 pb-32">
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">Simplifiez la garde alternée</span>
            </div>
            
            <h1 className="bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Un planning partagé qui simplifie la vie des parents séparés
            </h1>
            
            <p className="text-slate-600 max-w-xl">
              Coordonnez facilement les activités de vos enfants et les disponibilités de chaque parent. Fini les conflits d'agenda et les messages sans fin.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white px-8 py-6 shadow-lg shadow-violet-500/30" asChild>
                <Link href="/signup">
                  Commencer gratuitement
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-violet-200 hover:bg-violet-50 px-8 py-6">
                Voir la démo
              </Button>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-purple-400 border-2 border-white"></div>
                ))}
              </div>
              <div>
                <p className="text-slate-900 font-semibold">Rejoint par 2,500+ parents séparés</p>
                <div className="flex items-center gap-1 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i}>★</span>
                  ))}
                  <span className="text-slate-600 ml-2">4.9/5</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl blur-2xl opacity-20"></div>
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-violet-100">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div className="flex items-center gap-3">
                    <button className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 hover:text-violet-600 transition-colors">
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <h3>Janvier 2025</h3>
                    <button className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 hover:text-violet-600 transition-colors">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded bg-violet-100"></div>
                    <div className="w-8 h-8 rounded bg-purple-100"></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-7 gap-2 text-center text-sm text-slate-500">
                  {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day) => (
                    <div key={day}>{day}</div>
                  ))}
                </div>
                
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: 35 }, (_, i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded-lg flex items-center justify-center text-sm ${
                        i % 7 === 2 || i % 7 === 5
                          ? 'bg-gradient-to-br from-violet-100 to-purple-100 text-violet-700'
                          : i > 5 && i < 30
                          ? 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                          : 'text-slate-300'
                      }`}
                    >
                      {i > 5 && i < 30 ? i - 5 : ''}
                    </div>
                  ))}
                </div>
                
                <div className="space-y-3 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-3 p-3 bg-violet-50 rounded-lg">
                    <div className="w-2 h-2 rounded-full bg-violet-500"></div>
                    <div className="flex-1">
                      <p className="text-sm text-slate-900">Football - Emma</p>
                      <p className="text-xs text-slate-500">Mer 15:00 - 16:30</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                    <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                    <div className="flex-1">
                      <p className="text-sm text-slate-900">Danse - Lucas</p>
                      <p className="text-xs text-slate-500">Sam 10:00 - 11:00</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

