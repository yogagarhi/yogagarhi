"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, GraduationCap, ChevronDown } from "lucide-react";
import { countryCodes } from "@/constants/formOptions";
import { useEnrollment } from "../EnrollmentDialog";
import { useIdText } from "#id-text";

import { useCourseDateOptions, FLEXIBLE_DATES_VALUE } from "@/utils/courseDateOptions";

const locations = ["Rishikesh", "Bali", "Varkala"];

// Pre-select the location when the form is opened from a Rishikesh, Bali or Varkala page.
const locationFromPath = (path: string | null) =>
  locations.find((l) => (path || "").toLowerCase().includes(l.toLowerCase())) || "";

const courses = [
  { value: "100hr", label: "100-Hour YTTC", group: "yttc" },
  { value: "200hr", label: "200-Hour YTTC", group: "yttc" },
  { value: "300hr", label: "300-Hour YTTC", group: "yttc" },
  { value: "3 Days Yoga Retreat", label: "3 Days Retreat", group: "retreat" },
  { value: "7 Days Yoga Retreat", label: "7 Days Retreat", group: "retreat" },
  { value: "14 Days Yoga Retreat", label: "14 Days Retreat", group: "retreat" },
];
// Retreat pages (/retreat/<location>[/<n>-days]) preselect the matching retreat, or nothing
// on a location hub page; every other page keeps the 200-hour default.
const courseFromPath = (path: string | null) => {
  const p = (path || "").toLowerCase();
  if (!/\/retreat(\/|$)/.test(p)) return "200hr";
  const days = /\/(\d+)-days(?:\/|$)/.exec(p)?.[1];
  const match = days ? courses.find((c) => c.value === `${days} Days Yoga Retreat`) : undefined;
  return match ? match.value : "";
};

const courseGroups = [
  { id: "yttc", label: "Yoga Teacher Training" },
  { id: "retreat", label: "Retreat" },
];

