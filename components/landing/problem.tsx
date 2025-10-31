import { MessageSquare, Clock, AlertCircle } from "lucide-react";
import Image from "next/image";

export function Problem() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-violet-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-rose-400 to-orange-400 rounded-3xl blur-2xl opacity-20"></div>
              <div className="relative rounded-2xl shadow-2xl w-full h-[400px] bg-gradient-to-br from-rose-100 to-orange-100"></div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <p className="text-violet-600 uppercase tracking-wider text-sm mb-4">Le problème</p>
              <h2 className="mb-6">
                La garde alternée ne devrait pas être un{" "}
                <span className="bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                  casse-tête quotidien
                </span>
              </h2>
            </div>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h4 className="mb-2">Messages sans fin</h4>
                  <p className="text-slate-600">
                    Des dizaines de SMS et d'appels pour chaque changement d'activité ou d'horaire. La communication devient épuisante.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h4 className="mb-2">Rendez-vous oubliés</h4>
                  <p className="text-slate-600">
                    Vous n'étiez pas au courant de l'entraînement de foot ? C'est pourtant votre week-end de garde...
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="mb-2">Conflits inutiles</h4>
                  <p className="text-slate-600">
                    Des malentendus qui créent des tensions alors que tout le monde veut juste le meilleur pour les enfants.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="pt-4">
              <p className="text-slate-700 italic">
                "Il doit y avoir une meilleure façon de s'organiser..."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

