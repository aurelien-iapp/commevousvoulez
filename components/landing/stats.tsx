const stats = [
  {
    value: "2,500+",
    label: "Parents séparés actifs",
    gradient: "from-violet-600 to-purple-600"
  },
  {
    value: "15,000+",
    label: "Activités planifiées/mois",
    gradient: "from-purple-600 to-pink-600"
  },
  {
    value: "98%",
    label: "Taux de satisfaction",
    gradient: "from-pink-600 to-rose-600"
  },
  {
    value: "3h",
    label: "Économisées par semaine",
    gradient: "from-rose-600 to-orange-600"
  }
];

export function Stats() {
  return (
    <section className="py-20 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl font-bold mb-3 text-white">
                {stat.value}
              </div>
              <p className="text-violet-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

