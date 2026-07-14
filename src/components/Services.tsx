import { SERVICE_ITEMS, getDriveUrl, getThumbnailUrl } from '../data';
import { Sparkles, CheckCircle2, MapPin } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-nude-400 font-medium">Exceptional Services</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-nude-950 mt-2 luxury-line">
            Signature Services & Pricing
          </h2>
          <p className="text-sm text-nude-800 font-light mt-4">
            Transparent customized pricing models optimized for long-lasting, luxury makeovers.
          </p>
        </div>

        {/* Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICE_ITEMS.map((service) => {
            const displayUrl = getDriveUrl(service.imageSrc);
            const thumbUrl = getThumbnailUrl(service.imageSrc);

            return (
              <div 
                key={service.id}
                className="bg-nude-50 rounded-2xl overflow-hidden border border-nude-100 flex flex-col h-full hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="h-64 overflow-hidden relative group">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src={displayUrl} 
                    alt={service.title}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (target.src !== thumbUrl) {
                        target.src = thumbUrl;
                      }
                    }}
                  />
                  {service.isPopular && (
                    <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-semibold tracking-wider text-nude-950 uppercase shadow-xs flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-goldAccent" />
                      Best Seller
                    </span>
                  )}
                  {service.isPremium && (
                    <span className="absolute top-4 right-4 bg-nude-950 text-white px-3 py-1.5 rounded-full text-[10px] font-semibold tracking-wider uppercase shadow-xs">
                      Premium Look
                    </span>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-serif text-2xl text-nude-950 mb-2 font-medium">
                    {service.title}
                  </h3>
                  <p className="text-xs text-nude-800 font-light flex-grow leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="mt-6 pt-6 border-t border-nude-100 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-nude-400 block">Starting From</span>
                      <span className="font-serif text-xl sm:text-2xl font-semibold text-nude-950">
                        {service.price}
                      </span>
                    </div>
                    <a 
                      href="#booking" 
                      className="bg-nude-950 text-white text-[10px] font-semibold tracking-widest uppercase py-3 px-5 rounded-full hover:bg-goldAccent transition-all duration-300"
                    >
                      Book Now
                    </a>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Service Card 8: Special Premium Home Packages Details Card */}
          <div className="bg-nude-950 text-white rounded-2xl p-8 flex flex-col justify-between h-full md:col-span-2 lg:col-span-2 hover:shadow-xl transition-all duration-300 border border-nude-800">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-goldAccent font-semibold block mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-goldAccent animate-pulse" />
                Exclusive At-Home Care
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-light mb-4 text-white">
                Elite Premium Home Service Packages
              </h3>
              <p className="text-xs sm:text-sm text-nude-200 font-light leading-relaxed mb-6">
                Skip the chaotic rush of crowded traditional makeup studios. Nikita transports the entire luxurious salon experience directly to your home venue or hotel room anywhere in Satara, Karad, Sangli, Kolhapur, Pune, and Mumbai. Equipped with supreme, certified organic skin sanitization tools, international skin prep serums, and studio-grade portable ring-lighting.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="flex items-center gap-2 text-xs text-nude-100 font-light">
                  <CheckCircle2 className="w-3.5 h-3.5 text-goldAccent shrink-0" />
                  Premium Sanitation & Sterilized Brushes
                </div>
                <div className="flex items-center gap-2 text-xs text-nude-100 font-light">
                  <CheckCircle2 className="w-3.5 h-3.5 text-goldAccent shrink-0" />
                  Dupatta / Saree Draping & Jewelry Setting
                </div>
                <div className="flex items-center gap-2 text-xs text-nude-100 font-light">
                  <CheckCircle2 className="w-3.5 h-3.5 text-goldAccent shrink-0" />
                  High-End Global Cosmetics (MAC, Huda, NARS)
                </div>
                <div className="flex items-center gap-2 text-xs text-nude-100 font-light">
                  <CheckCircle2 className="w-3.5 h-3.5 text-goldAccent shrink-0" />
                  Covers Side Styling for Family Members
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-nude-300 block">Travel Coverage Fees</span>
                <span className="text-xs text-white font-medium">Included in customized event packages*</span>
              </div>
              <a 
                href="#booking" 
                className="text-center bg-white text-nude-950 text-xs font-semibold tracking-widest uppercase py-3.5 px-6 rounded-full hover:bg-goldAccent hover:text-nude-950 transition-all duration-300"
              >
                Book Custom Package
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
