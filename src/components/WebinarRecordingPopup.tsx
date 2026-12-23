import React, { useEffect, useState } from 'react';
import { Calendar, ExternalLink, PlayCircle, Users } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

// To feature a different recording, update the details here.
// Changing the id makes the popup open again for returning visitors.
const RECORDING = {
  id: 'roundtable-2-oxygen-therapy',
  title: 'Critical Care Roundtable II – Oxygen Therapy & Devices',
  date: '22 December 2026',
  speakers: 'Dr. Akhil Taneja, Dr. Rajesh Pande, Dr. Prateek Koolwal, Dr. Ruchi Gupta & Dr. Nirdesh Thakore',
  url: 'https://drive.google.com/file/d/17dsw9yRAlCq9DExnkYuYSgy5YJdSGbnd/view?usp=sharing',
};

const SEEN_KEY = `webinar-recording-seen:${RECORDING.id}`;
const OPEN_DELAY_MS = 1200;

// Storage can be blocked by browser settings; the popup should still work.
const wasSeen = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
};

const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // Ignore: the popup may simply open again on the next page.
  }
};

interface WebinarRecordingPopupProps {
  /** Open the popup by itself once per browser session. The side tab is always shown. */
  autoOpen?: boolean;
}

const WebinarRecordingPopup: React.FC<WebinarRecordingPopupProps> = ({ autoOpen = false }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!autoOpen || wasSeen()) return;
    const timer = window.setTimeout(() => {
      markSeen();
      setOpen(true);
    }, OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [autoOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          markSeen();
          setOpen(true);
        }}
        aria-haspopup="dialog"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-[#BA0A1E] px-4 py-2.5 text-sm font-bold tracking-wide text-white shadow-xl ring-2 ring-white/80 transition-colors hover:bg-[#035D8E] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#035D8E] lg:bottom-auto lg:right-0 lg:top-[72%] lg:-translate-y-1/2 lg:rotate-180 lg:rounded-l-none lg:rounded-r-xl lg:px-3 lg:py-4 lg:[writing-mode:vertical-rl]"
      >
        <PlayCircle className="h-5 w-5 lg:rotate-180 motion-safe:animate-pulse" aria-hidden="true" />
        Webinar Recording
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] w-[calc(100%-2rem)] gap-0 overflow-y-auto rounded-2xl border-0 p-0 [&>button:last-child]:text-white [&>button:last-child]:opacity-100">
          <DialogHeader className="space-y-3 bg-gradient-to-r from-[#BA0A1E] to-[#035D8E] p-6 pr-12 text-left text-white">
            <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
              Recording now available
            </span>
            <DialogTitle className="text-xl font-bold leading-snug sm:text-2xl">{RECORDING.title}</DialogTitle>
            <DialogDescription className="text-white/90">
              Missed the live webinar? Watch the full session at your convenience.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 p-6">
            <div className="space-y-3 text-sm text-gray-700">
              <p className="flex items-start gap-3">
                <Calendar className="h-5 w-5 shrink-0 text-[#035D8E]" aria-hidden="true" />
                <span>{RECORDING.date}</span>
              </p>
              <p className="flex items-start gap-3">
                <Users className="h-5 w-5 shrink-0 text-[#035D8E]" aria-hidden="true" />
                <span>{RECORDING.speakers}</span>
              </p>
            </div>

            <a
              href={RECORDING.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#BA0A1E] px-6 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-[#035D8E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#035D8E] focus-visible:ring-offset-2"
            >
              <PlayCircle className="h-5 w-5" aria-hidden="true" />
              Watch Recording
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(opens Google Drive in a new tab)</span>
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default WebinarRecordingPopup;
