import { PhoneCall, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  const CONTACT_CARDS = [
    {
      title: 'Phone / WhatsApp',
      value: '+91 96994 59863',
      subtext: 'Open for voice consults & booking updates.',
      href: 'tel:+919699459863',
      icon: PhoneCall
    },
    {
      title: 'Main Studio Hub',
      value: 'Karad, Satara',
      subtext: 'Maharashtra, India (At-home services across cities)',
      href: '#booking',
      icon: MapPin
    },
    {
      title: 'Contact Hours',
      value: '8:00 AM – 8:00 PM',
      subtext: 'Monday to Sunday (Indian Standard Time)',
      href: '',
      icon: Clock
    }
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {CONTACT_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const CardContent = (
              <div className="p-8 rounded-2xl bg-nude-50 border border-nude-100 flex flex-col items-center md:items-start group hover:border-goldAccent/50 hover:bg-nude-50/80 transition-all duration-300 h-full">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-nude-950 mb-4 shadow-2xs group-hover:bg-goldAccent group-hover:text-white transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs uppercase tracking-widest text-nude-400 block mb-2 font-bold">
                  {card.title}
                </span>
                
                {card.href ? (
                  <a 
                    href={card.href} 
                    className="font-serif text-2xl text-nude-950 hover:text-goldAccent transition-colors font-medium"
                  >
                    {card.value}
                  </a>
                ) : (
                  <span className="font-serif text-2xl text-nude-950 font-medium">
                    {card.value}
                  </span>
                )}
                
                <p className="text-xs text-nude-400 mt-2 font-light">
                  {card.subtext}
                </p>
              </div>
            );

            return (
              <div key={idx}>
                {CardContent}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
