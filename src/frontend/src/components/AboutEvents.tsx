import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useGetAllEvents, useGetChurchInfo } from "../hooks/useQueries";

const DEFAULT_EVENTS = [
  {
    id: 1n,
    month: "APR",
    day: "6",
    title: "Easter Sunday Celebration",
    timeDesc: "9 AM & 11 AM",
  },
  {
    id: 2n,
    month: "APR",
    day: "18",
    title: "Community Outreach Day",
    timeDesc: "10 AM – 2 PM",
  },
  {
    id: 3n,
    month: "MAY",
    day: "3",
    title: "Women's Retreat Weekend",
    timeDesc: "Fri – Sun",
  },
];

const DEFAULT_ABOUT =
  "For over 40 years, Assumptionkashipur Church has been a beacon of hope in our city. We believe in the transforming power of God's grace — welcoming people of every background into a vibrant, loving family of faith. Our mission is simple: Know God. Find Community. Make a Difference.";

export default function AboutEvents() {
  const { data: events, isLoading: eventsLoading } = useGetAllEvents();
  const { data: churchInfo } = useGetChurchInfo();

  const displayEvents = events && events.length > 0 ? events : DEFAULT_EVENTS;
  const aboutText = churchInfo?.aboutText ?? DEFAULT_ABOUT;

  return (
    <section id="about" className="bg-sand py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* About Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-3">
              Our Community
            </p>
            <h2 className="font-display text-3xl font-bold uppercase text-foreground mb-6">
              About Us
            </h2>
            <div className="w-full rounded-lg overflow-hidden mb-6 shadow-card">
              <img
                src="/assets/generated/church-about.dim_600x400.jpg"
                alt="Church congregation"
                className="w-full h-56 object-cover"
                loading="lazy"
              />
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {aboutText}
            </p>
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-gold transition-colors"
              data-ocid="about.link"
            >
              Learn Our Story <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Events Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            id="events"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-3">
              What&apos;s Coming Up
            </p>
            <h2 className="font-display text-3xl font-bold uppercase text-foreground mb-6">
              Upcoming Events
            </h2>
            {eventsLoading ? (
              <div className="flex flex-col gap-4">
                {[1, 2, 3].map((k) => (
                  <Skeleton key={k} className="h-24 rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {displayEvents.map((event, i) => (
                  <div
                    key={String(event.id)}
                    className="bg-white rounded-lg shadow-card border border-border p-5 flex gap-5 items-start hover:shadow-card-hover transition-shadow"
                    data-ocid={`events.item.${i + 1}`}
                  >
                    <div className="flex flex-col items-center justify-center w-14 h-14 rounded-lg bg-gold/10 shrink-0">
                      <p className="text-[10px] font-bold tracking-widest text-gold uppercase">
                        {event.month}
                      </p>
                      <p className="text-2xl font-bold text-foreground leading-none">
                        {event.day}
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-base leading-snug">
                        {event.title}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {event.timeDesc}
                      </p>
                      <a
                        href="#events"
                        className="text-xs text-gold font-semibold hover:underline mt-2 inline-block"
                        data-ocid="events.link"
                      >
                        Learn More →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
