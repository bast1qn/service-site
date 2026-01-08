import type { Metadata } from 'next';
import { Suspense } from 'react';
import SectionHeading from '@/components/shared/SectionHeading';
import ContactForm from '@/components/shared/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Bastian Giersch for your IT project. I respond to all inquiries within 24 hours.',
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[30vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-primary-900/20" />

        <div className="relative container mx-auto px-4 py-20 text-center z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Get In Touch
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Have a project in mind? Let's discuss how I can help.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section-padding bg-dark-950">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <SectionHeading
              title="Send Me a Message"
              subtitle="I respond to all inquiries within 24 hours"
            />

            <div className="bg-dark-900 border border-dark-700 rounded-lg p-6 md:p-8">
              <Suspense fallback={<div>Loading form...</div>}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Contact Methods */}
      <section className="section-padding bg-dark-900">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Other Ways to Reach Me"
            subtitle=""
          />

          <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-dark-800 border border-dark-700 rounded-lg p-6 text-center">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="text-lg font-bold mb-2">Email</h3>
              <p className="text-gray-400 text-sm mb-4">
                Direct email inquiries
              </p>
              <a
                href="mailto:contact@bastiangiersch.com"
                className="text-primary-400 hover:text-primary-300 transition-colors"
              >
                contact@bastiangiersch.com
              </a>
            </div>

            <div className="bg-dark-800 border border-dark-700 rounded-lg p-6 text-center">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-lg font-bold mb-2">Discord</h3>
              <p className="text-gray-400 text-sm mb-4">
                Quick questions & discussions
              </p>
              <p className="text-gray-300">
                Available on request
              </p>
            </div>
          </div>

          <div className="max-w-2xl mx-auto mt-8 bg-primary-900/20 border border-primary-700/50 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <svg
                className="w-6 h-6 text-primary-400 flex-shrink-0 mt-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <h4 className="font-semibold text-primary-400 mb-2">Response Time</h4>
                <p className="text-gray-300 text-sm">
                  I typically respond within 2-6 hours during business days (Mon-Fri, 9AM-6PM CET).
                  All inquiries receive a response within 24 hours guaranteed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
