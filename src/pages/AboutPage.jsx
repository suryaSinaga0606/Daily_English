import React, { useState } from 'react';
import { ChevronDown, BookOpen, Compass, Sparkles } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import SectionHeader from '../components/layout/SectionHeader';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { ABOUT_EDITORIAL_CONTENT } from '../data/mockStageOneData';

export default function AboutPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="space-y-14">
      <PageHeader
        eyebrow="Editorial & Pedagogy"
        title="About"
        editorialAccent="Daily English"
        badge="Modern Academic EdTech"
        description={ABOUT_EDITORIAL_CONTENT.manifestoLead}
      />

      {/* 1. Editorial Manifesto & Vision Pillars */}
      <section className="bg-white border border-[#E2E8F0] rounded-3xl p-7 sm:p-10 shadow-2xs space-y-8">
        <div className="max-w-3xl">
          <Badge tone="indigo" className="mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Our Vision & Philosophy
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
            {ABOUT_EDITORIAL_CONTENT.manifestoTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {ABOUT_EDITORIAL_CONTENT.visionPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] space-y-2.5"
            >
              <span className="font-mono text-xs font-bold text-[#4F46E5]">
                PILLAR 0{idx + 1}
              </span>
              <h3 className="text-base font-bold text-[#0F172A]">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Learning Methodology & Study Guide */}
      <section>
        <SectionHeader
          eyebrow="Learning Methodology"
          title="The Four-Step"
          editorialWord="Study Guide"
          subtitle="A repeatable daily cycle designed to convert passive grammar knowledge into active communicative fluency."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ABOUT_EDITORIAL_CONTENT.methodologySteps.map((item) => (
            <div
              key={item.step}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-2xs flex flex-col justify-between"
            >
              <div>
                <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#0F172A] text-white mb-4">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-bold text-[#0F172A] mb-2">
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Interactive FAQ Accordion */}
      <section className="max-w-4xl">
        <SectionHeader
          eyebrow="Frequently Asked Questions"
          title="Curriculum &"
          editorialWord="Platform Guide"
        />

        <div className="space-y-3">
          {ABOUT_EDITORIAL_CONTENT.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FAF9F5] transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#0F172A]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#475569] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#4F46E5]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#E2E8F0]/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="bg-[#0F172A] text-[#FAF9F5] rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-xl sm:text-2xl font-bold mb-2">
            Ready to begin your daily study cadence?
          </h2>
          <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
            Explore the CEFR Learning Path or jump straight into the 16 Tenses Matrix and Grammar Architecture.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Button
            to="/learning-path"
            variant="primary"
            icon={Compass}
            iconPosition="left"
          >
            Open Learning Path
          </Button>
          <Button
            to="/grammar"
            variant="outline"
            icon={BookOpen}
            iconPosition="left"
          >
            Browse Grammar
          </Button>
        </div>
      </section>
    </div>
  );
}
