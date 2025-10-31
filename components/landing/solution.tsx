import { Check } from "lucide-react";

const benefits = [
  "Visibilité complète sur les activités de vos enfants",
  "Coordination automatique entre les deux parents",
  "Rappels intelligents pour ne rien oublier",
  "Historique complet de toutes les activités",
  "Gestion des indisponibilités en un clic",
  "Zéro conflit d'agenda"
];

export function Solution() {
  return (
    <section id="solution" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <p className="text-violet-600 uppercase tracking-wider text-sm mb-4">La solution</p>
              <h2 className="mb-6">
                Un espace unique où{" "}
                <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                  tout est centralisé
                </span>
              </h2>
              <p className="text-slate-600">
                Imaginez un planning partagé où chaque parent peut voir en temps réel les activités des enfants, ajouter de nouveaux événements et signaler ses indisponibilités. Plus de confusion, plus de malentendu.
              </p>
            </div>
            
            <div className="grid gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-slate-700">{benefit}</p>
                </div>
              ))}
            </div>
            
            <div className="p-6 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl border border-violet-200">
              <p className="text-slate-700">
                <span className="text-violet-700 font-semibold">💡 Résultat :</span> Vous gagnez en moyenne{" "}
                <span className="text-violet-700 font-semibold">3 heures par semaine</span> en communication et organisation, et vous évitez les conflits inutiles.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl blur-2xl opacity-20"></div>
            <div className="relative rounded-2xl shadow-2xl w-full h-[500px] bg-gradient-to-br from-violet-100 to-purple-100"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

