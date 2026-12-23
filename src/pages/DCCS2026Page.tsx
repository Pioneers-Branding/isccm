import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Calendar,
  MapPin,
  Users,
  Phone,
  Mail,
  BookOpen,
  Trophy,
  FileText,
  ExternalLink,
  ZoomIn,
  Sparkles,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageBanner from '@/components/PageBanner';
import { executiveCommittee } from '@/data/executiveCommittee';
import { EventGallery, ImageLightbox, WorkshopList } from '@/components/dccs/DCCS2026Sections';

const DCCS2026Page = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Same list and order as the Executive Committee page (src/data/executiveCommittee.ts)
  const committeeMembers = executiveCommittee;

  const highlights = [
    "Plenary Sessions & International Faculty Keynote Lectures",
    "Signature Session: 'सच का सामना' – Courtroom-style academic debate scripted by Dr Anup Agarwal",
    "Cultural Celebration: 'Starlight Soiree' with live dance, contortion duo & Bollywood mashup",
    "Grand Finale of 'Brain Tussle' DCCS 2026 Quiz Competition",
    "DCCS 2026 Souvenir Launch & Dignitary Felicitation",
    "Five Specialized Hands-on Pre-Conference Workshops (13th November 2026)",
    "Competitive Free Paper & E-Poster Presentations",
    "Presidential Banquet & Gala Networking Dinner",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50/30">
      <Navbar />

      {/* Hero Section */}
      <PageBanner
        title="21st Delhi Critical Care Symposium"
        subtitle="Critical Care Redefined: Evidence, Expertise, Excellence"
        badgeText="DCCS 2026"
        showContactButton={false}
      />

      {/* Main Conference Spotlight Card */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-red-50 via-white to-blue-50 border-2 border-red-200/80 rounded-3xl p-6 sm:p-10 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#BA0A1E]/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 relative group cursor-pointer overflow-hidden rounded-2xl shadow-xl"
                onClick={() => setSelectedImage('/WhatsApp Image 2026-11-18 at 8.37.30 PM.jpeg')}>
                <img
                  src="/WhatsApp Image 2026-11-18 at 8.37.30 PM.jpeg"
                  alt="DCCS 2026 Main Conference"
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-medium">
                  <ZoomIn className="w-6 h-6" />
                  <span>Click to enlarge picture</span>
                </div>
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-[#035D8E] text-white">DCCS 2026</Badge>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Flagship Annual Conference</span>
                </div>

                <div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                    DCCS 2026
                  </h2>
                  <p className="text-base text-gray-600 mt-1 font-medium">
                    21st Delhi Critical Care Symposium | Hosted by SCCM Delhi-Noida
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">LOCATION</p>
                    <p className="text-base font-bold text-gray-900 flex items-center mt-1">
                      <MapPin className="w-4 h-4 mr-1.5 text-[#BA0A1E] shrink-0" />
                      INDIA HABITAT CENTRE, NEW DELHI
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">The Stein Auditorium, Lodhi Road</p>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">DATES</p>
                    <p className="text-base font-bold text-gray-900 flex items-center mt-1">
                      <Calendar className="w-4 h-4 mr-1.5 text-[#035D8E] shrink-0" />
                      14-15 NOVEMBER
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">Workshops: 13 Nov 2026</p>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  The Delhi Critical Care Symposium gathered healthcare professionals, intensivists, fellows, and nurses from across India. Featuring groundbreaking scientific updates, live debates, hands-on workstations, and the release of the official Souvenir.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="/DCCS 2026 Scientific Program.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#035D8E] text-white hover:bg-[#024a73] px-4 py-2 rounded-xl text-sm font-semibold transition-colors shadow">
                    <FileText className="w-4 h-4" />
                    <span>Scientific Program PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="/Annoncement Brochure DCCS 2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white border border-[#BA0A1E] text-[#BA0A1E] hover:bg-[#BA0A1E] hover:text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors shadow-sm">
                    <BookOpen className="w-4 h-4" />
                    <span>Announcement Brochure</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Gallery (shared with the DCCS Workshop page) */}
      <EventGallery onImageClick={setSelectedImage} />

      {/* Main Content Tabs (Reference from Previous Year Tabs) */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs font-bold text-[#BA0A1E] uppercase tracking-wider">Conference Program & Workshops</span>
            <h3 className="text-3xl font-extrabold text-gray-900 mt-1">
              Explore DCCS 2026
            </h3>
          </div>

          <Tabs defaultValue="workshops" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 bg-white/90 backdrop-blur-md shadow-md p-1.5 rounded-2xl border border-gray-200 text-xs sm:text-sm mb-8">
              <TabsTrigger value="workshops" className="rounded-xl py-2.5 font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#BA0A1E] data-[state=active]:to-[#035D8E] data-[state=active]:text-white">
                Workshops
              </TabsTrigger>
              <TabsTrigger value="highlights" className="rounded-xl py-2.5 font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#BA0A1E] data-[state=active]:to-[#035D8E] data-[state=active]:text-white">
                Highlights
              </TabsTrigger>
              <TabsTrigger value="committee" className="rounded-xl py-2.5 font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#BA0A1E] data-[state=active]:to-[#035D8E] data-[state=active]:text-white">
                Committee
              </TabsTrigger>
              <TabsTrigger value="program" className="rounded-xl py-2.5 font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#BA0A1E] data-[state=active]:to-[#035D8E] data-[state=active]:text-white">
                Program
              </TabsTrigger>
              <TabsTrigger value="abstracts" className="rounded-xl py-2.5 font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#BA0A1E] data-[state=active]:to-[#035D8E] data-[state=active]:text-white">
                Abstracts
              </TabsTrigger>
              <TabsTrigger value="contact" className="rounded-xl py-2.5 font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#BA0A1E] data-[state=active]:to-[#035D8E] data-[state=active]:text-white">
                Contact
              </TabsTrigger>
            </TabsList>

            {/* TAB: WORKSHOPS */}
            <TabsContent value="workshops" className="space-y-6">
              <WorkshopList onImageClick={setSelectedImage} />
            </TabsContent>

            {/* TAB: HIGHLIGHTS */}
            <TabsContent value="highlights" className="space-y-6">
              <Card className="bg-white/90 backdrop-blur-md shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center gap-2 text-2xl font-bold text-gray-900">
                    <Trophy className="h-6 w-6 text-yellow-500" />
                    Symposium Highlights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r from-gray-50 to-white border border-gray-100 shadow-sm">
                        <div className="w-2.5 h-2.5 bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] rounded-full mt-2 shrink-0"></div>
                        <span className="text-gray-800 font-medium">{h}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB: COMMITTEE */}
            <TabsContent value="committee" className="space-y-6">
              <Card className="bg-white/90 backdrop-blur-md shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center gap-2 text-2xl font-bold text-gray-900">
                    <Users className="h-6 w-6 text-[#BA0A1E]" />
                    SCCM Delhi-Noida Executive Committee
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {committeeMembers.map((member) => (
                      <div key={member.id} className="text-center group p-4 rounded-xl hover:bg-gray-50 transition-colors">
                        <div className="relative mb-3">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full mx-auto object-cover shadow-md group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <h4 className="font-bold text-gray-900 text-base">{member.name}</h4>
                        <p className="text-sm text-blue-600 font-medium">{member.position}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB: PROGRAM */}
            <TabsContent value="program" className="space-y-6">
              <Card className="bg-white/90 backdrop-blur-md shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center gap-2 text-2xl font-bold text-gray-900">
                    <FileText className="h-6 w-6 text-[#035D8E]" />
                    Scientific Program
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6 text-center">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                      21st DCCS 2026 Complete Scientific Program
                    </h4>
                    <p className="text-gray-600 max-w-xl mx-auto text-sm mb-4">
                      Explore detailed plenary lectures, debates, workshops, oral presentations and faculty schedules.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                      <Button
                        onClick={() => window.open('/DCCS 2026 Scientific Program.pdf', '_blank')}
                        className="bg-[#035D8E] hover:bg-[#024a73] text-white">
                        <FileText className="w-4 h-4 mr-2" />
                        Download Scientific Program (PDF)
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => window.open('/Annoncement Brochure DCCS 2026.pdf', '_blank')}
                        className="border-[#BA0A1E] text-[#BA0A1E] hover:bg-[#BA0A1E] hover:text-white">
                        <BookOpen className="w-4 h-4 mr-2" />
                        Download Brochure (PDF)
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB: ABSTRACTS */}
            <TabsContent value="abstracts" className="space-y-6">
              <Card className="bg-white/90 backdrop-blur-md shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center gap-2 text-2xl font-bold text-gray-900">
                    <BookOpen className="h-6 w-6 text-[#035D8E]" />
                    Call for Abstracts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-gradient-to-r from-red-50 to-rose-50 border border-red-200 rounded-xl p-5">
                    <h4 className="font-bold text-red-900 text-lg mb-1">
                      Theme: Critical Care Redefined: Evidence, Expertise, Excellence
                    </h4>
                    <p className="text-red-700 text-sm">
                      Symposium invited researchers, fellows, and faculty to present original research papers and e-posters.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <h5 className="font-bold text-gray-900 mb-2">Category of Presentations</h5>
                      <ul className="space-y-1.5 list-disc pl-5">
                        <li>Oral Research Paper Presentation</li>
                        <li>Competitive E-Poster Presentation</li>
                        <li>Interesting Case Reports in Intensive Care</li>
                        <li>Innovations & Quality Improvement Projects</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <h5 className="font-bold text-gray-900 mb-2">Awards & Recognition</h5>
                      <ul className="space-y-1.5 list-disc pl-5">
                        <li>Best Oral Presentation Awards</li>
                        <li>Top 3 E-Poster Awards</li>
                        <li>Certificate of Excellence for all accepted papers</li>
                        <li>Publication consideration in conference souvenir</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB: CONTACT */}
            <TabsContent value="contact" className="space-y-6">
              <Card className="bg-white/90 backdrop-blur-md shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center gap-2 text-2xl font-bold text-gray-900">
                    <Phone className="h-6 w-6 text-[#BA0A1E]" />
                    Contact Secretariat
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                    <div className="p-5 bg-gradient-to-br from-red-50 to-white rounded-2xl border border-red-200 text-center">
                      <Phone className="w-8 h-8 text-[#BA0A1E] mx-auto mb-2" />
                      <h4 className="font-bold text-gray-900">Coordinator</h4>
                      <p className="text-sm text-gray-600 mt-1">Ms. Muskan Kashyap</p>
                      <a href="tel:+918076994708" className="inline-block mt-2 text-base font-bold text-[#BA0A1E] hover:underline">
                        +91 80769 94708
                      </a>
                    </div>
                    <div className="p-5 bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-200 text-center">
                      <Mail className="w-8 h-8 text-[#035D8E] mx-auto mb-2" />
                      <h4 className="font-bold text-gray-900">Official Email</h4>
                      <p className="text-sm text-gray-600 mt-1">SCCM Delhi-Noida Branch</p>
                      <a href="mailto:isccmdelhichapter@gmail.com" className="inline-block mt-2 text-base font-bold text-[#035D8E] hover:underline">
                        isccmdelhichapter@gmail.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Image Modal Lightbox Dialog */}
      <ImageLightbox image={selectedImage} onClose={() => setSelectedImage(null)} />

      <Footer />
    </div>
  );
};

export default DCCS2026Page;
