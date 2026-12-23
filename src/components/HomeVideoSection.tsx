import React, { useRef, useState } from 'react';
import { Sparkles, ExternalLink, Calendar, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const HomeVideoSection: React.FC = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-14 sm:py-16 bg-gradient-to-b from-slate-900 via-[#032b42] to-slate-900 text-white relative overflow-hidden" id="featured-video">
      {/* Background glow effects */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#035D8E]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#BA0A1E]/25 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-1.5 rounded-full mb-4 shadow-inner">
            <Sparkles className="w-4 h-4 text-[#BA0A1E]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-blue-200">
              Event Spotlight
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-white via-blue-100 to-red-200 bg-clip-text text-transparent">
            21st DCCS 2026 Teaser & Highlights
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] mx-auto mb-5 rounded-full" />
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            Get an exclusive preview of the 21st Delhi Critical Care Symposium, special highlight sessions including{' '}
            <span className="text-amber-300 font-semibold">सच का सामना</span> and{' '}
            <span className="text-pink-300 font-semibold">Starlight Soiree</span>, and hands-on pre-conference workshops.
          </p>
        </div>

        {/* Video Card Container */}
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/20 bg-black/80 backdrop-blur-sm group">
            <video
              ref={videoRef}
              src="/WhatsApp Video 2026-11-11 at 8.46.00 PM.mp4"
              controls
              playsInline
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-auto aspect-video max-h-[540px] object-contain bg-black mx-auto"
            />
          </div>

          {/* Quick info & call to action below video */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 backdrop-blur-md">
            <div className="flex items-center gap-3 text-left">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#BA0A1E] to-[#035D8E] flex items-center justify-center shrink-0 shadow-lg">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-white text-base sm:text-lg">
                  21st Delhi Critical Care Symposium 2026
                </h4>
                <p className="text-sm text-gray-300">
                  13th - 15th November 2026 • The Stein Auditorium, IHC, New Delhi
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Button
                onClick={() => window.open('https://in.eregnow.com/ticketing/register/dccs2026', '_blank')}
                className="flex-1 sm:flex-initial bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] hover:from-[#035D8E] hover:to-[#BA0A1E] text-white font-semibold px-6 py-2.5 shadow-lg transition-all duration-300"
              >
                Register Now
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/events')}
                className="flex-1 sm:flex-initial border-white/30 bg-transparent text-white hover:bg-white hover:text-[#035D8E] font-semibold px-5 py-2.5 transition-all"
              >
                View Events
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeVideoSection;

