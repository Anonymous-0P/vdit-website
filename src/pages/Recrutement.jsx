import React from "react";
import { Download } from "lucide-react";
import { PageHero } from "./About";

const Recrutement = () => {
  return (
    <main>
      <PageHero
        title="Recruitment"
        sub="Share your profile with KLS VDIT"
        image="/Campus/hero.jpg"
      />

      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
        {/* Left Side: Notification Info & Advertisement Image */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 space-y-4">
          <div className="space-y-1 text-amber-900 text-sm sm:text-base">
            <p><strong>Notification No:</strong> KLSVDIT/2026/07</p>
            <p><strong>Date:</strong> 30-07-2026</p>
            <p><strong>Last Date:</strong> Within 7 days from the date of advertisement.</p>
          </div>
          <div className="border-t border-amber-200/60 pt-4 flex justify-center">
            <a href="/recruitment-ad.jpg" target="_blank" rel="noopener noreferrer" title="Click to view full image" className="block w-full max-w-md">
              <img
                src="/recruitment-ad.jpg"
                alt="KLS VDIT Recruitment Advertisement"
                className="w-full h-auto border border-amber-200/80 rounded shadow-sm hover:shadow-md transition-shadow duration-200 cursor-zoom-in"
              />
            </a>
          </div>
        </div>

        {/* Right Side: PDF Application Downloads */}
        <div className="space-y-4 md:sticky md:top-6">
          <h3 className="text-2xl text-brand font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Download Application Forms
          </h3>
          <p className="text-sm text-[#3a3a3a]/80 leading-relaxed mb-6">
            Please download the relevant application form below, fill it out completely, and submit it along with copies of your testimonials as indicated in the advertisement instructions.
          </p>
          <div className="space-y-3">
            <a
              href="/downloads/application_non_teaching_staff.pdf"
              download
              className="w-full bg-brand text-surface py-3 text-base font-semibold hover:bg-brand-dark transition flex items-center justify-center gap-2 rounded shadow-sm"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <Download size={18} /> Application for non-teaching staff
            </a>
            <a
              href="/downloads/application_assistant_professor.pdf"
              download
              className="w-full bg-brand text-surface py-3 text-base font-semibold hover:bg-brand-dark transition flex items-center justify-center gap-2 rounded shadow-sm"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <Download size={18} /> Application for Assistant Professor
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Recrutement;
