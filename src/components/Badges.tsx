import { Sparkles, Calendar, ShieldCheck, Heart, MapPin, Smile } from 'lucide-react';

export default function Badges() {
  const BADGES = [
    { label: 'Bridal Special', icon: Sparkles, color: 'text-nude-950' },
    { label: 'Engagement Glam', icon: Calendar, color: 'text-nude-950' },
    { label: 'Party Elegance', icon: Heart, color: 'text-nude-950' },
    { label: 'Reception Chic', icon: Smile, color: 'text-nude-950' },
    { label: 'Editorial/Photoshoots', icon: ShieldCheck, color: 'text-nude-950' },
    { label: 'At-Home Service', icon: MapPin, color: 'text-goldAccent font-semibold' }
  ];

  return (
    <section className="bg-white py-6 border-b border-nude-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-y-4 gap-x-2 text-center items-center justify-center division-lines">
          {BADGES.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div 
                key={idx} 
                className="flex flex-col sm:flex-row items-center justify-center gap-2 border-r border-nude-100/50 last:border-r-0 md:h-12 px-2 hover:scale-102 transition-transform duration-300"
              >
                <Icon className={`w-4 h-4 ${idx === 5 ? 'text-goldAccent animate-bounce' : 'text-nude-400'}`} />
                <span className={`text-[11px] sm:text-xs uppercase tracking-wider ${badge.color}`}>
                  {badge.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