export default function EnrollmentModal() {
  const t = useTranslations("dialogs");
  const tCommon = useTranslations("common");
  const tPricing = useTranslations("course200.pricing");
  const locale = useLocale();
  const tx = useIdText();
  const { showEnrollDialog, setShowEnrollDialog } = useEnrollment();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "",
    phone: "",
    country: "",
    location: locationFromPath(pathname),
    course: courseFromPath(pathname),
    courseDate: "",
    accommodation: "",
    gender: "",
    referralSource: "",
    message: "",
  });

  // The modal lives in the layout, so re-read the page each time it opens.
  useEffect(() => {
    if (!showEnrollDialog) return;
    setFormData((prev) => ({
      ...prev,
      location: locationFromPath(pathname) || prev.location,
      course: courseFromPath(pathname),
      courseDate: "",
    }));
  }, [showEnrollDialog, pathname]);

  // Batch dates for the chosen course + location, else the next 18 months (never past months).
  const dateOptions = useCourseDateOptions({
    locale,
    location: formData.location,
    course: formData.course,
    flexibleLabel: tx("forms", FLEXIBLE_DATES_VALUE),
    selected: formData.courseDate,
    onInvalid: () => setFormData((prev) => ({ ...prev, courseDate: "" })),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid || isLoading) return;

    setIsLoading(true);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          language: locale,
          ...formData,
          _subject: `New Enrollment Request from ${formData.name}`,
          _autoresponder: "Namaste! Thank you for applying to YogaGarhi. We have received your enrollment request. Our admissions team will review your application and contact you within 24 hours with the next steps. We look forward to having you with us!"
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        // Small delay to allow the success UI to be seen before redirect
        setTimeout(() => {
          const thankYouUrl = locale === 'en' ? '/thank-you?type=enrollment' : `/${locale}/thank-you?type=enrollment`;
          router.push(thankYouUrl);
        }, 1500);
      } else {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to send enrollment');
      }
    } catch (error: any) {
      console.error("Error submitting enrollment:", error);
      toast({
        title: tx("forms", "Submission Failed"),
        description: error.message || tx("forms", "Please check your internet connection and try again."),
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleOpenChange = (open: boolean) => {
    setShowEnrollDialog(open);
    if (!open) {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        countryCode: "",
        phone: "",
        country: "",
        location: locationFromPath(pathname),
        course: courseFromPath(pathname),
        courseDate: "",
        accommodation: "",
        gender: "",
        referralSource: "",
        message: "",
      });
    }
  };

  const isFormValid = Boolean(
    formData.name.trim() &&
    formData.email.trim() &&
    formData.phone.trim() &&
    formData.countryCode &&
    formData.country &&
    formData.location &&
    formData.course &&
    formData.courseDate &&
    formData.accommodation &&
    formData.gender &&
    formData.referralSource
  );

  return (
    <Dialog open={showEnrollDialog} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg p-0 gap-0 overflow-hidden border-0 shadow-2xl bg-background [&>button]:!text-white [&>button]:!opacity-100 [&>button]:!bg-white/20 hover:[&>button]:!bg-white/30 [&>button]:!rounded-full [&>button]:!p-1.5 [&>button>svg]:!w-5 [&>button>svg]:!h-5 [&>button]:!right-5 [&>button]:!top-5 transition-all">
        {/* Premium Gradient Header */}
        <div className="bg-gradient-to-br from-primary to-primary/80 px-6 pt-8 pb-6 sm:px-8 text-primary-foreground relative">
          <div className="pr-8">
            <DialogTitle className="font-heading text-2xl sm:text-3xl font-bold mb-1 text-primary-foreground flex items-center gap-3">
              {isSubmitted ? (
                t("toastSuccess") || "Enrollment Successful!"
              ) : (
                <>
                  <GraduationCap className="w-8 h-8" />
                  {t("enrollTitle")}
                </>
              )}
            </DialogTitle>
            {!isSubmitted && (
              <p className="text-primary-foreground/80 text-sm">{t("enrollDesc")}</p>
            )}
          </div>
        </div>

        {isSubmitted ? (
          <div className="flex flex-col items-center justify-center py-12 px-6 space-y-6 bg-background">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center shadow-lg">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-heading text-xl font-bold text-foreground">
                {t("toastSuccess")}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("inboxNotice")}
              </p>
            </div>
            <div className="bg-secondary/50 rounded-2xl p-6 text-sm text-muted-foreground w-full border border-border space-y-2">
              <p className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                📧 <span className="font-semibold text-foreground">{formData.email}</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                📱 <span className="font-semibold text-foreground">{formData.countryCode} {formData.phone}</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                🎓 <span className="font-semibold text-foreground">{tx("forms", courses.find(c => c.value === formData.course)?.label || "")}{formData.location ? ` · ${tx("forms", formData.location)}` : ""}</span>
              </p>
            </div>
            <Button 
              onClick={() => handleOpenChange(false)}
              className="w-full h-12 rounded-xl font-bold"
            >
              {tCommon("continueExploring") || "Continue Exploring"}
            </Button>
          </div>
        ) : (
          <>
            {/* Scrollable Form Body */}
            <div className="px-6 sm:px-8 py-6 space-y-4 overflow-y-auto max-h-[65vh] bg-background">
              {/* Full Name */}
              <div className="space-y-1.5">
                <Label htmlFor="enroll-name" className="text-sm font-semibold text-foreground">{t("fullName")} <span className="text-destructive">*</span></Label>
                <Input
                  id="enroll-name"
                  placeholder={t("fullName")}
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="h-12 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus-visible:ring-0 transition-colors"
                  required
                />
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <Label htmlFor="enroll-email" className="text-sm font-semibold text-foreground">{t("email")} <span className="text-destructive">*</span></Label>
                <Input
                  id="enroll-email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="h-12 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus-visible:ring-0 transition-colors"
                  required
                />
              </div>

              {/* Contact / WhatsApp */}
              <div className="space-y-1.5">
                <Label htmlFor="enroll-phone" className="text-sm font-semibold text-foreground">{t("phone")} <span className="text-destructive">*</span></Label>
                <div className="flex gap-2">
                  <select
                    value={formData.countryCode}
                    onChange={(e) => handleChange("countryCode", e.target.value)}
                    className="w-28 px-2 h-12 rounded-xl border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors text-sm cursor-pointer"
                    required
                  >
                    <option value="" disabled>{locale === 'de' ? 'Vorwahl' : locale === 'fr' ? 'Indicatif' : locale === 'ja' ? '国番号' : tx("forms", "Code")}</option>
                    {countryCodes.map((country) => (
                      <option key={`${country.code}-${country.country}`} value={country.code}>
                        {country.flag} {country.code}
                      </option>
                    ))}
                  </select>
                  <Input
                    id="enroll-phone"
                    type="tel"
                    placeholder={t("phone")}
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="flex-1 h-12 rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus-visible:ring-0 transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Location */}
              <div className="space-y-1.5">
                <Label htmlFor="enroll-location" className="text-sm font-semibold text-foreground">{tx("forms", "Location")} <span className="text-destructive">*</span></Label>
                <div className="relative">
                  <select
                    id="enroll-location"
                    value={formData.location}
                    onChange={(e) => handleChange("location", e.target.value)}
                    className="w-full h-12 px-4 rounded-xl border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer text-sm"
                    required
                  >
                    <option value="">{t("select")}</option>
                    {locations.map((l) => (
                      <option key={l} value={l}>{tx("forms", l)}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              {/* Grid: Course and Date */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="enroll-course" className="text-sm font-semibold text-foreground">{t("course")} <span className="text-destructive">*</span></Label>
                  <div className="relative">
                    <select
                      id="enroll-course"
                      value={formData.course}
                      onChange={(e) => handleChange("course", e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer text-sm"
                      required
                    >
                      <option value="">{t("select")} {t("course")}</option>
                      {courseGroups.map((g) => (
                        <optgroup key={g.id} label={tx("forms", g.label)}>
                          {courses.filter((c) => c.group === g.id).map((course) => (
                            <option key={course.value} value={course.value}>
                              {tx("forms", course.label)}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="enroll-course-date" className="text-sm font-semibold text-foreground">{t("date")} <span className="text-destructive">*</span></Label>
                  <div className="relative">
                    <select
                      id="enroll-course-date"
                      value={formData.courseDate}
                      onChange={(e) => handleChange("courseDate", e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer text-sm"
                      required
                    >
                      <option value="">{t("choose")}</option>
                      {dateOptions.map((o, i) => (
                        <option key={`${o.value}-${i}`} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Grid: Room and Gender */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="enroll-accommodation" className="text-sm font-semibold text-foreground">{t("room")} <span className="text-destructive">*</span></Label>
                  <div className="relative">
                    <select
                      id="enroll-accommodation"
                      value={formData.accommodation}
                      onChange={(e) => handleChange("accommodation", e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer text-sm"
                      required
                    >
                      <option value="">{t("select")}</option>
                      <option value="Triple Sharing">{tx.has("forms", "Triple Sharing") ? tx("forms", "Triple Sharing") : tPricing("tripleSharing") || "Triple Sharing"}</option>
                      <option value="Double Sharing">{tx.has("forms", "Double Sharing") ? tx("forms", "Double Sharing") : tPricing("doubleSharing") || "Double Sharing"}</option>
                      <option value="Private Room">{tx.has("forms", "Private Room") ? tx("forms", "Private Room") : tPricing("privateRoom") || "Private Room"}</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="enroll-gender" className="text-sm font-semibold text-foreground">{t("gender")} <span className="text-destructive">*</span></Label>
                  <div className="relative">
                    <select
                      id="enroll-gender"
                      value={formData.gender}
                      onChange={(e) => handleChange("gender", e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer text-sm"
                      required
                    >
                      <option value="">{t("select")}</option>
                      <option value="Male">{t("male")}</option>
                      <option value="Female">{t("female")}</option>
                      <option value="Other">{t("others")}</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Country Input */}
              <div className="space-y-1.5">
                <Label htmlFor="enroll-country" className="text-sm font-semibold text-foreground">{t("country")} <span className="text-destructive">*</span></Label>
                <Input
                  id="enroll-country"
                  placeholder={t("country")}
                  value={formData.country}
                  onChange={(e) => handleChange("country", e.target.value)}
                  className="h-12 rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus-visible:ring-0 transition-colors"
                  required
                />
              </div>

              {/* Referral Source */}
              <div className="space-y-1.5">
                <Label htmlFor="enroll-referral" className="text-sm font-semibold text-foreground">{t("howHeard")} <span className="text-destructive">*</span></Label>
                <div className="relative">
                  <select
                    id="enroll-referral"
                    value={formData.referralSource}
                    onChange={(e) => handleChange("referralSource", e.target.value)}
                    className="w-full h-12 px-4 rounded-xl border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer text-sm"
                    required
                  >
                    <option value="">{t("select")}</option>
                    <option value="Google Search">{t("srcGoogle")}</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="YouTube">YouTube</option>
                    <option value="Friend/Family Referral">{t("srcRecommendation")}</option>
                    <option value="Other">{t("srcOther")}</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              {/* Message Body */}
              <div className="space-y-1.5">
                <Label htmlFor="enroll-message" className="text-sm font-semibold text-foreground">{t("messageOptional") || t("message")}</Label>
                <Textarea
                  id="enroll-message"
                  placeholder={t("placeholderMessage")}
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  className="rounded-xl border-2 border-border focus:border-primary focus-visible:ring-0 transition-colors resize-none"
                  rows={3}
                />
              </div>
            </div>

            {/* Sticky Action Footer */}
            <div className="px-6 sm:px-8 py-4 border-t border-border bg-background rounded-b-xl">
              <Button
                onClick={handleSubmit}
                className="w-full h-auto min-h-12 py-3 text-base font-bold rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 text-center whitespace-normal break-words"
                size="lg"
                disabled={isLoading || !isFormValid}
              >
                {isLoading ? (tCommon("loading") || "Submitting...") : t("submitApplication")}
              </Button>
              <p className="text-center text-[10px] text-muted-foreground mt-3 flex items-center justify-center gap-1.5 uppercase tracking-wider font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                {t("securityNote")}
              </p>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
