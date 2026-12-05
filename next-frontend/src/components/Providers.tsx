"use client";

import React from "react";
import dynamic from "next/dynamic";

const Toaster = dynamic(() => import("@/components/ui/toaster").then((mod) => mod.Toaster), { ssr: false });
const Sonner = dynamic(() => import("@/components/ui/sonner").then((mod) => mod.Toaster), { ssr: false });
import { EnrollmentProvider } from "@/components/EnrollmentDialog";
import { BookingProvider } from "@/components/BookingDialog";
import { QuickEnquiryProvider } from "@/components/QuickEnquiryDialog";
import { YogicEnergyProvider } from "@/components/YogicEnergyDialog";
import { ContactDialogProvider } from "@/components/ContactDialog";
import ScrollToTop from "@/components/ScrollToTop";
import ExactSectionHeights from "@/components/ExactSectionHeights";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <EnrollmentProvider>
            <BookingProvider>
                <QuickEnquiryProvider>
                    <YogicEnergyProvider>
                        <ContactDialogProvider>
                            <ScrollToTop />
                            <ExactSectionHeights />
                            {children}
                            <Toaster />
                            <Sonner />
                        </ContactDialogProvider>
                    </YogicEnergyProvider>
                </QuickEnquiryProvider>
            </BookingProvider>
        </EnrollmentProvider>
    );
}
