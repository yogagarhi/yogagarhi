"use client";
import { useState } from "react";
import { useLocale } from "next-intl";
import { useIdText } from "#id-text";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/lazy-dialog";

export default function WebinarButtonIsland() {
  const locale = useLocale();
  const tx = useIdText();
  const [showWebinarDialog, setShowWebinarDialog] = useState(false);
  const [showWebinarThankYou, setShowWebinarThankYou] = useState(false);
  const [webinarForm, setWebinarForm] = useState({
    name: '',
    email: '',
    timezone: '',
    date: '',
    time: ''
  });

  const isWebinarFormComplete = webinarForm.name && webinarForm.email && webinarForm.timezone && webinarForm.date && webinarForm.time;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          language: locale,
          ...webinarForm,
          _subject: `New Webinar Registration: ${webinarForm.name}`,
          _autoresponder: "Namaste! You have successfully registered for our Free Orientation Webinar. We will send you the join link and further details shortly. See you there!"
        }),
      });

      if (response.ok) {
        setShowWebinarDialog(false);
        setShowWebinarThankYou(true);
      } else {
        throw new Error('Failed to send registration');
      }
    } catch (error) {
      console.error(error);
      alert(tx("forms", "Something went wrong. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Dialog open={showWebinarDialog} onOpenChange={setShowWebinarDialog}>
        <DialogTrigger asChild>
          <Button size="lg" className="bg-primary-foreground text-foreground hover:bg-primary-foreground/90">
            {tx("forms", "Register for Free Webinar")}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl text-center">
              {tx("forms", "Register for Free Webinar")}
            </DialogTitle>
            <DialogDescription className="text-center text-muted-foreground text-sm">
              {tx("forms", "Fill in your details to join our live orientation session")}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">

            {/* Name */}
            <div>
              <label htmlFor="webinar-name" className="text-sm font-medium text-foreground mb-1 block">
                {tx("forms", "Full Name") + " "}<span className="text-destructive">*</span>
              </label>
              <input
                id="webinar-name"
                type="text"
                placeholder={tx("forms", "Enter your full name")}
                aria-label={tx("forms", "Full Name")}
                required
                value={webinarForm.name}
                onChange={(e) => setWebinarForm(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="webinar-email" className="text-sm font-medium text-foreground mb-1 block">
                {tx("forms", "Email Address") + " "}<span className="text-destructive">*</span>
              </label>
              <input
                id="webinar-email"
                type="email"
                placeholder={tx("forms", "Enter your email")}
                aria-label={tx("forms", "Email Address")}
                required
                value={webinarForm.email}
                onChange={(e) => setWebinarForm(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Timezone */}
            <div>
              <label htmlFor="webinar-timezone" className="text-sm font-medium text-foreground mb-1 block">
                {tx("forms", "Your Timezone") + " "}<span className="text-destructive">*</span>
              </label>
              <select
                id="webinar-timezone"
                aria-label={tx("forms", "Your Timezone")}
                required
                value={webinarForm.timezone}
                onChange={(e) => setWebinarForm(prev => ({ ...prev, timezone: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">{tx("forms", "Select your timezone")}</option>
                <option value="UTC-12:00">{tx("forms", "(UTC-12:00) Baker Island")}</option>
                <option value="UTC-11:00">{tx("forms", "(UTC-11:00) American Samoa")}</option>
                <option value="UTC-10:00">{tx("forms", "(UTC-10:00) Hawaii")}</option>
                <option value="UTC-09:00">{tx("forms", "(UTC-09:00) Alaska")}</option>
                <option value="UTC-08:00">{tx("forms", "(UTC-08:00) Pacific Time (US & Canada)")}</option>
                <option value="UTC-07:00">{tx("forms", "(UTC-07:00) Mountain Time (US & Canada)")}</option>
                <option value="UTC-06:00">{tx("forms", "(UTC-06:00) Central Time (US & Canada)")}</option>
                <option value="UTC-05:00">{tx("forms", "(UTC-05:00) Eastern Time (US & Canada)")}</option>
                <option value="UTC-04:00">{tx("forms", "(UTC-04:00) Atlantic Time (Canada)")}</option>
                <option value="UTC-03:00">{tx("forms", "(UTC-03:00) Buenos Aires, São Paulo")}</option>
                <option value="UTC-02:00">{tx("forms", "(UTC-02:00) Mid-Atlantic")}</option>
                <option value="UTC-01:00">{tx("forms", "(UTC-01:00) Azores")}</option>
                <option value="UTC+00:00">{tx("forms", "(UTC+00:00) London, Dublin, Lisbon")}</option>
                <option value="UTC+01:00">{tx("forms", "(UTC+01:00) Berlin, Paris, Rome, Madrid")}</option>
                <option value="UTC+02:00">{tx("forms", "(UTC+02:00) Cairo, Athens, Istanbul")}</option>
                <option value="UTC+03:00">{tx("forms", "(UTC+03:00) Moscow, Nairobi, Kuwait")}</option>
                <option value="UTC+03:30">{tx("forms", "(UTC+03:30) Tehran")}</option>
                <option value="UTC+04:00">{tx("forms", "(UTC+04:00) Dubai, Abu Dhabi")}</option>
                <option value="UTC+04:30">{tx("forms", "(UTC+04:30) Kabul")}</option>
                <option value="UTC+05:00">{tx("forms", "(UTC+05:00) Karachi, Tashkent")}</option>
                <option value="UTC+05:30">{tx("forms", "(UTC+05:30) Mumbai, New Delhi, Kolkata")}</option>
                <option value="UTC+05:45">{tx("forms", "(UTC+05:45) Kathmandu")}</option>
                <option value="UTC+06:00">{tx("forms", "(UTC+06:00) Dhaka, Almaty")}</option>
                <option value="UTC+06:30">{tx("forms", "(UTC+06:30) Yangon")}</option>
                <option value="UTC+07:00">{tx("forms", "(UTC+07:00) Bangkok, Jakarta, Hanoi")}</option>
                <option value="UTC+08:00">{tx("forms", "(UTC+08:00) Singapore, Kuala Lumpur, Bali")}</option>
                <option value="UTC+09:00">{tx("forms", "(UTC+09:00) Tokyo, Seoul")}</option>
                <option value="UTC+09:30">{tx("forms", "(UTC+09:30) Adelaide")}</option>
                <option value="UTC+10:00">{tx("forms", "(UTC+10:00) Sydney, Melbourne")}</option>
                <option value="UTC+11:00">{tx("forms", "(UTC+11:00) Solomon Islands")}</option>
                <option value="UTC+12:00">{tx("forms", "(UTC+12:00) Auckland, Fiji")}</option>
                <option value="UTC+13:00">{tx("forms", "(UTC+13:00) Samoa, Tonga")}</option>
              </select>
            </div>

            {/* Preferred Date */}
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">
                {tx("forms", "Preferred Date") + " "}<span className="text-destructive">*</span>
              </label>
              <input
                type="date"
                required
                value={webinarForm.date}
                onChange={(e) => setWebinarForm(prev => ({ ...prev, date: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Preferred Time */}
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">
                {tx("forms", "Preferred Time") + " "}<span className="text-destructive">*</span>
              </label>
              <select
                required
                value={webinarForm.time}
                onChange={(e) => setWebinarForm(prev => ({ ...prev, time: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">{tx("forms", "Select preferred time")}</option>
                <option value="morning">{tx("forms", "Morning (8:00 AM - 12:00 PM)")}</option>
                <option value="afternoon">{tx("forms", "Afternoon (12:00 PM - 4:00 PM)")}</option>
                <option value="evening">{tx("forms", "Evening (4:00 PM - 8:00 PM)")}</option>
              </select>
            </div>

            <Button
              type="submit"
              className={`w-full transition-all ${isWebinarFormComplete ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-muted text-muted-foreground cursor-not-allowed'}`}
              size="lg"
              disabled={!isWebinarFormComplete || isSubmitting}
            >
              {isSubmitting ? tx("forms", "Registering...") : tx("forms", "Register Now")}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              {tx("forms", "You'll receive a confirmation email with the webinar link")}
            </p>
          </form>
        </DialogContent>
      </Dialog>

      {/* Webinar Thank You Dialog */}
      <Dialog open={showWebinarThankYou} onOpenChange={(open) => {
        setShowWebinarThankYou(open);
        if (!open) {
          setWebinarForm({ name: '', email: '', timezone: '', date: '', time: '' });
        }
      }}>
        <DialogContent className="sm:max-w-md text-center">
          <div className="py-6 space-y-6">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <DialogTitle className="font-heading text-2xl font-bold text-primary mb-2">
                {tx("forms", "You're Registered! 🎉")}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                {tx("forms", "Thank you,") + " "}<span className="font-medium text-foreground">{webinarForm.name}</span>{"! " + tx("forms", "Your webinar registration is confirmed.")}
              </DialogDescription>
            </div>
            <div className="bg-secondary/50 rounded-lg p-4 text-sm text-muted-foreground space-y-2">
              <p>{tx("forms", "📧 Confirmation sent to:") + " "}<span className="font-medium text-foreground">{webinarForm.email}</span></p>
              <p>{tx("forms", "📅 We'll send you the webinar link before your selected date.")}</p>
            </div>
            <Button
              onClick={() => {
                setShowWebinarThankYou(false);
                setWebinarForm({ name: '', email: '', timezone: '', date: '', time: '' });
              }}
              className="w-full"
            >
              {tx("forms", "Close")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
