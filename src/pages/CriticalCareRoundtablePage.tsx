import React from 'react';
import { Calendar, ExternalLink, Mic, UserCheck, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageBanner from '@/components/PageBanner';
import { drivePreviewUrl, driveViewUrl, roundtableWebinars } from '@/data/roundtableWebinars';

const CriticalCareRoundtablePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />

      <PageBanner
        title="Critical Care Roundtable"
        subtitle="Webinar Series"
        badgeText="Webinar Recordings" />

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-12">
          {roundtableWebinars.map((webinar) => (
            <article key={webinar.id} className="overflow-hidden rounded-2xl bg-white shadow-xl">
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={drivePreviewUrl(webinar.driveFileId)}
                  title={`${webinar.title}: ${webinar.topic} (recording)`}
                  className="h-full w-full border-0"
                  loading="lazy"
                  allow="autoplay; fullscreen"
                  allowFullScreen />
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-wide text-[#BA0A1E]">{webinar.title}</p>
                <h2 className="mt-1 text-2xl font-bold text-[#035D8E] sm:text-3xl">Topic: {webinar.topic}</h2>

                <ul className="mt-5 grid gap-3 text-gray-700 md:grid-cols-2">
                  <li className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#BA0A1E]" aria-hidden="true" />
                    <span><strong>Date:</strong> {webinar.date}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mic className="mt-0.5 h-5 w-5 shrink-0 text-[#BA0A1E]" aria-hidden="true" />
                    <span><strong>Speaker:</strong> {webinar.speaker}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#BA0A1E]" aria-hidden="true" />
                    <span><strong>Moderator:</strong> {webinar.moderator}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#BA0A1E]" aria-hidden="true" />
                    <span><strong>Panellists:</strong> {webinar.panellists}</span>
                  </li>
                </ul>

                <a
                  href={driveViewUrl(webinar.driveFileId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#035D8E] hover:text-[#BA0A1E] hover:underline">
                  Video not playing? Open it in Google Drive
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CriticalCareRoundtablePage;
