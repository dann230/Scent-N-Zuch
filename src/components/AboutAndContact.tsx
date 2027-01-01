import { MessageCircle, Phone, ShieldCheck, Truck, Gift } from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_RAW,
  buildWhatsAppUrl,
} from '../data/products';
import { WordReveal, ScrollReveal, GoldLine } from './MotionPrimitives';

export function AboutAndContact() {
  return (
    <>
      {/* About Scent N Zuch */}
      <section
        id="about"
        className="scroll-mt-20 border-t border-[#efe7d8] bg-[#fcfbf9] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Official Scent N Zuch Brand Emblem */}
            <ScrollReveal
              direction="up"
              className="flex justify-center lg:col-span-5"
            >
              <div className="relative w-full max-w-[400px] overflow-hidden rounded-2xl border border-[#e7dcc6] bg-[#faf3eb] p-6 shadow-[0_24px_60px_-30px_rgba(143,107,32,0.35)]">
                <img
                  src="/assets/aistudio/image_b5155024.png"
                  alt="Scent N Zuch official logo emblem"
                  className="aspect-square w-full object-contain"
                />
              </div>
            </ScrollReveal>

            {/* About Copy */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="down">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8f6b20]">
                  About Scent N Zuch
                </p>
              </ScrollReveal>

              <WordReveal
                as="h2"
                direction="up"
                highlightWords={['Every', 'Story.']}
                text="Every Fragrance Tells a Story."
                className="mt-2 font-display text-4xl font-normal leading-[1.08] text-[#141210] sm:text-5xl"
              />

              <ScrollReveal direction="up" delay={0.18}>
                <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.82] text-[#4e4840] sm:text-[16.5px]">
                  At Scent N Zuch, we believe every fragrance tells a story. We
                  offer authentic, high-quality perfumes carefully selected to
                  help you express your personality, confidence, and style.
                  Whether you&apos;re looking for a signature scent for everyday
                  wear or a luxurious fragrance for special occasions, Scent N
                  Zuch has the perfect match for you.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="down" delay={0.28}>
                <p className="mt-5 font-display text-2xl italic leading-snug text-[#141210] sm:text-[26px]">
                  &ldquo;Scent N Zuch — Smell Good, Feel Confident and Leave a
                  Lasting Impression.&rdquo;
                </p>
              </ScrollReveal>

              <GoldLine className="my-8 max-w-lg" delay={0.32} />

              {/* Unboxed Brand Pillars */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <ScrollReveal direction="up" delay={0.34}>
                  <div>
                    <ShieldCheck
                      className="mb-2.5 h-5 w-5 text-[#9a7225]"
                      strokeWidth={1.6}
                    />
                    <h3 className="font-sans text-sm font-semibold text-[#141210]">
                      100% Authentic
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6b645a]">
                      Original sealed designer and niche bottles sourced from
                      trusted distributors.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="up" delay={0.4}>
                  <div>
                    <Truck
                      className="mb-2.5 h-5 w-5 text-[#9a7225]"
                      strokeWidth={1.6}
                    />
                    <h3 className="font-sans text-sm font-semibold text-[#141210]">
                      Swift Delivery
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6b645a]">
                      Same-day delivery in Lagos and tracked dispatch nationwide
                      across Nigeria.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="up" delay={0.46}>
                  <div>
                    <Gift
                      className="mb-2.5 h-5 w-5 text-[#9a7225]"
                      strokeWidth={1.6}
                    />
                    <h3 className="font-sans text-sm font-semibold text-[#141210]">
                      Luxury Gifting
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6b645a]">
                      Complimentary gift notes and curated recommendations for
                      special occasions.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Concierge & WhatsApp Contact */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-[#efe7d8] bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-10">
          <ScrollReveal direction="down">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8f6b20]">
              Personal Concierge
            </p>
          </ScrollReveal>

          <WordReveal
            as="h2"
            direction="up"
            highlightWords={['Signature', 'Scent?']}
            text="Need Help Choosing Your Signature Scent?"
            className="mx-auto mt-2 max-w-2xl text-balance font-display text-4xl font-normal leading-[1.1] text-[#141210] sm:text-5xl"
          />

          <ScrollReveal direction="up" delay={0.2}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-[1.75] text-[#5e5850]">
              Speak directly with Scent N Zuch on WhatsApp or phone for
              personalized scent pairings, availability checks, bulk wedding or
              corporate gifting, and instant order confirmation.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3}>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={buildWhatsAppUrl(
                  'Hello Scent N Zuch! I would like to order or ask about a perfume.'
                )}
                target="_blank"
                rel="noreferrer"
                className="btn-gold inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full px-8 py-3 text-sm font-semibold tracking-[0.02em] sm:w-auto whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} />
                <span>WhatsApp {CONTACT_PHONE_DISPLAY}</span>
              </a>

              <a
                href={`tel:+${CONTACT_PHONE_RAW}`}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full border border-[#d6c5a3] bg-white px-8 py-3 text-sm font-medium text-[#141210] transition-colors hover:border-[#b88e38] hover:bg-[#faf8f4] sm:w-auto whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#9a7225]" strokeWidth={1.8} />
                <span>Call Us Directly</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
