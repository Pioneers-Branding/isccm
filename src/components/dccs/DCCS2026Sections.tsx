// DCCS 2026 sections shared by the DCCS 2026 page and the DCCS Workshop page.
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { BookOpen, Calendar, Camera, Clock, FileText, MapPin, ZoomIn } from 'lucide-react';
import { dccs2026GalleryImages, dccs2026Workshops } from '@/data/dccs2026Workshops';

interface ImageClickProps {
  onImageClick: (url: string) => void;
}

/** "Event Gallery" section: conference and workshop photos. */
export const EventGallery = ({ onImageClick }: ImageClickProps) =>
<section className="py-8 px-4 sm:px-6 lg:px-8 bg-white/40">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center justify-center gap-2.5">
          <Camera className="text-[#BA0A1E]" />
          Event Gallery
        </h3>
        <p className="text-gray-600 text-sm mt-1">
          Glimpses from the main conference at India Habitat Centre and the 5 hands-on workshops
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {dccs2026GalleryImages.map((img, index) =>
      <Card
        key={index}
        className="overflow-hidden group cursor-pointer border border-gray-100 hover:border-[#BA0A1E]/30 shadow-md hover:shadow-xl transition-all duration-300"
        onClick={() => onImageClick(img.url)}>
            <div className="relative overflow-hidden h-60 bg-gray-900">
              <img
            src={img.url}
            alt={img.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <p className="text-sm font-bold truncate drop-shadow">{img.title}</p>
                <p className="text-xs text-white/80 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#BA0A1E]" />
                  <span className="truncate">{img.location}</span>
                </p>
              </div>
              <Badge className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-xs">
                {img.date}
              </Badge>
            </div>
          </Card>
      )}
      </div>
    </div>
  </section>;


/** The 5 pre-conference workshops: intro box with brochure link, then one card per workshop. */
export const WorkshopList = ({ onImageClick }: ImageClickProps) =>
<div className="space-y-6">
    <div className="bg-red-50/50 border border-red-200/60 rounded-2xl p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <Badge className="bg-[#BA0A1E] text-white mb-2">Workshop dates- 13 nov 2026</Badge>
          <h4 className="text-xl font-bold text-gray-900">
            5 Pre-Conference Hands-on Workshops
          </h4>
          <p className="text-sm text-gray-600 mt-1">
            Conducted across leading hospital institutes in Delhi, Noida and Greater Noida.
          </p>
        </div>
        <Button
        variant="outline"
        onClick={() => window.open("/Workshop's.pdf", "_blank")}
        className="border-[#BA0A1E] text-[#BA0A1E] hover:bg-[#BA0A1E] hover:text-white shrink-0">
          <FileText className="w-4 h-4 mr-2" />
          Workshop Brochure PDF
        </Button>
      </div>
    </div>

    <div className="grid gap-6">
      {dccs2026Workshops.map((ws) =>
    <Card key={ws.id} className="border-2 border-gray-100 hover:border-[#BA0A1E]/30 transition-all duration-300 overflow-hidden shadow-md bg-white">
          <div className="lg:flex">
            <div className="lg:w-4/12 relative bg-gray-900 cursor-pointer group"
        onClick={() => onImageClick(ws.image)}>
              <img
            src={ws.image}
            alt={ws.title}
            className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-500" />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-medium">
                <ZoomIn className="w-6 h-6" />
                <span>View Photo</span>
              </div>
            </div>

            <div className="lg:w-8/12 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-2 bg-gradient-to-r from-[#BA0A1E]/10 to-[#035D8E]/10 rounded-lg">
                    {ws.icon}
                  </div>
                  <Badge className="bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] text-white">
                    {ws.date}
                  </Badge>
                </div>

                <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                  {ws.title}
                </CardTitle>

                <p className="text-sm text-gray-700 font-medium bg-red-50/70 p-2.5 rounded-lg border-l-4 border-[#BA0A1E] mb-4">
                  {ws.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-3 text-sm text-gray-600 mb-4 bg-gray-50/70 p-3 rounded-xl border border-gray-100">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-[#BA0A1E]" />
                    <span>{ws.date}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2 text-[#035D8E]" />
                    <span>{ws.time}</span>
                  </div>
                  <div className="flex items-start sm:col-span-2">
                    <MapPin className="h-4 w-4 mr-2 text-[#BA0A1E] shrink-0 mt-0.5" />
                    <span className="font-medium text-gray-800">{ws.venue}</span>
                  </div>
                </div>

                <div>
                  <h5 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 flex items-center">
                    <BookOpen className="h-3.5 w-3.5 mr-1.5 text-[#BA0A1E]" />
                    Key Topics & Stations
                  </h5>
                  <div className="grid sm:grid-cols-2 gap-1.5">
                    {ws.topics.map((t, i) =>
                <div key={i} className="text-xs text-gray-700 flex items-start">
                        <div className="w-1.5 h-1.5 bg-[#BA0A1E] rounded-full mt-1.5 mr-2 shrink-0"></div>
                        <span>{t}</span>
                      </div>
                )}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-gray-100 flex justify-end">
                <Button
              variant="outline"
              size="sm"
              onClick={() => onImageClick(ws.image)}
              className="border-[#BA0A1E] text-[#BA0A1E] hover:bg-[#BA0A1E] hover:text-white">
                  <ZoomIn className="w-4 h-4 mr-1.5" />
                  View Event Photo
                </Button>
              </div>
            </div>
          </div>
        </Card>
    )}
    </div>
  </div>;


/** Full-screen photo viewer opened by the gallery and workshop cards. */
export const ImageLightbox = ({ image, onClose }: {image: string | null;onClose: () => void;}) =>
<Dialog open={!!image} onOpenChange={(open) => !open && onClose()}>
    <DialogContent className="max-w-4xl p-2 bg-black/90 border-0">
      {image &&
    <div className="relative flex items-center justify-center p-2">
          <img
        src={image}
        alt="Enlarged Event Image"
        className="max-h-[85vh] w-auto max-w-full object-contain rounded-lg shadow-2xl" />

        </div>
    }
    </DialogContent>
  </Dialog>;
