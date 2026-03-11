export default function About() {
  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold mb-8 bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">About Us</h1>
        <p className="text-xl text-gray-600 leading-relaxed mb-12">
          Fashion Ware represents the intersection of modern aesthetics and timeless quality. Our curated collections are designed for the forward-thinking individual.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {[{title: "Quality", icon: "⭐"}, {title: "Sustainability", icon: "🌿"}, {title: "Innovation", icon: "🚀"}].map(feat => (
            <div key={feat.title} className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="text-4xl mb-4">{feat.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feat.title}</h3>
              <p className="text-gray-500">We believe in products that stand the test of time.</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}