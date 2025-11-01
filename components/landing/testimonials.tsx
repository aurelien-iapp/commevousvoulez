import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sophie Martin",
    role: "Maman de 2 enfants",
    content: "Enfin une solution qui fonctionne ! Plus de malentendus avec mon ex sur qui emmène qui au foot. Tout est clair et synchronisé.",
    rating: 5,
    image: "from-violet-400 to-purple-400"
  },
  {
    name: "Thomas Dubois",
    role: "Papa de 3 enfants",
    content: "J'étais sceptique au début, mais c'est devenu indispensable. Je n'oublie plus jamais un rendez-vous et la communication est apaisée.",
    rating: 5,
    image: "from-blue-400 to-cyan-400"
  },
  {
    name: "Marie Lefebvre",
    role: "Maman d'une fille",
    content: "Simple, efficace et ça fait gagner un temps fou. J'aurais aimé avoir ça dès le début de la garde alternée !",
    rating: 5,
    image: "from-pink-400 to-rose-400"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-violet-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="mb-4">
            Ce que disent les{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              parents séparés
            </span>
          </h2>
          <p className="text-slate-600">
            Plus de 2,500 parents utilisent déjà notre solution au quotidien
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg border border-violet-100 hover:shadow-xl transition-shadow"
            >
              <div className="flex gap-1 mb-4 text-yellow-500">
                {Array.from({ length: testimonial.rating }, (_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              
              <p className="text-slate-700 mb-6 italic">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.image}`}></div>
                <div>
                  <p className="text-slate-900 font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

