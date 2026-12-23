import React from "react";
import SwipableEventImage from "@/components/SwipableEventImage";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Calendar,
    MapPin,
    Clock,
    Users,
    Star,
    ExternalLink,
    ArrowRight,
    Sparkles,
    Award,
    Globe,
    Zap,
    Brain,
    FileText,
    Download,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const EventsCarousel = () => {
    const navigate = useNavigate();
    const events = [
        {
            id: 114,
            title: "Critical Care Roundtable II – Oxygen Therapy & Devices (Live Zoom Webinar)",
            date: "Dec 22, 2026",
            time: "07:00 PM – 08:00 PM IST (Mumbai, Kolkata, New Delhi)",
            location: "Zoom Meeting (ID: 842 9429 2313 | Passcode: 785494)",
            attendees: "IDCCM | IFCCM | DrNB | EDIC Candidates",
            image: "/Webinar.pdf",
            brochureUrl: "/Webinar.pdf",
            description:
                "ISCCM Delhi Chapter invites you to a scheduled Live Interactive Webinar on 'Oxygen Therapy & Devices' (Critical Care Roundtable II) on Tuesday, Dec 22, 2026 at 07:00 PM IST. Speaker & Course Convener: Dr. Akhil Taneja; Series Moderator: Dr. Rajesh Pande; Panellists: Dr. Prateek Koolwal, Dr. Ruchi Gupta & Dr. Nirdesh Thakore.",
            featured: true,
            type: "Live Zoom Webinar",
            speakers: [
                "Dr. Akhil Taneja",
                "Dr. Rajesh Pande",
                "Dr. Prateek Koolwal",
                "Dr. Ruchi Gupta",
                "Dr. Nirdesh Thakore",
            ],
            price: "",
            highlights: [
                "Topic: Oxygen Therapy Devices (O2 Therapy & Devices)",
                "Meeting ID: 842 9429 2313 | Passcode: 785494",
                "Academic Leads: Dr. Amit Goel & Dr. Anup Agarwal",
                "Series Coordinators: Dr. Anish Gupta & Dr. Prashant Singh",
            ],
            category: "Upcoming Event",
            registrationOpen: true,
            videoUrl: "",
            registrationUrl:
                "https://us06web.zoom.us/j/84294292313?pwd=2OUDDOl32obDcOVLBscTpNxnLvpWrS.1",
        },
        {
            id: 113,
            title: "Critical Care Roundtable – A Comprehensive Practical Viva Series",
            date: "Starting 22nd December 2026 (Every Tuesday)",
            time: "Every Tuesday | Live Online Interactive",
            location: "Live Online Interactive (SCCM Delhi-Noida)",
            attendees: "IDCCM | IFCCM | DrNB | EDIC Students",
            image: "/WhatsApp Image 2026-12-18 at 1.20.59 PM.jpeg",
            description:
                "An online academic initiative by SCCM Delhi-Noida: a comprehensive practical viva series in Critical Care Medicine — 'From Bedside Knowledge to Examination Excellence'. Moderated by Dr. Rajesh Pande, with Course Convener Dr. Akhil Taneja, Academic Leads Dr. Amit Goel & Dr. Anup Agarwal, and Series Co-ordinators Dr. Anish Gupta & Dr. Prashant Singh.",
            featured: true,
            type: "Online Academic Series",
            speakers: [
                "Dr. Rajesh Pande",
                "Dr. Akhil Taneja",
                "Dr. Amit Goel",
                "Dr. Anup Agarwal",
                "Dr. Anish Gupta",
                "Dr. Prashant Singh",
            ],
            price: "",
            highlights: [
                "Exam-oriented table viva & equipment/instrument spotters",
                "Data interpretation (ABG, ECG, imaging, waveforms, etc.)",
                "Procedural & troubleshooting viva, clinical scenarios & applied reasoning",
                "Mock viva and personalised feedback with expert faculty",
            ],
            category: "Upcoming Event",
            registrationOpen: true,
            videoUrl: "",
            registrationUrl: "",
        },
    ];

    const handleRegisterClick = (eventId) => {
        navigate("/events");
    };

    const handleBrochureDownload = () => {
        window.open("/Brochure.pdf", "_blank");
    };

    return (
        <section
            className="py-8 bg-gradient-to-br from-slate-50 via-blue-50/30 to-red-50/20 relative overflow-hidden"
            id="events">
            {/* Background decorative elements */}
            <div className="absolute inset-0 bg-[url('data:image/svg%2Bxml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23035D8E%22 fill-opacity=%220.03%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
            <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-blue-200/20 to-red-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-red-200/20 to-blue-200/20 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#035D8E]/10 to-[#BA0A1E]/10 px-4 py-2 rounded-full mb-4">
                        <Sparkles className="w-4 h-4 text-[#BA0A1E]" />
                        <span className="text-sm font-medium text-[#035D8E]">
                            Featured Events
                        </span>
                    </div>

                    <h2 className="text-5xl font-bold bg-gradient-to-r from-[#035D8E] to-[#BA0A1E] bg-clip-text text-transparent mb-6">
                        Upcoming Events
                    </h2>

                    <div className="w-24 h-1 bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] mx-auto mb-6 rounded-full"></div>

                    <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
                        Join our educational programs, workshops, and
                        conferences designed to advance your critical care
                        expertise
                    </p>
                </div>



                {/* Original Carousel for other events */}
                {events.length > 0 && (
                    <div className="max-w-7xl mx-auto">
                        <Carousel
                            className="w-full"
                            opts={{ align: "start", loop: true }}>
                            <CarouselContent className={`-ml-2 md:-ml-4 ${events.length === 1 ? "justify-center" : ""}`}>
                                {events.map((event) => (
                                    <CarouselItem
                                        key={event.id}
                                        className={`pl-2 md:pl-4 basis-full ${events.length === 1 ? "md:basis-1/2 lg:basis-1/3" : "md:basis-1/2 lg:basis-1/3"}`}>
                                        <Card className="h-full max-w-[360px] mx-auto border-0 shadow-2xl bg-white/90 backdrop-blur-sm hover:shadow-3xl transition-all duration-500 hover:scale-[1.02] overflow-hidden group flex flex-col">
                                            <CardContent className="p-0 flex flex-col h-full">
                                                <div className="relative h-56 w-full overflow-hidden shrink-0 bg-white border-b border-gray-100/50 group/image">
                                                    {event.image.endsWith(".pdf") ? (
                                                        <object
                                                            data={`${event.image}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                                                            type="application/pdf"
                                                            aria-label={event.title}
                                                            className="w-full h-[640px] pointer-events-none bg-white">
                                                            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#035D8E] to-[#BA0A1E] text-white p-4 text-center">
                                                                <FileText className="w-10 h-10 mb-2" />
                                                                <p className="font-bold text-sm line-clamp-2">
                                                                    {event.title}
                                                                </p>
                                                                <p className="text-xs text-white/80 mt-1">
                                                                    {event.date}
                                                                </p>
                                                            </div>
                                                        </object>
                                                    ) : event.images && event.images.length > 1 ? (
                                                        <SwipableEventImage
                                                            images={event.images}
                                                            image={event.image}
                                                            alt={event.title}
                                                            compact={true}
                                                            fitMode="cover"
                                                        />
                                                    ) : (
                                                        <img
                                                            src={event.image}
                                                            alt={event.title}
                                                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                                        />
                                                    )}

                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                                    {/* Top Left Badge: Featured */}
                                                    {event.featured && (
                                                        <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-md pointer-events-none z-10">
                                                            {event.id === 2 ? (
                                                                <Brain className="w-3.5 h-3.5" />
                                                            ) : (
                                                                <Star className="w-3.5 h-3.5 fill-white" />
                                                            )}
                                                            <span>
                                                                {event.id === 2 ? "Quiz Round 2" : "Featured"}
                                                            </span>
                                                        </div>
                                                    )}

                                                    {event.id === 8 && (
                                                        <div className="absolute top-3 left-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-md pointer-events-none z-10">
                                                            <Brain className="w-3.5 h-3.5" />
                                                            <span>Quiz Round 1</span>
                                                        </div>
                                                    )}

                                                    {/* Top Right Badge: Registration Status */}
                                                    <div className="absolute top-3 right-3 pointer-events-none z-10">
                                                        <span
                                                            className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold shadow-md ${
                                                                event.registrationOpen
                                                                    ? "bg-emerald-600/95 text-white backdrop-blur-sm"
                                                                    : "bg-gray-700/90 text-gray-200 backdrop-blur-sm"
                                                            }`}>
                                                            <span
                                                                className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                                                                    event.registrationOpen
                                                                        ? "bg-white animate-pulse"
                                                                        : "bg-gray-400"
                                                                }`}
                                                            />
                                                            {event.registrationOpen ? "Open" : "Closed"}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="p-5 flex flex-col flex-grow">
                                                    <div className="flex items-center gap-2 mb-3">
                                                        <Badge
                                                            variant="outline"
                                                            className="text-[#BA0A1E] border-[#BA0A1E] text-xs font-semibold">
                                                            {event.type}
                                                        </Badge>
                                                        {event.featured && (
                                                            <div className="flex items-center gap-1">
                                                                <Award className="w-3 h-3 text-yellow-500" />
                                                                <span className="text-xs text-yellow-600 font-medium">
                                                                    Premium
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <h3 className="text-lg font-bold text-[#035D8E] mb-3 line-clamp-2 min-h-[3.5rem] group-hover:text-[#BA0A1E] transition-colors duration-300">
                                                        {event.title}
                                                    </h3>

                                                    <div className="space-y-2 mb-6">
                                                        <div className="flex items-center text-gray-600 text-sm">
                                                            <Calendar className="h-4 w-4 mr-2 text-[#BA0A1E] shrink-0" />
                                                            <span className="font-medium">
                                                                {event.date}
                                                            </span>
                                                        </div>
                                                        {event.time && (
                                                            <div className="flex items-start text-gray-600 text-sm">
                                                                <Clock className="h-4 w-4 mr-2 mt-0.5 text-[#035D8E] shrink-0" />
                                                                <span className="line-clamp-1">
                                                                    {event.time}
                                                                </span>
                                                            </div>
                                                        )}
                                                        <div className="flex items-start text-gray-600 text-sm">
                                                            <MapPin className="h-4 w-4 mr-2 mt-0.5 text-[#BA0A1E] shrink-0" />
                                                            <span className="line-clamp-2">
                                                                {event.location}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="mt-auto space-y-2">
                                                        {event.registrationUrl && (
                                                            <Button
                                                                onClick={() =>
                                                                    window.open(
                                                                        event.registrationUrl,
                                                                        "_blank",
                                                                        "noopener,noreferrer"
                                                                    )
                                                                }
                                                                className="w-full bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] hover:from-[#035D8E] hover:to-[#BA0A1E] text-white text-sm py-2.5 shadow-lg hover:shadow-xl transition-all duration-300">
                                                                <span className="flex items-center justify-center gap-2">
                                                                    Join Zoom Meeting
                                                                    <ExternalLink className="w-4 h-4" />
                                                                </span>
                                                            </Button>
                                                        )}
                                                        <div className="flex gap-2">
                                                            {event.brochureUrl && (
                                                                <Button
                                                                    variant="outline"
                                                                    onClick={() =>
                                                                        window.open(
                                                                            event.brochureUrl,
                                                                            "_blank",
                                                                            "noopener,noreferrer"
                                                                        )
                                                                    }
                                                                    className="flex-1 border-[#035D8E] text-[#035D8E] hover:bg-[#035D8E] hover:text-white text-sm py-2">
                                                                    <FileText className="w-4 h-4 mr-1.5" />
                                                                    Flyer PDF
                                                                </Button>
                                                            )}
                                                            <Button
                                                                variant={event.registrationUrl ? "outline" : "default"}
                                                                onClick={() =>
                                                                    handleRegisterClick(
                                                                        event.id
                                                                    )
                                                                }
                                                                className={
                                                                    event.registrationUrl
                                                                        ? "flex-1 border-[#BA0A1E] text-[#BA0A1E] hover:bg-[#BA0A1E] hover:text-white text-sm py-2"
                                                                        : "w-full bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] hover:from-[#035D8E] hover:to-[#BA0A1E] text-white text-sm py-2.5 shadow-lg hover:shadow-xl transition-all duration-300 group/btn"
                                                                }>
                                                                <span className="flex items-center justify-center gap-2">
                                                                    View More
                                                                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                                                                </span>
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            {events.length > 1 && (
                                <>
                                    <CarouselPrevious className="left-2 bg-white/90 hover:bg-white shadow-lg border-0 text-[#035D8E] hover:text-[#BA0A1E] transition-colors duration-300" />
                                    <CarouselNext className="right-2 bg-white/90 hover:bg-white shadow-lg border-0 text-[#035D8E] hover:text-[#BA0A1E] transition-colors duration-300" />
                                </>
                            )}
                        </Carousel>
                    </div>
                )}

                {/* Call to action */}
                <div className="text-center mt-12">
                    <Button
                        onClick={() => handleRegisterClick(null)}
                        variant="outline"
                        className="border-2 border-[#035D8E] text-[#035D8E] hover:bg-[#035D8E] hover:text-white px-8 py-3 text-lg font-semibold transition-all duration-300 hover:scale-105">
                        View All Events
                        <ExternalLink className="w-5 h-5 ml-2" />
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default EventsCarousel;
