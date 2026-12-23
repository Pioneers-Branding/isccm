import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Clock, Users, MapPin, Calendar, Award, BookOpen, Heart, Activity, Stethoscope, Wind, ShieldAlert, Sparkles, ZoomIn } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageBanner from '@/components/PageBanner';

interface WorkshopItem {
  id: number;
  title: string;
  venue: string;
  date: string;
  time: string;
  capacity: string;
  level: string;
  description: string;
  topics: string[];
  category: string;
  image: string;
  director?: string;
  highlights?: string[];
}

const WorkshopsPage = () => {
  const [selectedYear, setSelectedYear] = useState('2026');
  const [category2026, setCategory2026] = useState('all');
  const [category2024, setCategory2024] = useState('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // DCCS 2026 Workshops (13 Nov 2026)
  const workshops2026: WorkshopItem[] = [
    {
      id: 1,
      title: "Workshop - HEMODYAMIC MONITORING WORKSHOP AT HOLY FAMILY HOSPITAL, OKHLA DELHI",
      venue: "Holy Family Hospital, Okhla, Delhi",
      date: "13 Nov 2026",
      time: "9:00 AM - 5:00 PM",
      capacity: "35 participants",
      level: "Advanced",
      description: "Workshop - HEMODYAMIC MONITORING WORKSHOP AT HOLY FAMILY HOSPITAL, OKHLA DELHI",
      topics: [
        "Simulation-based training & clinical case scenarios",
        "Arterial line pressure waveform analysis",
        "Hemodynamic POCUS & Venous Congestion assessment",
        "Fluid responsiveness & dynamic indicators",
        "Advanced cardiac output & microcirculation monitoring",
      ],
      category: "monitoring",
      image: "/WhatsApp Image 2026-11-18 at 8.34.55 PM.jpeg",
      highlights: [
        "Hands-on workstation simulation",
        "Bedside ultrasound integration",
        "Mentor: Dr Sumit Ray | Director: Dr Ruchi Gupta",
      ],
    },
    {
      id: 2,
      title: "Workshop - POCUS IN CRITICAL CARE MEDICINE AT RAJIV GANDHI CANCER INSTITUTE AND RESEARCH CENTRE, ROHINI, DELHI",
      venue: "Rajiv Gandhi Cancer Institute and Research Centre, Rohini, Delhi",
      date: "13 Nov 2026",
      time: "9:00 AM - 5:00 PM",
      capacity: "35 participants",
      level: "Advanced",
      description: "Workshop - POCUS IN CRITICAL CARE MEDICINE AT RAJIV GANDHI CANCER INSTITUTE AND RESEARCH CENTRE, ROHINI, DELHI",
      topics: [
        "Airway & lung ultrasound (BLUE protocol)",
        "FALLS & RUSH protocols in shock resuscitation",
        "Focused cardiac ultrasound & IVC assessment",
        "VExUS grading of venous congestion",
        "Ultrasound-guided vascular access & pericardiocentesis",
      ],
      category: "ultrasound",
      image: "/WhatsApp Image 2026-11-18 at 8.34.56 PM.jpeg",
      highlights: [
        "Real patient & volunteer live scanning",
        "Comprehensive diagnostic algorithms",
        "Patron: Dr Deepak Govil | Mentors: Dr Rajiv Chawla, Dr Manoj Bhardwaj",
      ],
    },
    {
      id: 3,
      title: "Workshop - ECMO AND EXTRACORPOREAL THERAPIES AT SIR GANGA RAM HOSPITAL, RAJINDER NAGAR, NEW DELHI",
      venue: "Sir Ganga Ram Hospital, Rajinder Nagar, New Delhi",
      date: "13 Nov 2026",
      time: "9:00 AM - 5:00 PM",
      capacity: "30 participants",
      level: "Specialized",
      description: "Workshop - ECMO AND EXTRACORPOREAL THERAPIES AT SIR GANGA RAM HOSPITAL, RAJINDER NAGAR, NEW DELHI",
      topics: [
        "Principles of VV & VA ECMO and patient selection",
        "ECMO cannulation simulation & circuit management",
        "ECMO troubleshooting, circuit complications & weaning",
        "ECCO2R and advanced CRRT integration",
        "Therapeutic Plasma Exchange (TPE) & hemoadsorption (Cytosorb/Oxiris)",
      ],
      category: "extracorporeal",
      image: "/WhatsApp Image 2026-11-18 at 8.34.56 PM (1).jpeg",
      highlights: [
        "5 hands-on stations with live ECMO circuits",
        "Multidisciplinary critical care experts",
        "Directors: Dr Prakash Shastri, Dr Vinod Singh | Co-Director: Dr Sanjeev Mittal",
      ],
    },
    {
      id: 4,
      title: "Workshop - MECHANICAL VENTILATION AND BRONCHOSCOPY IN ICU AT KAILASH HOSPITAL, SECTOR 27, NOIDA",
      venue: "Kailash Hospital, Sector 27, Noida",
      date: "13 Nov 2026",
      time: "9:00 AM - 5:00 PM",
      capacity: "35 participants",
      level: "Advanced",
      description: "Workshop - MECHANICAL VENTILATION AND BRONCHOSCOPY IN ICU AT KAILASH HOSPITAL, SECTOR 27, NOIDA",
      topics: [
        "Basics & advanced mechanical ventilation modes",
        "Ventilator graphics, waveforms & asynchrony detection",
        "Lung protective ventilation in severe ARDS & prone ventilation",
        "Difficult airway algorithms & emergency supraglottic rescue",
        "Bedside flexible bronchoscopy, BAL & percutaneous tracheostomy",
      ],
      category: "respiratory",
      image: "/WhatsApp Image 2026-11-18 at 8.34.57 PM.jpeg",
      highlights: [
        "Inaugurated with Chief Guest Dr Mahesh Sharma",
        "Hands-on lung simulators & bronchoscope towers",
        "Patron: Dr Anil Gurnani | Mentor: Dr Prashant Saxena",
      ],
    },
    {
      id: 5,
      title: "Workshop - EXCELLENCE IN NURSING CRITICAL CARE AT SARVODAYA HOSPITAL, GREATER NOIDA",
      venue: "Sarvodaya Hospital, Greater Noida",
      date: "13 Nov 2026",
      time: "9:00 AM - 5:00 PM",
      capacity: "40 participants",
      level: "Specialized",
      description: "Workshop - EXCELLENCE IN NURSING CRITICAL CARE AT SARVODAYA HOSPITAL, GREATER NOIDA",
      topics: [
        "Comprehensive ICU bedside monitoring & early warning scores",
        "Airway management, suctioning & ventilator care bundles",
        "Arterial Blood Gas (ABG) interpretation & emergency response",
        "Infection prevention bundles: CLABSI, CAUTI, VAP prevention",
        "Emergency drug calculations, infusion safety & defibrillation",
      ],
      category: "nursing",
      image: "/WhatsApp Image 2026-11-18 at 8.34.57 PM (1).jpeg",
      highlights: [
        "Hands-on nursing skill stations",
        "Empowering frontline critical care nurses",
        "Certificate of excellence & CME credit hours",
      ],
    },
  ];

  // DCCS 2024 Workshops
  const workshops2024: WorkshopItem[] = [
    {
      id: 101,
      title: "FOCCUS (Focused Critical Care Ultrasound)",
      venue: "Max Hospital, IP Extension, Delhi",
      date: "November 8, 2024",
      time: "9:00 AM - 5:00 PM",
      capacity: "30 participants",
      level: "Advanced",
      description: "Comprehensive hands-on training in focused critical care ultrasound techniques for bedside diagnostic and therapeutic applications.",
      topics: [
        "Basic ultrasound physics and knobology",
        "Cardiac ultrasound assessment",
        "Lung ultrasound patterns",
        "Vascular access guidance",
        "Abdominal ultrasound in ICU",
      ],
      category: "ultrasound",
      image: "focus-critical.jpg",
    },
    {
      id: 102,
      title: "MECHANICAL VENTILATION, DIFFICULT AIRWAY & ICU BRONCHOSCOPY",
      venue: "Fortis Escorts Heart Institute, Okhla, New Delhi",
      date: "November 8, 2024",
      time: "9:00 AM - 5:00 PM",
      capacity: "25 participants",
      level: "Advanced",
      description: "Advanced training in mechanical ventilation strategies, difficult airway management, and therapeutic bronchoscopy in critical care.",
      topics: [
        "Advanced ventilation modes",
        "Difficult airway algorithms",
        "Bronchoscopy techniques in ICU",
        "Airway management in COVID-19",
        "Ventilator troubleshooting",
      ],
      category: "respiratory",
      image: "mech-vent.png",
    },
    {
      id: 103,
      title: "TOXICOLOGY- CHANGING NEEDS: NEEDED CHANGES",
      venue: "Kailash Heart Institute, Sector-27, Noida",
      date: "November 8, 2024",
      time: "9:00 AM - 5:00 PM",
      capacity: "35 participants",
      level: "Intermediate",
      description: "Contemporary approaches to toxicology in critical care, addressing emerging toxins and evolving treatment strategies.",
      topics: [
        "Emerging drug toxicities",
        "Antidote management",
        "Novel poisoning patterns",
        "Toxicology in pregnancy",
        "Environmental toxin exposure",
      ],
      category: "toxicology",
      image: "toxic-work.png",
    },
    {
      id: 104,
      title: "HEMODYNAMIC MONITORING",
      venue: "Holy Family Hospital, Delhi",
      date: "November 8, 2024",
      time: "9:00 AM - 5:00 PM",
      capacity: "30 participants",
      level: "Advanced",
      description: "Advanced hemodynamic monitoring techniques and interpretation for optimal patient management in critical care settings.",
      topics: [
        "Advanced cardiac output monitoring",
        "Pressure waveform analysis",
        "Fluid responsiveness assessment",
        "Shock identification and management",
        "Vasopressor optimization",
      ],
      category: "monitoring",
      image: "hero-dyn.png",
    },
  ];

  const getCategoryBadge = (category: string) => {
    const colors: Record<string, string> = {
      ultrasound: "bg-blue-100 text-blue-800 border-blue-200",
      respiratory: "bg-green-100 text-green-800 border-green-200",
      toxicology: "bg-purple-100 text-purple-800 border-purple-200",
      monitoring: "bg-red-100 text-red-800 border-red-200",
      extracorporeal: "bg-amber-100 text-amber-800 border-amber-200",
      nursing: "bg-teal-100 text-teal-800 border-teal-200",
    };
    return colors[category] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  const getLevelBadge = (level: string) => {
    const colors: Record<string, string> = {
      Beginner: "bg-green-100 text-green-800",
      Intermediate: "bg-yellow-100 text-yellow-800",
      Advanced: "bg-red-100 text-red-800",
      Specialized: "bg-purple-100 text-purple-800",
    };
    return colors[level] || "bg-gray-100 text-gray-800";
  };

  const filteredWorkshops2026 = category2026 === 'all'
    ? workshops2026
    : workshops2026.filter((w) => w.category === category2026);

  const filteredWorkshops2024 = category2024 === 'all'
    ? workshops2024
    : workshops2024.filter((w) => w.category === category2024);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50/30">
      <Navbar />

      {/* Hero Section */}
      <PageBanner
        title="DCCS Workshops"
        subtitle="Intensive Hands-on Clinical Training Sessions by Expert National & International Faculty"
        badgeText="Delhi Critical Care Symposium"
        showContactButton={false}
      />

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">

          {/* Primary Year Tabs */}
          <div className="mb-10">
            <div className="text-center mb-6">
              <span className="text-sm font-semibold tracking-wider text-[#BA0A1E] uppercase">Select Edition</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-1">
                Symposium Workshop Editions
              </h2>
              <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
                Explore hands-on workshops conducted under the aegis of SCCM Delhi-Noida.
              </p>
            </div>

            <Tabs defaultValue="2026" value={selectedYear} onValueChange={setSelectedYear} className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 p-1.5 bg-gray-100/90 rounded-2xl shadow-inner border border-gray-200">
                <TabsTrigger
                  value="2026"
                  className="rounded-xl py-3 text-base font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#BA0A1E] data-[state=active]:to-[#035D8E] data-[state=active]:text-white data-[state=active]:shadow-md transition-all">
                  DCCS 2026
                </TabsTrigger>
                <TabsTrigger
                  value="2024"
                  className="rounded-xl py-3 text-base font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#BA0A1E] data-[state=active]:to-[#035D8E] data-[state=active]:text-white data-[state=active]:shadow-md transition-all">
                  DCCS 2024
                </TabsTrigger>
              </TabsList>

              {/* ========================================================= */}
              {/* TAB CONTENT: DCCS 2026 (5 WORKSHOPS - 13 NOV 2026)        */}
              {/* ========================================================= */}
              <TabsContent value="2026" className="mt-10 space-y-8 focus:outline-none">
                {/* 2026 Edition Overview Card */}
                <div className="bg-gradient-to-r from-[#BA0A1E]/10 via-white to-[#035D8E]/10 border border-[#BA0A1E]/20 rounded-2xl p-6 sm:p-8 shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 bg-[#BA0A1E] text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Workshop dates- 13 nov 2026</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                        21st Delhi Critical Care Symposium 2026 Workshops
                      </h3>
                      <p className="text-gray-700 mt-2 max-w-3xl leading-relaxed">
                        Five intensive pre-conference workshops held across premier hospitals in Delhi-NCR on <strong className="text-gray-900">13th November 2026</strong>, featuring simulation-based skill stations, bedside workstations, and interactive case deliberations.
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
                      <div className="bg-white/90 border border-gray-200 px-4 py-2.5 rounded-xl shadow-sm flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-[#BA0A1E]" />
                        <div>
                          <p className="text-xs text-gray-500 font-medium">Main Conference Venue</p>
                          <p className="text-sm font-bold text-gray-900">India Habitat Centre, New Delhi</p>
                        </div>
                      </div>
                      <div className="bg-white/90 border border-gray-200 px-4 py-2.5 rounded-xl shadow-sm flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-[#035D8E]" />
                        <div>
                          <p className="text-xs text-gray-500 font-medium">Main Conference Dates</p>
                          <p className="text-sm font-bold text-gray-900">14-15 November 2026</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subcategory filters for 2026 */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {[
                    { id: 'all', label: 'All 5 Workshops' },
                    { id: 'monitoring', label: 'Hemodynamic Monitoring' },
                    { id: 'ultrasound', label: 'POCUS in ICU' },
                    { id: 'extracorporeal', label: 'ECMO & Extracorporeal' },
                    { id: 'respiratory', label: 'Mechanical Ventilation' },
                    { id: 'nursing', label: 'Nursing Critical Care' },
                  ].map((cat) => (
                    <Button
                      key={cat.id}
                      variant={category2026 === cat.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCategory2026(cat.id)}
                      className={category2026 === cat.id ? "bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] text-white border-0 shadow" : "bg-white hover:bg-gray-50"}>
                      {cat.label}
                    </Button>
                  ))}
                </div>

                {/* 2026 Workshop Cards Grid */}
                <div className="grid gap-8">
                  {filteredWorkshops2026.map((workshop) => (
                    <Card key={workshop.id} className="border-2 border-gray-100 hover:border-[#BA0A1E]/30 transition-all duration-300 overflow-hidden shadow-lg hover:shadow-xl bg-white/95 backdrop-blur-sm">
                      <div className="lg:flex">
                        {/* Workshop Image with Zoom Click */}
                        <div className="lg:w-5/12 xl:w-4/12 relative bg-gray-900 flex items-center justify-center overflow-hidden group cursor-pointer"
                          onClick={() => setSelectedImage(workshop.image)}>
                          <img
                            src={workshop.image}
                            alt={workshop.title}
                            className="w-full h-72 lg:h-full max-h-[460px] object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-medium">
                            <ZoomIn className="w-6 h-6" />
                            <span>Click to view photo</span>
                          </div>
                          <Badge className="absolute top-4 left-4 bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] text-white shadow">
                            13 Nov 2026
                          </Badge>
                        </div>

                        {/* Workshop Content */}
                        <div className="lg:w-7/12 xl:w-8/12 p-6 sm:p-8 flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                              <Badge className={`border uppercase tracking-wider text-xs ${getCategoryBadge(workshop.category)}`}>
                                {workshop.category}
                              </Badge>
                              <Badge className={getLevelBadge(workshop.level)}>
                                {workshop.level}
                              </Badge>
                              <span className="text-xs text-gray-500 font-semibold ml-auto">
                                21st DCCS 2026
                              </span>
                            </div>

                            <CardTitle className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 leading-snug">
                              {workshop.title}
                            </CardTitle>

                            <p className="text-gray-700 font-medium bg-red-50/60 border-l-4 border-[#BA0A1E] pl-3 py-2 rounded-r-lg mb-5 text-sm sm:text-base">
                              {workshop.description}
                            </p>

                            <div className="grid sm:grid-cols-2 gap-4 mb-5 text-sm text-gray-600 bg-gray-50/70 p-4 rounded-xl border border-gray-100">
                              <div className="space-y-2">
                                <div className="flex items-center">
                                  <Calendar className="h-4 w-4 mr-2 text-[#BA0A1E] shrink-0" />
                                  <span className="font-semibold text-gray-900 mr-1.5">Date:</span>
                                  <span>{workshop.date}</span>
                                </div>
                                <div className="flex items-center">
                                  <Clock className="h-4 w-4 mr-2 text-[#035D8E] shrink-0" />
                                  <span className="font-semibold text-gray-900 mr-1.5">Time:</span>
                                  <span>{workshop.time}</span>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-start">
                                  <MapPin className="h-4 w-4 mr-2 text-[#BA0A1E] shrink-0 mt-0.5" />
                                  <div>
                                    <span className="font-semibold text-gray-900 mr-1.5">Venue:</span>
                                    <span>{workshop.venue}</span>
                                  </div>
                                </div>
                                <div className="flex items-center">
                                  <Users className="h-4 w-4 mr-2 text-[#035D8E] shrink-0" />
                                  <span className="font-semibold text-gray-900 mr-1.5">Capacity:</span>
                                  <span>{workshop.capacity}</span>
                                </div>
                              </div>
                            </div>

                            {/* Topics Covered */}
                            <div className="mb-4">
                              <h4 className="font-semibold text-gray-900 mb-2 flex items-center text-sm">
                                <BookOpen className="h-4 w-4 mr-2 text-[#BA0A1E]" />
                                Key Topics & Stations
                              </h4>
                              <div className="grid sm:grid-cols-2 gap-1.5">
                                {workshop.topics.map((topic, index) => (
                                  <div key={index} className="text-xs sm:text-sm text-gray-700 flex items-start">
                                    <div className="w-1.5 h-1.5 bg-[#BA0A1E] rounded-full mt-1.5 mr-2 shrink-0"></div>
                                    <span>{topic}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Footer Actions */}
                          <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <Award className="w-4 h-4 text-yellow-600" />
                              <span>Hands-on workstations with certified faculty</span>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedImage(workshop.image)}
                              className="border-[#BA0A1E] text-[#BA0A1E] hover:bg-[#BA0A1E] hover:text-white transition-colors">
                              <ZoomIn className="w-4 h-4 mr-1.5" />
                              View Event Photo
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* ========================================================= */}
              {/* TAB CONTENT: DCCS 2024 (WORKSHOPS & CONFERENCE BANNER)    */}
              {/* ========================================================= */}
              <TabsContent value="2024" className="mt-10 space-y-8 focus:outline-none">
                {/* DCCS 2024 Main Conference Feature */}
                <div className="bg-gradient-to-r from-red-50 via-white to-blue-50 border-2 border-red-200/70 rounded-2xl p-6 sm:p-8 shadow-md">
                  <div className="grid lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-5 relative group cursor-pointer overflow-hidden rounded-xl shadow-lg"
                      onClick={() => setSelectedImage('/WhatsApp Image 2026-11-18 at 8.37.30 PM.jpeg')}>
                      <img
                        src="/WhatsApp Image 2026-11-18 at 8.37.30 PM.jpeg"
                        alt="DCCS 2024"
                        className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-medium">
                        <ZoomIn className="w-6 h-6" />
                        <span>Click to view conference picture</span>
                      </div>
                      <Badge className="absolute top-4 left-4 bg-[#BA0A1E] text-white">
                        DCCS 2024
                      </Badge>
                    </div>

                    <div className="lg:col-span-7 space-y-4">
                      <div className="inline-flex items-center gap-2 bg-[#035D8E] text-white text-xs font-bold px-3 py-1 rounded-full">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Annual Flagship Symposium</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                        Name as - DCCS 2024
                      </h3>

                      <div className="grid sm:grid-cols-2 gap-3 text-sm">
                        <div className="bg-white p-3.5 rounded-xl border border-gray-200 shadow-sm">
                          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">LOCATION</p>
                          <p className="text-base font-bold text-gray-900 flex items-center mt-1">
                            <MapPin className="w-4 h-4 mr-1 text-[#BA0A1E] shrink-0" />
                            INDIA HABITAT CENTRE, NEW DELHI
                          </p>
                        </div>
                        <div className="bg-white p-3.5 rounded-xl border border-gray-200 shadow-sm">
                          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">DATES</p>
                          <p className="text-base font-bold text-gray-900 flex items-center mt-1">
                            <Calendar className="w-4 h-4 mr-1 text-[#035D8E] shrink-0" />
                            14-15 NOVEMBER
                          </p>
                        </div>
                      </div>

                      <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                        The Delhi Critical Care Symposium (DCCS) at India Habitat Centre brought together over 600 delegates, intensivists, and faculty. The conference featured keynote lectures, interactive panel discussions, the signature courtroom debate, and hands-on workshops.
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2">
                        <Badge variant="outline" className="border-gray-300 text-gray-700">The Stein Auditorium</Badge>
                        <Badge variant="outline" className="border-gray-300 text-gray-700">Lamp Lighting Ceremony</Badge>
                        <Badge variant="outline" className="border-gray-300 text-gray-700">Souvenir Launch</Badge>
                        <Badge variant="outline" className="border-gray-300 text-gray-700">Faculty Felicitation</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2024 Workshop Section Heading */}
                <div className="text-center pt-4">
                  <h3 className="text-2xl font-bold text-gray-900">
                    DCCS 2024 Pre-Conference Workshops
                  </h3>
                  <p className="text-gray-600 mt-1 max-w-xl mx-auto text-sm">
                    Four specialized workshops covering critical care domains.
                  </p>
                </div>

                {/* 2024 Category Filter */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {[
                    { id: 'all', label: 'All Workshops' },
                    { id: 'ultrasound', label: 'Ultrasound' },
                    { id: 'respiratory', label: 'Respiratory' },
                    { id: 'toxicology', label: 'Toxicology' },
                    { id: 'monitoring', label: 'Monitoring' },
                  ].map((cat) => (
                    <Button
                      key={cat.id}
                      variant={category2024 === cat.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCategory2024(cat.id)}
                      className={category2024 === cat.id ? "bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] text-white border-0 shadow" : "bg-white hover:bg-gray-50"}>
                      {cat.label}
                    </Button>
                  ))}
                </div>

                {/* 2024 Workshop Cards */}
                <div className="grid gap-6">
                  {filteredWorkshops2024.map((workshop) => (
                    <Card key={workshop.id} className="border-2 border-gray-100 hover:border-[#BA0A1E]/20 transition-all duration-300 overflow-hidden shadow-sm bg-white">
                      <div className="md:flex">
                        <div className="md:w-1/3 lg:w-1/4 bg-gray-100 flex items-center justify-center">
                          <img
                            src={workshop.image}
                            alt={workshop.title}
                            className="w-full h-48 md:h-full object-cover"
                          />
                        </div>
                        <div className="md:w-2/3 lg:w-3/4 p-6 flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <Badge className={getCategoryBadge(workshop.category)}>
                                {workshop.category}
                              </Badge>
                              <Badge className={getLevelBadge(workshop.level)}>
                                {workshop.level}
                              </Badge>
                            </div>
                            <CardTitle className="text-xl md:text-2xl text-gray-900 mb-2">
                              {workshop.title}
                            </CardTitle>
                            <p className="text-gray-600 mb-4 text-sm">{workshop.description}</p>

                            <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
                              <div className="space-y-1.5 text-gray-600">
                                <div className="flex items-center">
                                  <Calendar className="h-4 w-4 mr-2 text-[#BA0A1E]" />
                                  {workshop.date}
                                </div>
                                <div className="flex items-center">
                                  <Clock className="h-4 w-4 mr-2 text-[#035D8E]" />
                                  {workshop.time}
                                </div>
                                <div className="flex items-center">
                                  <MapPin className="h-4 w-4 mr-2 text-[#BA0A1E]" />
                                  {workshop.venue}
                                </div>
                                <div className="flex items-center">
                                  <Users className="h-4 w-4 mr-2 text-[#035D8E]" />
                                  {workshop.capacity}
                                </div>
                              </div>

                              <div>
                                <h4 className="font-semibold text-gray-900 mb-1 flex items-center text-xs uppercase tracking-wider">
                                  <BookOpen className="h-3.5 w-3.5 mr-1.5 text-[#BA0A1E]" />
                                  Topics Covered
                                </h4>
                                <ul className="space-y-1">
                                  {workshop.topics.map((topic, index) => (
                                    <li key={index} className="text-xs text-gray-600 flex items-start">
                                      <div className="w-1.5 h-1.5 bg-[#BA0A1E] rounded-full mt-1.5 mr-2 shrink-0"></div>
                                      <span>{topic}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Workshop Registration Information */}
          <div className="bg-gradient-to-r from-[#BA0A1E]/5 via-[#035D8E]/5 to-[#BA0A1E]/5 rounded-2xl p-8 mb-12 border border-gray-200/80 shadow-sm">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Workshop Academic Features
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Comprehensive training delivered in small interactive groups by senior intensivists and certified simulation instructors.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/80 p-5 rounded-xl border border-gray-100 shadow-sm text-center">
                  <Award className="h-8 w-8 text-[#BA0A1E] mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-900">Accredited Hours</h4>
                  <p className="text-gray-600 text-sm mt-1">Delhi Medical Council CME Credit Hours per workshop</p>
                </div>
                <div className="bg-white/80 p-5 rounded-xl border border-gray-100 shadow-sm text-center">
                  <Users className="h-8 w-8 text-[#035D8E] mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-900">Small Group Stations</h4>
                  <p className="text-gray-600 text-sm mt-1">Limited to 25-35 participants for hands-on exposure</p>
                </div>
                <div className="bg-white/80 p-5 rounded-xl border border-gray-100 shadow-sm text-center">
                  <BookOpen className="h-8 w-8 text-[#BA0A1E] mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-900">Academic Material</h4>
                  <p className="text-gray-600 text-sm mt-1">Pre-reading material, workshop manuals & certificates</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal Lightbox Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-2 bg-black/90 border-0">
          {selectedImage && (
            <div className="relative flex items-center justify-center p-2">
              <img
                src={selectedImage}
                alt="Enlarged Workshop Image"
                className="max-h-[85vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default WorkshopsPage;
