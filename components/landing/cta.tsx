"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

export function CTA() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 p-12 md:p-16 text-center">
          <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.5))]"></div>
          
          <div className="relative z-10 space-y-8">
            <h2 className="text-white">
              Prêt à simplifier votre garde alternée ?
            </h2>
            
            <p className="text-violet-100 text-xl max-w-2xl mx-auto">
              Rejoignez des milliers de parents qui ont déjà transformé leur organisation familiale
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-violet-600 hover:bg-violet-50 px-8 py-6 shadow-lg" asChild>
                <Link href="/signup">
                  Commencer gratuitement
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8 py-6">
                Planifier une démo
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-6 text-white/90 text-sm">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                <span>Gratuit pendant 14 jours</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                <span>Aucune carte requise</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                <span>Annulation à tout moment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

