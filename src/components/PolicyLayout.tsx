import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageBanner from '@/components/PageBanner';
import { GRIEVANCE, ORG } from '@/config/privacy';

// Shared layout and text styles for the Privacy Policy, Terms and Data Rights pages.
const proseClasses = [
  'text-gray-700 leading-relaxed',
  '[&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#035D8E]',
  '[&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-gray-900',
  '[&_p]:mb-3 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-1',
  '[&_a]:text-[#035D8E] [&_a]:underline',
  '[&_table]:w-full [&_table]:text-sm [&_th]:border [&_th]:border-gray-300 [&_th]:bg-gray-100 [&_th]:p-2 [&_th]:text-left',
  '[&_td]:border [&_td]:border-gray-300 [&_td]:p-2 [&_td]:align-top'].
join(' ');

interface PolicyLayoutProps {
  title: string;
  subtitle?: string;
  lang?: string;
  children: React.ReactNode;
}

const PolicyLayout = ({ title, subtitle, lang = 'en', children }: PolicyLayoutProps) =>
<div className="min-h-screen bg-gray-50">
    <Navbar />
    <PageBanner title={title} subtitle={subtitle} />
    <main lang={lang} className="max-w-4xl mx-auto px-4 py-12">
      <div className={`rounded-lg bg-white p-6 md:p-10 shadow-sm ${proseClasses}`}>
        {children}
      </div>
    </main>
    <Footer />
  </div>;

/** Grievance Officer contact box, in English or Hindi. */
export const GrievanceBox = ({ hindi = false }: {hindi?: boolean;}) =>
<div className="my-5 rounded-md border-l-4 border-[#035D8E] bg-gray-50 p-5 [&_p]:mb-1">
    <p className="font-semibold text-gray-900">
      {hindi ? 'शिकायत अधिकारी (डेटा संरक्षण)' : 'Grievance Officer (Data Protection)'}, {ORG.brand}
    </p>
    {GRIEVANCE.name && <p>{hindi ? 'नाम' : 'Name'}: {GRIEVANCE.name}</p>}
    <p>{hindi ? 'ईमेल' : 'Email'}: <a href={`mailto:${GRIEVANCE.email}`}>{GRIEVANCE.email}</a></p>
    <p>{hindi ? 'फ़ोन' : 'Phone'}: <a href={`tel:${GRIEVANCE.phone.replace(/\s/g, '')}`}>{GRIEVANCE.phone}</a></p>
    <p>{hindi ? 'पता' : 'Address'}: {ORG.address}</p>
    <p>{hindi ? 'समय' : 'Hours'}: {hindi ? GRIEVANCE.hoursHi : GRIEVANCE.hours}</p>
  </div>;

export default PolicyLayout;
