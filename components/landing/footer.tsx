import { Calendar, Twitter, Linkedin, Instagram } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <span className="text-white font-bold text-xl">CoParent</span>
            </div>
            <p className="text-sm text-slate-400">
              Simplifiez votre garde alternée avec un planning partagé intelligent.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-violet-600 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-violet-600 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-violet-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Produit</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#features" className="hover:text-violet-400 transition-colors">Fonctionnalités</a></li>
              <li><a href="#pricing" className="hover:text-violet-400 transition-colors">Tarifs</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Roadmap</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Entreprise</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-violet-400 transition-colors">À propos</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Carrières</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Légal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-violet-400 transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Conditions</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Cookies</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Licences</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-400">
          <p>© 2025 CoParent. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

