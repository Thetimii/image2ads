"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Reveal } from "./studio/StudioMotion";
import { Icon } from "./studio/StudioIcons";

const faqs = [
  {
    q: "Do I need professional product photos?",
    a: "No. Start with a clear photo of your product, including one taken on your phone. Good lighting and a visible product give the AI a stronger starting point.",
  },
  {
    q: "How do I control the look of my ads?",
    a: "Use your prompt to describe the scene, mood, colors, lighting, and composition you want. Try different creative directions until you find a result that fits your brand.",
  },
  {
    q: "What can I create with Image2Ad?",
    a: "Create images from text or an existing photo. Every paid plan and credit pack also unlocks text-to-video, image-to-video and AI music.",
  },
  {
    q: "How do creative credits work?",
    a: "1 credit = 1 HD image. Nano Banana Pro images use 6 credits, an 8-second video 8 and a music track 3. Monthly plans add credits every month, yearly plans add the whole year upfront, and unused credits roll over. Prefer no subscription? One-time credit packs never expire.",
  },
  {
    q: "Can I try it before choosing a plan?",
    a: "Yes. Every new account gets 3 free images, no card required (free previews carry a small watermark). Choose a plan or a credit pack for HD downloads without watermark, video and music - everything you already made unlocks too.",
  },
  {
    q: "Can I cancel my subscription?",
    a: "Yes. Manage or cancel your subscription from Usage & Billing in your workspace. Plans renew at the end of each billing period (monthly or yearly) until canceled, and you keep your credits.",
  },
];
export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const id = "studio-faq-answer";
  return (
    <section id="faq" className="studio-faq studio-section">
      <div className="studio-container studio-faq-grid">
        <Reveal>
          <span className="studio-eyebrow">04 / A FEW GOOD QUESTIONS</span>
          <h2>
            A little clarity.
            <br />
            <span className="studio-muted">Before you create.</span>
          </h2>
          <p>
            Still curious about something?
            <br />
            We’re happy to help.
          </p>
          <Link href="/contact" className="studio-text-link">
            Let’s talk <Icon name="diagonal" width="17" height="17" />
          </Link>
        </Reveal>
        <Reveal className="studio-faq-list">
          {faqs.map((faq, index) => (
            <div
              className={`studio-faq-item ${open === index ? "is-open" : ""}`}
              key={faq.q}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={open === index}
                  aria-controls={`${id}-${index}`}
                  onClick={() => setOpen(open === index ? null : index)}
                >
                  <span className="studio-faq-number">0{index + 1}</span>
                  {faq.q}
                  <span className="studio-faq-plus">
                    <Icon name="plus" width="20" height="20" />
                  </span>
                </button>
              </h3>
              {/* Always rendered, so the answer is part of the HTML while closed. */}
              <motion.div
                id={`${id}-${index}`}
                initial={false}
                animate={
                  open === index
                    ? { height: "auto", opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.25 }}
                style={{ overflow: "hidden" }}
                inert={open !== index}
              >
                <p>{faq.a}</p>
              </motion.div>
            </div>
          ))}
        </Reveal>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />
    </section>
  );
}
