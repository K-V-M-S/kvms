import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";

export function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 120% at 20% 0%, rgba(123,79,232,.16), transparent 65%)," +
            "radial-gradient(60% 110% at 90% 100%, rgba(15,191,147,.12), transparent 65%)",
        }}
      />
      <div className="shell py-28 lg:py-36">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <AnimatedHeading
            lines={["Have an idea that could", "make a difference?"]}
            className="display-md text-[clamp(32px,5vw,64px)] text-paper"
          />
          <div>
            <p className="measure-tight text-[17px] leading-[1.7] text-muted">
              Let&rsquo;s turn meaningful ideas into powerful technology. Tell
              us what you are trying to solve — we will tell you honestly
              whether we are the right people to build it.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-paper px-7 py-4 text-[15.5px] font-medium text-ink transition-all duration-400 hover:-translate-y-px hover:shadow-[0_18px_60px_-18px_rgba(238,242,251,.7)]"
            >
              Start a conversation
              <ArrowRight
                size={17}
                className="transition-transform duration-400 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
