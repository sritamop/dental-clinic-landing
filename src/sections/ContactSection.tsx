import { MapPin, Phone, Clock } from 'lucide-react';
import { AppointmentForm } from '@/components/AppointmentForm';
import { ScrollReveal } from '@/components/ScrollReveal';

export function ContactSection() {
  return (
    <section id="contact" className="bg-cream section-y section-x">
      <div className="content-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left column — Contact info */}
          <ScrollReveal x={-30} duration={0.9}>
            <div>
              <span className="text-label text-teal block mb-4">
                Visit Us
              </span>
              <h2 className="text-h2 text-charcoal whitespace-pre-line mb-6">
                Begin Your{"\n"}Journey Today
              </h2>
              <p className="text-body-large text-warm-gray mb-10">
                Ready to experience a new standard in dental care? Schedule your consultation and discover why patients trust Zenith Dental.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <div className="text-body text-charcoal">
                    <p>128 Harbor Drive, Suite 300</p>
                    <p>San Francisco, CA 94111</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <a
                    href="tel:+14155550147"
                    className="text-body text-teal hover:text-deep-teal transition-colors"
                  >
                    (415) 555-0147
                  </a>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <div className="text-body text-warm-gray">
                    <p>Mon–Fri: 8:00 AM – 6:00 PM</p>
                    <p>Sat: 9:00 AM – 2:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right column — Form */}
          <ScrollReveal x={30} duration={0.9} delay={0.2}>
            <AppointmentForm />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
