import React from 'react';
import Navbar from '@/components/Navbar';
import BannerCarousel from '@/components/BannerCarousel';
import EventsCarousel from '@/components/EventsCarousel';
import PastEventsSection from '@/components/PastEventsSection';
import AboutISCCM from '@/components/AboutISCCM';
import MembershipSection from '@/components/MembershipSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import QuickContactForm from '@/components/QuickContactForm';
import Footer from '@/components/Footer';
import WebinarRecordingPopup from '@/components/WebinarRecordingPopup';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="w-full overflow-hidden">
        <BannerCarousel />
      </div>

      <EventsCarousel />

      <PastEventsSection />

      <div className="px-4 sm:px-6 lg:px-8">
        <AboutISCCM />
      </div>
      
      <div className="px-4 sm:px-6 lg:px-8">
        <MembershipSection />
        <TestimonialsSection />
      </div>
      <QuickContactForm />
      <Footer />
      <WebinarRecordingPopup autoOpen />
    </div>
  );
};

export default HomePage;