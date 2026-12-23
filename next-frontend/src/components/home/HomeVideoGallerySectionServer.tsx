import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import HomeVideoTileIsland from "./HomeVideoTileIsland";

const videoIds = ["ipnGYnma1mI", "dIuGniJZpFs", "6JllDeF3WzY", "0-uWiqJgw7Y"];

export default async function HomeVideoGallerySectionServer({ locale = "en" }: { locale?: string } = {}) {
  const t = await getTranslations({ locale, namespace: "home.videoGallery" });
  const videoTitles = [t("v1Title"), t("v2Title"), t("v3Title"), t("v4Title")];
  const shortsLabel = t("shorts");

  return (
    <section
      className="py-20 bg-background overflow-hidden relative"
      style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 3010px' }}
    >
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-3">
            {t("badge")}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t("title")}
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            {t("desc")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {videoIds.map((id, idx) => (
            <HomeVideoTileIsland
              key={id}
              id={id}
              title={videoTitles[idx] || "Ashram Life"}
              shortsLabel={shortsLabel}
              hiddenOnMobile={idx > 0}
            />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/gallery"
            prefetch={false}
            className="inline-flex items-center justify-center gap-2 bg-[#2D7A70] text-white px-7 py-3 rounded-full text-sm font-bold shadow-md hover:bg-[#23635b] transition-colors"
          >
            <span>{t("watchAll")}</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
