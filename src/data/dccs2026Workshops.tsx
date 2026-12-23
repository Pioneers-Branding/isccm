// DCCS 2026 pre-conference workshops and Event Gallery photos.
// Shown on both the DCCS 2026 page and the DCCS Workshop page; edit them here only.
import { Activity, Award, Heart, Stethoscope, Wind } from 'lucide-react';

export const dccs2026Workshops = [
{
  id: 1,
  title: "Workshop - HEMODYAMIC MONITORING WORKSHOP AT HOLY FAMILY HOSPITAL, OKHLA DELHI",
  venue: "Holy Family Hospital, Okhla, Delhi",
  date: "13 Nov 2026",
  time: "9:00 AM - 5:00 PM",
  capacity: "35 participants",
  image: "/WhatsApp Image 2026-11-18 at 8.34.55 PM.jpeg",
  icon: <Activity className="h-6 w-6 text-[#BA0A1E]" />,
  description: "Workshop - HEMODYAMIC MONITORING WORKSHOP AT HOLY FAMILY HOSPITAL, OKHLA DELHI",
  topics: [
  "Arterial waveform & pressure contour analysis",
  "Hemodynamic POCUS & Venous Congestion scoring",
  "Fluid responsiveness & dynamic parameters",
  "Advanced cardiac output & microcirculation",
  "Shock titration & vasopressor protocols"]

},
{
  id: 2,
  title: "Workshop - POCUS IN CRITICAL CARE MEDICINE AT RAJIV GANDHI CANCER INSTITUTE AND RESEARCH CENTRE, ROHINI, DELHI",
  venue: "Rajiv Gandhi Cancer Institute and Research Centre, Rohini, Delhi",
  date: "13 Nov 2026",
  time: "9:00 AM - 5:00 PM",
  capacity: "35 participants",
  image: "/WhatsApp Image 2026-11-18 at 8.34.56 PM.jpeg",
  icon: <Stethoscope className="h-6 w-6 text-[#035D8E]" />,
  description: "Workshop - POCUS IN CRITICAL CARE MEDICINE AT RAJIV GANDHI CANCER INSTITUTE AND RESEARCH CENTRE, ROHINI, DELHI",
  topics: [
  "BLUE protocol for acute dyspnea & lung pathology",
  "FALLS & RUSH protocols in hemodynamic shock",
  "Bedside echocardiography in critical care",
  "VExUS score for venous congestion quantification",
  "Ultrasound-guided vascular access & procedures"]

},
{
  id: 3,
  title: "Workshop - ECMO AND EXTRACORPOREAL THERAPIES AT SIR GANGA RAM HOSPITAL, RAJINDER NAGAR, NEW DELHI",
  venue: "Sir Ganga Ram Hospital, Rajinder Nagar, New Delhi",
  date: "13 Nov 2026",
  time: "9:00 AM - 5:00 PM",
  capacity: "30 participants",
  image: "/WhatsApp Image 2026-11-18 at 8.34.56 PM (1).jpeg",
  icon: <Heart className="h-6 w-6 text-[#BA0A1E]" />,
  description: "Workshop - ECMO AND EXTRACORPOREAL THERAPIES AT SIR GANGA RAM HOSPITAL, RAJINDER NAGAR, NEW DELHI",
  topics: [
  "VA & VV ECMO physiology, indications & cannulation",
  "Live circuit management, troubleshooting & emergency drills",
  "ECCO2R and advanced CRRT integration",
  "Therapeutic Plasma Exchange (TPE) & hemoadsorption",
  "Anticoagulation monitoring & weaning strategies"]

},
{
  id: 4,
  title: "Workshop - MECHANICAL VENTILATION AND BRONCHOSCOPY IN ICU AT KAILASH HOSPITAL, SECTOR 27, NOIDA",
  venue: "Kailash Hospital, Sector 27, Noida",
  date: "13 Nov 2026",
  time: "9:00 AM - 5:00 PM",
  capacity: "35 participants",
  image: "/WhatsApp Image 2026-11-18 at 8.34.57 PM.jpeg",
  icon: <Wind className="h-6 w-6 text-[#035D8E]" />,
  description: "Workshop - MECHANICAL VENTILATION AND BRONCHOSCOPY IN ICU AT KAILASH HOSPITAL, SECTOR 27, NOIDA",
  topics: [
  "Advanced ventilation waveforms & asynchrony management",
  "Lung protective ventilation in ARDS & prone ventilation",
  "Difficult airway algorithms & supraglottic rescue",
  "Bedside flexible bronchoscopy & BAL in ICU",
  "Percutaneous tracheostomy & emergency airway drills"]

},
{
  id: 5,
  title: "Workshop - EXCELLENCE IN NURSING CRITICAL CARE AT SARVODAYA HOSPITAL, GREATER NOIDA",
  venue: "Sarvodaya Hospital, Greater Noida",
  date: "13 Nov 2026",
  time: "9:00 AM - 5:00 PM",
  capacity: "40 participants",
  image: "/WhatsApp Image 2026-11-18 at 8.34.57 PM (1).jpeg",
  icon: <Award className="h-6 w-6 text-[#BA0A1E]" />,
  description: "Workshop - EXCELLENCE IN NURSING CRITICAL CARE AT SARVODAYA HOSPITAL, GREATER NOIDA",
  topics: [
  "Bedside patient assessment & early warning triggers",
  "Oxygen therapy, high-flow & ventilator care bundles",
  "Arterial blood gas (ABG) & arrhythmia recognition",
  "Infection prevention bundles: CLABSI, CAUTI, VAP",
  "Emergency resuscitation & critical infusion safety"]

}];


