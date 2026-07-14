import { Sparkles, Award, Star, Compass } from 'lucide-react';

export default function Metrics() {
  const STATS = [
    { value: '350+', label: 'Beautiful Brides', icon: Sparkles },
    { value: '6+', label: 'Years Active', icon: Award },
    { value: '100%', label: 'Premium Brands Only', icon: Star },
    { value: '6', label: 'Cities Served Daily', icon: Compass }
  ];

  return (
    <section className="bg-nude-100 py-16 sm:py-20 border-y border-nude-200/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="flex flex-col items-center justify-center group">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-nude-950 mb-3 shadow-xs group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 text-goldAccent" />
                </div>
                <span className="font-serif text-4xl sm:text-5xl font-light text-nude-950 block tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-nude-800 block mt-2 font-medium">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
