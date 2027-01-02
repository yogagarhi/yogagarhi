import { Star } from "lucide-react";
import { useIdText } from "#id-text";
import { GOOGLE_REVIEWS_CONFIG } from "@/constants/reviews";

/** Google rating above the review cards. Never shows a number of reviews. */
export default function GoogleRatingSummary() {
  const tx = useIdText();
  return (
    <div className="flex flex-col items-center gap-2 mb-2">
      <p className="font-heading text-4xl font-bold text-foreground">
        {tx("reviews", "{rating} on Google", { rating: GOOGLE_REVIEWS_CONFIG.rating })}
      </p>
      <div className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-sm text-muted-foreground">{tx("reviews", "Every review is 5 stars")}</p>
    </div>
  );
}
