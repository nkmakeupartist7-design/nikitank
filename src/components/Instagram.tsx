import { INSTAGRAM_POSTS, getDriveUrl, getThumbnailUrl } from '../data';
import { Instagram, ExternalLink } from 'lucide-react';

export default function InstagramFeed() {
  return (
    <section className="py-20 bg-nude-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-nude-400 font-medium">Stay Updated</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-nude-950 mt-1 flex items-center justify-center gap-2">
            <Instagram className="w-5 h-5 text-goldAccent" />
            @nk_professional_makeupartist
          </h2>
          <p className="text-xs text-nude-800 font-light mt-2">
            Follow our daily transformations, behind-the-scenes reels, and luxury tips directly on Instagram.
          </p>
        </div>

        {/* Instagram Post Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {INSTAGRAM_POSTS.map((post) => {
            const imgUrl = getDriveUrl(post.imageSrc);
            const thumbUrl = getThumbnailUrl(post.imageSrc);

            return (
              <a 
                key={post.id}
                href={post.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group relative aspect-square overflow-hidden rounded-2xl bg-nude-200 block shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src={imgUrl} 
                  alt="NK Makeup Instagram post preview"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src !== thumbUrl) {
                      target.src = thumbUrl;
                    }
                  }}
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-nude-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
                  <Instagram className="w-6 h-6 text-white mb-2 scale-90 group-hover:scale-100 transition-transform" />
                  <span className="text-xs text-white uppercase tracking-widest font-semibold flex items-center gap-1">
                    View Post
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Call to Action Button */}
        <div className="text-center">
          <a 
            href="https://www.instagram.com/nk_professional_makeupartist/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-transparent border border-nude-950 text-nude-950 hover:bg-nude-950 hover:text-white transition-all px-8 py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase"
          >
            <Instagram className="w-4 h-4 fill-current" />
            Follow @nk_professional_makeupartist
          </a>
        </div>

      </div>
    </section>
  );
}
