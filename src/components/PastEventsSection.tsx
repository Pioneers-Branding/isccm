import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, ArrowRight, Clock, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PastEventsSection = () => {
  const navigate = useNavigate();

  const pastEvents = [
  {
    id: 114,
    title: "Critical Care Roundtable II – Oxygen Therapy & Devices",
    date: "22 Dec 2026",
    location: "Online Webinar",
    type: "Webinar",
    image: "/critical-care-roundtable-2.jpg",
    description: "Live interactive webinar on Oxygen Therapy Devices, part of the Critical Care Roundtable series. Speaker & Course Convener: Dr. Akhil Taneja. Series Moderator: Dr. Rajesh Pande. Panellists: Dr. Prateek Koolwal, Dr. Ruchi Gupta & Dr. Nirdesh Thakore.",
    attendees: "IDCCM, IFCCM, DrNB & EDIC"
  },
  {
    id: 301,
    title: "DCCS 2024",
    date: "14-15 NOVEMBER",
    location: "INDIA HABITAT CENTRE, NEW DELHI",
    type: "Conference",
    image: "/WhatsApp Image 2026-11-18 at 8.37.30 PM.jpeg",
    description: "21st Delhi Critical Care Symposium (DCCS 2024 / 2026) held at The Stein Auditorium, India Habitat Centre, New Delhi on 14-15 November.",
    attendees: "600+ Delegates & Faculty"
  },
  {
    id: 302,
    title: "Workshop - HEMODYAMIC MONITORING WORKSHOP AT HOLY FAMILY HOSPITAL, OKHLA DELHI",
    date: "13 Nov 2026",
    location: "Holy Family Hospital, Okhla, Delhi",
    type: "Workshop",
    image: "/WhatsApp Image 2026-11-18 at 8.34.55 PM.jpeg",
    description: "Workshop - HEMODYAMIC MONITORING WORKSHOP AT HOLY FAMILY HOSPITAL, OKHLA DELHI",
    attendees: "Faculty & Fellows"
  },
  {
    id: 303,
    title: "Workshop - POCUS IN CRITICAL CARE MEDICINE AT RAJIV GANDHI CANCER INSTITUTE AND RESEARCH CENTRE, ROHINI, DELHI",
    date: "13 Nov 2026",
    location: "Rajiv Gandhi Cancer Institute and Research Centre, Rohini, Delhi",
    type: "Workshop",
    image: "/WhatsApp Image 2026-11-18 at 8.34.56 PM.jpeg",
    description: "Workshop - POCUS IN CRITICAL CARE MEDICINE AT RAJIV GANDHI CANCER INSTITUTE AND RESEARCH CENTRE, ROHINI, DELHI",
    attendees: "Faculty & Fellows"
  },
  {
    id: 304,
    title: "Workshop - ECMO AND EXTRACORPOREAL THERAPIES AT SIR GANGA RAM HOSPITAL, RAJINDER NAGAR, NEW DELHI",
    date: "13 Nov 2026",
    location: "Sir Ganga Ram Hospital, Rajinder Nagar, New Delhi",
    type: "Workshop",
    image: "/WhatsApp Image 2026-11-18 at 8.34.56 PM (1).jpeg",
    description: "Workshop - ECMO AND EXTRACORPOREAL THERAPIES AT SIR GANGA RAM HOSPITAL, RAJINDER NAGAR, NEW DELHI",
    attendees: "Faculty & Fellows"
  },
  {
    id: 305,
    title: "Workshop - MECHANICAL VENTILATION AND BRONCHOSCOPY IN ICU AT KAILASH HOSPITAL, SECTOR 27, NOIDA",
    date: "13 Nov 2026",
    location: "Kailash Hospital, Sector 27, Noida",
    type: "Workshop",
    image: "/WhatsApp Image 2026-11-18 at 8.34.57 PM.jpeg",
    description: "Workshop - MECHANICAL VENTILATION AND BRONCHOSCOPY IN ICU AT KAILASH HOSPITAL, SECTOR 27, NOIDA",
    attendees: "Faculty & Fellows"
  },
  {
    id: 306,
    title: "Workshop - EXCELLENCE IN NURSING CRITICAL CARE AT SARVODAYA HOSPITAL, GREATER NOIDA",
    date: "13 Nov 2026",
    location: "Sarvodaya Hospital, Greater Noida",
    type: "Workshop",
    image: "/WhatsApp Image 2026-11-18 at 8.34.57 PM (1).jpeg",
    description: "Workshop - EXCELLENCE IN NURSING CRITICAL CARE AT SARVODAYA HOSPITAL, GREATER NOIDA",
    attendees: "ICU Nursing Officers & Specialists"
  },
  {
    id: 202,
    title: "Point of Care Ultrasound (POCUS) in ICU Workshop",
    date: "October 11, 2026",
    location: "Department of Anaesthesia, ABVIMS & Dr. RML Hospital, New Delhi",
    type: "Workshop",
    image: "/pocus-icu-workshop-11-oct-2026.jpeg",
    description: "11th OCTOBER 2026\nToday, SCCM, Delhi-Noida hosted a Point of Care Ultrasound ( POCUS) in ICU Workshop at Department of Anaesthesia ABVIMS and Dr RML Hospital, on 11th October 2026",
    attendees: "Faculty, Fellows & Critical Care Residents"
  },
  {
    id: 201,
    title: "SCCM DELHI-NOIDA Walkathon 2026",
    date: "October 11, 2026",
    location: "Chilla Sports Complex, Delhi to Noida Stadium, GB Nagar",
    type: "Walkathon",
    image: "/walkathon-11-oct-2026-key.jpeg",
    description: "SCCM DELHI-NOIDA, walkathon on 11th October 2026, \nWith The -Theme- critical Care at community doorstep",
    attendees: "Healthcare Professionals, Fellows & Public"
  },
  {
    id: 9,
    title: "Workshop - CRRT WORKSHOP AT BLK MAX SUPER SPECIALITY HOSPITAL, NEW DELHI",
    date: "September 27, 2026",
    location: "BLK-MAX Super Speciality Hospital, New Delhi",
    type: "Workshop",
    image: "/CRRT-Workshop-BLK-MAX-September-2026.jpeg",
    description: "CRRT workshop conducted at BLK-MAX Super Speciality Hospital, New Delhi.",
    attendees: "Critical Care Professionals"
  },
  {
    id: 7,
    title: "SCCM Delhi Noida CME- the CAUTI SUMMIT",
    date: "August 21, 2026",
    location: "Maple Hall, India Habitat Centre, New Delhi",
    type: "CME",
    image: "/WhatsApp Image 2026-08-31 at 2.33.20 PM (1).jpeg",
    description: "SCCM Delhi Noida CME- the CAUTI SUMMIT AUG 21",
    attendees: "Veterans & Young Intensivists"
  },
  {
    id: 8,
    title: "1st Quiz Prelims Round - 21st DCCS 2026",
    date: "August 21, 2026",
    location: "Maple Hall, India Habitat Centre, New Delhi",
    type: "Quiz",
    image: "/WhatsApp Image 2026-08-31 at 2.33.20 PM.jpeg",
    description: "SCCM Delhi Noida 1st Quiz prelims round for 21st DCCS 2026. 21st August",
    attendees: "Healthcare Professionals & Fellows"
  },
  {
    id: 6,
    title: "Industry Meeting Hosted by SCCM DELHI-NOIDA",
    date: "July 26, 2026",
    location: "India Habitat Centre, New Delhi",
    type: "Monthly Meeting",
    image: "/industry-meeting-26-july-2026.jpeg",
    description: "Industry meeting hosted by SCCM Delhi-Noida on 26th July 2026 at India Habitat Centre, New Delhi.",
    attendees: "Faculty & Industry Partners"
  },
  {
    id: 5,
    title: "SCCM DELHI-NOIDA THE CLABSI SUMMIT",
    date: "July 24, 2026",
    location: "Juniper Hall, India Habitat Centre, New Delhi",
    type: "CME",
    image: "/clabsi-summit-2026.jpeg",
    description: "SCCM Delhi-Noida presented THE CLABSI SUMMIT on 24th July 2026 at Juniper Hall, India Habitat Centre, New Delhi.",
    attendees: "Healthcare Professionals"
  },
  {
    id: 1,
    title: "07th Clinical Academic Meet",
    date: "June 27, 2025",
    location: "Fortis Escorts Heart Institute, New Delhi",
    type: "Academic Meet",
    image: "/27-june-25.png",
    description: "Scientific meeting organized on behalf of SCCM, Delhi-Noida by Department of Critical Care Medicine.",
    attendees: "29"
  },
  {
    id: 2,
    title: "ISCCM, PulmoIntensiva 2025 Conference",
    date: "June 15, 2025",
    location: "Fortis Hospital Vasant Kunj, New Delhi",
    type: "Conference",
    image: "/15-june-25.png",
    description: "Fortis Hospital Vasant Kunj's 2nd Conference on Respiratory Diseases, Acute Medical Emergencies and Critical Care Medicine.",
    attendees: "150+"
  },
  {
    id: 3,
    title: "Critical Care Connect 4th Webinar - End of Life Care",
    date: "May 14, 2025",
    location: "Virtual Event",
    type: "Webinar",
    image: "/14-may-25.png",
    description: "SCCM DELHI-NOIDA presents webinar on 'END OF LIFE CARE ISSUES IN INDIA'.",
    attendees: "44"
  },
  {
    id: 4,
    title: "ICU Fungal Infections in India - 1st Webinar",
    date: "April 15, 2025",
    location: "Virtual Event",
    type: "Webinar",
    image: "/15-april-25.png",
    description: "SCCM DELHI-NOIDA presents 1st webinar series on ICU FUNGAL INFECTIONS IN INDIA.",
    attendees: "88"
  }];


  const handleViewAllClick = () => {
    navigate('/events');
  };

  return (
    <section className="py-8 bg-gradient-to-br from-gray-50 via-blue-50/30 to-red-50/20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[url('data:image/svg%2Bxml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23035D8E%22 fill-opacity=%220.03%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-red-200/20 to-blue-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-red-200/20 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#BA0A1E]/10 to-[#035D8E]/10 px-4 py-2 rounded-full mb-4">
            <Clock className="w-4 h-4 text-[#BA0A1E]" />
            <span className="text-sm font-medium text-[#035D8E]">Recent Events</span>
          </div>
          
          <h2 className="text-5xl font-bold bg-gradient-to-r from-[#035D8E] to-[#BA0A1E] bg-clip-text text-transparent mb-6">
            Past Events
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] mx-auto mb-6 rounded-full"></div>
          
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Explore our recent successful events and their impact on the critical care community
          </p>
        </div>
        
        {/* 1 and a half row preview grid */}
        <div className="relative mb-8">
          <div className="max-h-[640px] md:max-h-[670px] lg:max-h-[670px] overflow-hidden relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pastEvents.slice(0, 8).map((event) => (
                <Card
                  key={event.id}
                  onClick={handleViewAllClick}
                  className="cursor-pointer overflow-hidden border-0 shadow-xl bg-white/90 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] group"
                >
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                      />

                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                      {/* Date badge */}
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg">
                        {event.date.split(',')[0]}
                      </div>

                      {/* Type badge */}
                      <div className="absolute bottom-4 left-4">
                        <Badge className="bg-white/90 text-[#035D8E] hover:bg-white text-xs px-2 py-1 shadow-md">
                          {event.type}
                        </Badge>
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="text-lg font-bold text-[#035D8E] mb-3 line-clamp-2 group-hover:text-[#BA0A1E] transition-colors duration-300">
                        {event.title}
                      </h3>

                      <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3">
                        {event.description}
                      </p>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-gray-600 text-xs">
                          <Calendar className="h-3 w-3 mr-2 text-[#BA0A1E]" />
                          <span className="font-medium">{event.date}</span>
                        </div>
                        <div className="flex items-center text-gray-600 text-xs">
                          <MapPin className="h-3 w-3 mr-2 text-[#BA0A1E]" />
                          <span className="line-clamp-1">{event.location}</span>
                        </div>
                        <div className="flex items-center text-gray-600 text-xs">
                          <Users className="h-3 w-3 mr-2 text-[#BA0A1E]" />
                          <span className="font-medium">{event.attendees} Attendees</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Gradient fade overlay over the bottom half-row */}
            <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center">
          <Button
            onClick={handleViewAllClick}
            variant="outline"
            className="border-2 border-[#035D8E] text-[#035D8E] hover:bg-[#035D8E] hover:text-white px-8 py-3 text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-md">

            View All Past Events
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>);

};

export default PastEventsSection;
