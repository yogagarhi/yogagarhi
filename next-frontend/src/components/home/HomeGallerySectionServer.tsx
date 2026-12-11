import { Camera } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getCloudinaryImage } from "@/utils/cloudinary";
import HomeGalleryViewerIsland from "./HomeGalleryViewerIsland";

const galleryImages = [
  getCloudinaryImage("gallery-1.png"),
  getCloudinaryImage("gallery-2-new.jpg"),
  getCloudinaryImage("gallery-3-new.jpg"),
  getCloudinaryImage("gallery-4-new.jpg"),
  getCloudinaryImage("gallery-5-latest.jpg"),
  getCloudinaryImage("gallery-6-new.jpg"),
  getCloudinaryImage("gallery-7.png"),
  getCloudinaryImage("gallery-8.png"),
];

export default async function HomeGallerySectionServer({ locale = "en", descOverride }: { locale?: string; descOverride?: string } = {}) {
  const t = await getTranslations({ locale, namespace: "home.gallery" });

  return (
    <section
      className="py-16 md:py-24 bg-secondary/20 overflow-hidden"
      style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 960px' }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-px bg-primary/40" />
            <Camera className="w-4 h-4 text-primary" />
            <span className="w-8 h-px bg-primary/40" />
          </div>
          <span className="text-amber-800 dark:text-amber-300 font-bold text-sm tracking-widest uppercase mb-3 block">
            {t("badge")}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t("title")}
          </h2>
        </div>

        <HomeGalleryViewerIsland
          galleryImages={galleryImages}
          badge={t("badge")}
          title={t("title")}
          practiceMeetsPurpose={t("practiceMeetsPurpose")}
          desc={descOverride ?? t("desc")}
          exploreGallery={t("exploreGallery")}
        />
      </div>
    </section>
  );
}
