import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import { useGetAllServiceTimes } from "../hooks/useQueries";

const DEFAULT_SERVICES = [
  {
    id: 1n,
    time: "9:00 AM",
    day: "Sunday",
    serviceName: "Traditional Service",
    icon: "✝",
  },
  {
    id: 2n,
    time: "11:00 AM",
    day: "Sunday",
    serviceName: "Contemporary Service",
    icon: "🎵",
  },
  {
    id: 3n,
    time: "7:00 PM",
    day: "Wednesday",
    serviceName: "Bible Study",
    icon: "📖",
  },
  {
    id: 4n,
    time: "6:30 PM",
    day: "Friday",
    serviceName: "Youth Night",
    icon: "⚡",
  },
];

export default function ServiceTimes() {
  const { data: services, isLoading } = useGetAllServiceTimes();
  const items = services && services.length > 0 ? services : DEFAULT_SERVICES;

  return (
    <section className="relative z-10 -mt-14 pb-0">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {isLoading
            ? [1, 2, 3, 4].map((k) => (
                <Skeleton key={k} className="h-24 rounded-lg" />
              ))
            : items.map((s, i) => (
                <motion.div
                  key={String(s.id)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white rounded-lg shadow-card border border-border p-5 flex items-start gap-4"
                  data-ocid={`services.item.${i + 1}`}
                >
                  <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-lg shrink-0">
                    {s.icon}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
                      {s.day}
                    </p>
                    <p className="text-xl font-bold text-foreground">
                      {s.time}
                    </p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {s.serviceName}
                    </p>
                  </div>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
