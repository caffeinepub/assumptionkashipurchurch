import { Skeleton } from "@/components/ui/skeleton";
import { ImageIcon } from "lucide-react";
import { motion } from "motion/react";
import { useGetAllPhotos } from "../hooks/useQueries";

const SKELETON_KEYS = ["a", "b", "c", "d", "e", "f"];
const SKELETON_HEIGHTS = [180, 240, 200, 180, 300, 240];

export default function PhotoGallery() {
  const { data: photos, isLoading } = useGetAllPhotos();

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.25em] uppercase text-gold font-semibold mb-3">
            Our Community
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Photo Gallery
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-5" />
          <p className="text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
            Moments of fellowship, worship, and community life at Grace
            Community Church.
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
            data-ocid="gallery.loading_state"
          >
            {SKELETON_KEYS.map((k, idx) => (
              <div key={k} className="break-inside-avoid mb-4">
                <Skeleton
                  className="w-full rounded-lg"
                  style={{ height: `${SKELETON_HEIGHTS[idx]}px` }}
                />
                <Skeleton className="mt-2 h-4 w-2/3 rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && (!photos || photos.length === 0) && (
          <div
            className="flex flex-col items-center justify-center py-20 text-muted-foreground"
            data-ocid="gallery.empty_state"
          >
            <ImageIcon className="w-16 h-16 mb-4 opacity-30" />
            <p className="text-lg font-medium">No photos yet</p>
            <p className="text-sm mt-1">
              Check back soon for photos from our community.
            </p>
          </div>
        )}

        {/* Photo Grid — Masonry */}
        {!isLoading && photos && photos.length > 0 && (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
            {photos.map((photo, index) => (
              <motion.div
                key={String(photo.id)}
                className="break-inside-avoid mb-5"
                data-ocid={`gallery.item.${index + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 6) * 0.06 }}
              >
                <div className="group relative overflow-hidden rounded-lg shadow-sm border border-border bg-card">
                  <img
                    src={photo.blob.getDirectURL()}
                    alt={photo.title}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {photo.title && (
                    <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-white text-sm font-medium truncate">
                        {photo.title}
                      </p>
                    </div>
                  )}
                </div>
                {photo.title && (
                  <p className="mt-2 text-sm text-muted-foreground px-1 truncate">
                    {photo.title}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
