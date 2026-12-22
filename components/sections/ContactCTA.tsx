import { Mail, MessageCircle } from "lucide-react";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { ContactForm } from "./ContactForm";
import type { Service, StudioInfo } from "@/lib/types";

/** Closing section: gold field, oversized headline, enquiry form. */
export function ContactCTA({ studio, services, headingLevel = "h2" }: { studio: StudioInfo; services: Service[]; headingLevel?: "h1" | "h2" }) {
  return (
    <section data-theme="gold" id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-white text-ink">
      <div className="container-x py-24 md:py-36">
        <p className="eyebrow flex items-center gap-3 text-ink/60">
          <span>(08)</span> Start a project
        </p>
        <SplitReveal
          as={headingLevel}
          id="contact-title"
          className="display mt-6 text-[clamp(2.6rem,9.2vw,10.5rem)]"
          lines={[<>Let&apos;s make</>, <>something</>, <>matter.</>]}
        />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="max-w-sm text-lg leading-relaxed">
              Have an idea, a business or a brand ready for its next chapter? Let&apos;s talk.
            </p>
            <ul className="mt-10 space-y-3">
              <li>
                <a
                  href={`https://wa.me/${studio.whatsapp.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 border-b border-ink/20 py-4 transition-colors hover:border-ink"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-gold">
                    <MessageCircle className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.14em] text-ink/60">WhatsApp</span>
                    <span className="font-medium">{studio.whatsapp.display}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${studio.email}`} className="group flex items-center gap-4 border-b border-ink/20 py-4 transition-colors hover:border-ink">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-gold">
                    <Mail className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.14em] text-ink/60">Email</span>
                    <span className="font-medium">{studio.email}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm services={services} studio={studio} />
          </div>
        </div>
      </div>
    </section>
  );
}
