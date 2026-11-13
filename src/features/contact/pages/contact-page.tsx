import ContactFormWidget from "@/features/contact/components/contact-form-widget";
import { contactInfoData } from "@/features/contact/data/contact.data";
import { MessageSquare, Clock, ShieldCheck, Zap } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
      {/* Editorial Header */}
      <div className="text-center space-y-3 animate-fade-in max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-mono tracking-wide">
          <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
          <span>DIRECT PIPELINE • CONSULTING & ROLES</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Contact Me
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Open to senior engineering opportunities, contract systems architecture, and custom quantitative trading strategy developments.
        </p>

        {/* Executive SLA Badges */}
        <div className="flex flex-wrap justify-center gap-3 pt-3 text-xs font-mono">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/15 text-foreground/80">
            <Clock className="w-3.5 h-3.5 text-emerald-500" />
            <span>Response Time: &lt; 24h</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/15 text-foreground/80">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Confidential &amp; PDPA Compliant</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/15 text-foreground/80">
            <Zap className="w-3.5 h-3.5 text-emerald-500" />
            <span>Direct Hiring &amp; Consult</span>
          </div>
        </div>
      </div>

      {/* Contact Form and Info Bento Grid */}
      <div className="animate-fade-in">
        <ContactFormWidget contactInfo={contactInfoData} showForm={true} />
      </div>
    </div>
  );
}
