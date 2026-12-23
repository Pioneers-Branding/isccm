import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageBanner from '@/components/PageBanner';
import { EventGallery, ImageLightbox, WorkshopList } from '@/components/dccs/DCCS2026Sections';

// DCCS 2026 workshop photos and details. Same content as on the DCCS 2026 page;
// edit it in src/data/dccs2026Workshops.tsx.
const DCCSWorkshopPage = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50/30">
      <Navbar />

      <PageBanner
        title="DCCS Workshop"
        subtitle="Hands-on pre-conference workshops of the 21st Delhi Critical Care Symposium"
        badgeText="DCCS 2026"
        showContactButton={false} />

      <EventGallery onImageClick={setSelectedImage} />

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <WorkshopList onImageClick={setSelectedImage} />
        </div>
      </section>

      <ImageLightbox image={selectedImage} onClose={() => setSelectedImage(null)} />

      <Footer />
    </div>);

};

export default DCCSWorkshopPage;
