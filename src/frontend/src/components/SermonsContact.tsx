import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useGetAllSermons, useGetChurchInfo } from "../hooks/useQueries";

const DEFAULT_SERMONS = [
  {
    id: 1n,
    title: "Walking in the Light",
    pastor: "Pastor James Whitfield",
    series: "Living Letters Series",
    date: "March 23, 2026",
  },
  {
    id: 2n,
    title: "The God Who Restores",
    pastor: "Pastor Sarah Chen",
    series: "Psalms of Hope",
    date: "March 16, 2026",
  },
];

const SERMON_IMAGES = [
  "/assets/generated/sermon-1.dim_600x400.jpg",
  "/assets/generated/sermon-2.dim_600x400.jpg",
];

export default function SermonsContact() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);
  const { data: sermons, isLoading: sermonsLoading } = useGetAllSermons();
  const { data: churchInfo } = useGetChurchInfo();

  const displaySermons =
    sermons && sermons.length > 0 ? sermons : DEFAULT_SERMONS;
  const phone = churchInfo?.phone ?? "(217) 555-0182";
  const email = churchInfo?.email ?? "hello@assumptionkashipur.church";
  const addr1 = churchInfo?.addressLine1 ?? "248 Maple Grove Avenue";
  const addr2 = churchInfo?.addressLine2 ?? "Springfield, IL 62701";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="sermons" className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_420px] gap-12 items-start">
          {/* Sermon Library */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-3">
              Messages
            </p>
            <h2 className="font-display text-3xl font-bold uppercase text-foreground mb-6">
              Sermon Library
            </h2>
            {sermonsLoading ? (
              <div className="grid sm:grid-cols-2 gap-6">
                {[1, 2].map((k) => (
                  <Skeleton key={k} className="h-52 rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-6">
                {displaySermons.slice(0, 4).map((sermon, i) => (
                  <div
                    key={String(sermon.id)}
                    className="relative rounded-lg overflow-hidden shadow-card group cursor-pointer"
                    data-ocid={`sermons.item.${i + 1}`}
                  >
                    <img
                      src={SERMON_IMAGES[i % SERMON_IMAGES.length]}
                      alt={sermon.title}
                      className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-[10px] uppercase tracking-widest text-gold font-semibold mb-1">
                        {sermon.series}
                      </p>
                      <p className="text-white font-bold text-sm leading-snug mb-1">
                        {sermon.title}
                      </p>
                      <p className="text-white/70 text-xs">{sermon.pastor}</p>
                      <p className="text-white/50 text-[10px] mt-1">
                        {sermon.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <a
              href="#sermons"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline mt-6"
              data-ocid="sermons.link"
            >
              View Full Sermon Archive →
            </a>
          </motion.div>

          {/* Find Us + Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            id="visit"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-3">
              Directions
            </p>
            <h2 className="font-display text-3xl font-bold uppercase text-foreground mb-6">
              Find Us
            </h2>

            <div className="relative rounded-lg overflow-hidden shadow-card bg-sand border border-border mb-6 h-52 flex items-center justify-center">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, hsl(38 30% 80%) 0%, hsl(200 30% 75%) 100%)",
                }}
              />
              <div className="relative z-10 text-center">
                <MapPin className="w-8 h-8 text-navy mx-auto mb-2" />
                <p className="text-sm font-bold text-navy">
                  Assumptionkashipur Church
                </p>
                <p className="text-xs text-navy/70 mt-1">{addr1}</p>
                <p className="text-xs text-navy/70">{addr2}</p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 text-xs bg-white/80 text-navy font-semibold px-3 py-1 rounded-full hover:bg-white transition-colors"
                data-ocid="map.link"
              >
                Open in Maps
              </a>
            </div>

            <div className="bg-card rounded-lg shadow-card border border-border p-6">
              <h3 className="font-display text-lg font-bold text-foreground mb-4">
                Plan Your Visit
              </h3>
              {submitted ? (
                <div
                  className="text-center py-6"
                  data-ocid="visit.success_state"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center mx-auto mb-3">
                    <Send className="w-5 h-5 text-gold" />
                  </div>
                  <p className="font-semibold text-foreground">
                    We&apos;ll be in touch!
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    See you Sunday.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <Label
                      htmlFor="visit-name"
                      className="text-sm font-medium mb-1 block"
                    >
                      Your Name
                    </Label>
                    <Input
                      id="visit-name"
                      placeholder="First & Last Name"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      required
                      data-ocid="visit.input"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="visit-email"
                      className="text-sm font-medium mb-1 block"
                    >
                      Email Address
                    </Label>
                    <Input
                      id="visit-email"
                      type="email"
                      placeholder="you@email.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      required
                      data-ocid="visit.input"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="bg-navy hover:bg-navy/90 text-white font-semibold tracking-wide w-full"
                    data-ocid="visit.submit_button"
                  >
                    Send Me Info
                  </Button>
                </form>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-gold" />
                <span>{phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-gold" />
                <span>{email}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
