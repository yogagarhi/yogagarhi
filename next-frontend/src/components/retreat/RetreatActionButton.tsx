"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { useEnrollment } from "@/components/EnrollmentDialog";
import { useQuickEnquiry } from "@/components/QuickEnquiryDialog";

interface RetreatActionButtonProps {
  action: "enroll" | "enquiry";
  variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive" | "hero" | "heroOutline" | "cta";
  size?: "default" | "sm" | "lg" | "xl" | "icon";
  className?: string;
  children: React.ReactNode;
}

export default function RetreatActionButton({
  action,
  variant = "default",
  size = "default",
  className,
  children,
}: RetreatActionButtonProps) {
  const { setShowEnrollDialog } = useEnrollment();
  const { setShowQuickEnquiry } = useQuickEnquiry();

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={() => (action === "enroll" ? setShowEnrollDialog(true) : setShowQuickEnquiry(true))}
    >
      {children}
    </Button>
  );
}
