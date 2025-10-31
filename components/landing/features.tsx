import { Calendar, Bell, Users, Smartphone, Shield, Zap } from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Planning synchronisé",
    description: "Un calendrier unique partagé entre les deux parents, toujours à jour en temps réel.",
    gradient: "from-violet-500 to-purple-500"
  },
  {
    icon: Bell,
    title: "Notifications intelligentes",
    description: "Recevez des rappels automatiques pour les activités et les changements de planning.",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Users,
    title: "Multi-enfants",
    description: "Gérez facilement les emplois du temps de tous vos enfants depuis une seule interface.",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    icon: Smartphone,
    title: "Mobile-first",
    description: "Accédez à votre planning n'importe où, n'importe quand, depuis votre smartphone.",
    gradient: "from-violet-500 to-indigo-500"
  },
  {
    icon: Shield,
    title: "Sécurisé & privé",
    description: "Vos données familiales sont cryptées et protégées. Confidentialité garantie.",
    gradient: "from-indigo-500 to-blue-500"
  },
  {
    icon: Zap,
    title: "Simple & rapide",
    description: "Ajoutez une activité en quelques secondes. Interface intuitive, zéro courbe d'apprentissage.",
    gradient: "from-blue-500 to-cyan-500"
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="mb-4">
            Tout ce dont vous avez besoin pour une{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              garde alternée sereine
            </span>
          </h2>
          <p className="text-slate-600">
            Des fonctionnalités pensées pour les familles modernes qui veulent se concentrer sur l'essentiel : le bien-être de leurs enfants.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-slate-200 hover:border-violet-200 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-slate-50"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} p-3 mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-full h-full text-white" />
              </div>
              
              <h3 className="mb-3">{feature.title}</h3>
              
              <p className="text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

