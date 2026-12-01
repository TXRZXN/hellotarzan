"use client";

import type React from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Toast } from "@/shared/components/ui/toast";
import { Mail, Phone, MapPin, Send, ShieldCheck, CheckCircle2 } from "lucide-react";
import { ContactInfo } from "@/features/contact/types/contact.types";
import { useContactForm } from "@/features/contact/hooks/use-contact-form";

export interface ContactFormWidgetProps {
  contactInfo: ContactInfo;
  showForm?: boolean;
}

export default function ContactFormWidget({
  contactInfo,
  showForm = true,
}: ContactFormWidgetProps) {
  const { formData, isSubmitting, toast, closeToast, handleChange, submitForm } =
    useContactForm();

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Contact Channels & Collaboration Scope (5 Cols) */}
        <Card className="lg:col-span-5 canopy-glass canopy-bento-card rounded-2xl border border-emerald-500/20 shadow-md overflow-hidden">
          <CardHeader className="p-5 pb-3 border-b border-emerald-500/10 flex flex-row items-center justify-between">
            <CardTitle className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              <span>Get in Touch</span>
            </CardTitle>
            <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
              DIRECT_CHANNELS
            </span>
          </CardHeader>
          <CardContent className="p-5 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3.5 group p-2.5 rounded-xl hover:bg-emerald-500/5 transition-colors">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform border border-emerald-500/20 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                    Primary Email
                  </p>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-foreground font-medium text-sm sm:text-base hover:text-emerald-500 transition-colors"
                  >
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 group p-2.5 rounded-xl hover:bg-emerald-500/5 transition-colors">
                <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 group-hover:scale-105 transition-transform border border-teal-500/20 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                    Direct Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`}
                    className="text-foreground font-medium text-sm sm:text-base hover:text-emerald-500 transition-colors"
                  >
                    {contactInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 group p-2.5 rounded-xl hover:bg-emerald-500/5 transition-colors">
                <div className="p-2.5 rounded-xl bg-emerald-900/10 text-emerald-700 dark:text-emerald-300 group-hover:scale-105 transition-transform border border-emerald-500/20 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                    Location &amp; Timezone
                  </p>
                  <span className="text-foreground font-medium text-sm sm:text-base">
                    {contactInfo.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Collaboration Scope Box */}
            <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/15 space-y-2">
              <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold uppercase">
                AVAILABLE COLLABORATION MODES
              </span>
              <div className="space-y-1.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Freelance Full-Stack Web &amp; Mobile Development</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Custom Algorithmic Quantitative Strategy Contracts</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Enterprise Software Architecture &amp; Code Review</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-emerald-500/10 flex items-center gap-2 text-xs text-muted-foreground font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>TLS 465 ENCRYPTED SMTP PIPELINE</span>
            </div>
          </CardContent>
        </Card>

        {/* Right Column: Transmission Console Form (7 Cols) */}
        {showForm && (
          <Card className="lg:col-span-7 canopy-glass canopy-bento-card rounded-2xl border border-emerald-500/20 shadow-md overflow-hidden">
            <CardHeader className="p-5 pb-3 border-b border-emerald-500/10 flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
                </div>
                <CardTitle className="text-xl font-bold tracking-tight text-foreground ml-2">
                  Send Message
                </CardTitle>
              </div>
              <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                POST /api/send-email
              </span>
            </CardHeader>
            <CardContent className="p-5 pt-4">
              <form onSubmit={submitForm} className="space-y-4">
                {/* Honeypot field to catch automated spam bots */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot || ""}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-mono text-muted-foreground uppercase cursor-pointer"
                    >
                      Name *
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      maxLength={100}
                      className="bg-background/80 border-emerald-500/20 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-mono text-muted-foreground uppercase cursor-pointer"
                    >
                      Email *
                    </label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      maxLength={100}
                      className="bg-background/80 border-emerald-500/20 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs font-mono text-muted-foreground uppercase cursor-pointer"
                  >
                    Subject *
                  </label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    maxLength={200}
                    className="bg-background/80 border-emerald-500/20 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 rounded-xl"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-mono text-muted-foreground uppercase cursor-pointer"
                  >
                    Message Details *
                  </label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    placeholder="Your Message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    maxLength={2500}
                    className="bg-background/80 border-emerald-500/20 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shadow-md hover:shadow-lg transition-all rounded-xl font-medium py-2.5 text-sm"
                >
                  {isSubmitting ? (
                    "Sending Message..."
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>

                <p className="text-[11px] text-muted-foreground text-center mt-2 font-mono">
                  * ข้อมูลจะถูกส่งตรงเพื่อการติดต่อกลับเท่านั้นตามนโยบายความเป็นส่วนตัว (PDPA Compliant)
                </p>
              </form>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Floating Animated Toast */}
      <Toast
        isOpen={toast.isOpen}
        type={toast.type}
        message={toast.message}
        onClose={closeToast}
      />
    </>
  );
}
