import { MagneticLink } from "./MagneticLink";
import { Reveal, SplitText } from "./motion-primitives";

export function BookingCta() {
  return (
    <section id="booking" className="bg-charcoal px-6 py-32 text-ivory md:px-12 lg:py-52">
      <div className="mx-auto max-w-[1200px] text-center">
        <p className="label-xs text-ivory/40">08 &nbsp;/&nbsp; Appointments</p>
        <SplitText
          text="Ready for your next masterpiece?"
          className="mx-auto mt-10 max-w-3xl font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] tracking-[-0.02em] text-balance"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-10 max-w-md text-[0.95rem] leading-relaxed text-ivory/60">
            Four appointments a day, by reservation only. Tell us what you have in mind and
            we&rsquo;ll place you with the right artist.
          </p>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-8">
            <MagneticLink href="mailto:studio@lacque.atelier" variant="light">
              Book Appointment
            </MagneticLink>
            <a
              href="https://wa.me/00000000000"
              className="label-xs border-b border-ivory/30 pb-1 text-ivory/70 transition-colors duration-500 hover:border-ivory hover:text-ivory"
            >
              Book on WhatsApp
            </a>
          </div>
          <div className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-10 border-t border-ivory/15 pt-10 text-left sm:grid-cols-3">
            {[
              ["Membership", "Twelve visits a year, one held slot each month."],
              ["Gift Cards", "Presented in linen, redeemable against any ritual."],
              ["Consultation", "Twenty minutes, online, complimentary."],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="label-xs text-ivory/40">{k}</p>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-ivory/65">{v}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