export const dccs2026GalleryImages = [
{
  url: "/WhatsApp Image 2026-11-18 at 8.37.30 PM.jpeg",
  title: "DCCS 2026 Conference Inauguration",
  location: "India Habitat Centre, New Delhi",
  date: "14-15 November",
  caption: "Lighting the lamp, Souvenir Launch and faculty inauguration at The Stein Auditorium, India Habitat Centre."
},
{
  url: "/WhatsApp Image 2026-11-18 at 8.34.55 PM.jpeg",
  title: "Hemodynamic Monitoring Workshop",
  location: "Holy Family Hospital, Okhla",
  date: "13 Nov 2026",
  caption: "Workshop - HEMODYAMIC MONITORING WORKSHOP AT HOLY FAMILY HOSPITAL, OKHLA DELHI"
},
{
  url: "/WhatsApp Image 2026-11-18 at 8.34.56 PM.jpeg",
  title: "POCUS in ICU Workshop",
  location: "RGCI, Rohini, Delhi",
  date: "13 Nov 2026",
  caption: "Workshop - POCUS IN CRITICAL CARE MEDICINE AT RAJIV GANDHI CANCER INSTITUTE AND RESEARCH CENTRE, ROHINI, DELHI"
},
{
  url: "/WhatsApp Image 2026-11-18 at 8.34.56 PM (1).jpeg",
  title: "ECMO & Extracorporeal Workshop",
  location: "Sir Ganga Ram Hospital, New Delhi",
  date: "13 Nov 2026",
  caption: "Workshop - ECMO AND EXTRACORPOREAL THERAPIES AT SIR GANGA RAM HOSPITAL, RAJINDER NAGAR, NEW DELHI"
},
{
  url: "/WhatsApp Image 2026-11-18 at 8.34.57 PM.jpeg",
  title: "Mechanical Ventilation & Bronchoscopy",
  location: "Kailash Hospital, Sector 27, Noida",
  date: "13 Nov 2026",
  caption: "Workshop - MECHANICAL VENTILATION AND BRONCHOSCOPY IN ICU AT KAILASH HOSPITAL, SECTOR 27, NOIDA"
},
{
  url: "/WhatsApp Image 2026-11-18 at 8.34.57 PM (1).jpeg",
  title: "Excellence in Nursing Critical Care",
  location: "Sarvodaya Hospital, Greater Noida",
  date: "13 Nov 2026",
  caption: "Workshop - EXCELLENCE IN NURSING CRITICAL CARE AT SARVODAYA HOSPITAL, GREATER NOIDA"
}];
