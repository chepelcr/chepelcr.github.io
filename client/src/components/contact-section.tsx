import { useState } from "react";
import { motion } from "framer-motion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Reveal, SectionHeader, Stagger, fadeUp } from "@/components/site/primitives";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/language-context";
import { downloadCV } from "@/utils/pdf-generator";
import { formatPhoneDisplay, formatPhoneHref } from "@/lib/phone";
import { getContact } from "@/repositories/contact.repository";
import { getPersonalInfo } from "@/repositories/personal-info.repository";
import { pickLang } from "@/lib/i18n-field";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Send,
  Download,
  Clock
} from "lucide-react";

const getContactInfo = (t: any, language: "es" | "en") => {
  const personalInfo = getPersonalInfo();
  return [
    {
      icon: Phone,
      label: t("contact.phone"),
      value: formatPhoneDisplay(personalInfo.phone),
      href: formatPhoneHref(personalInfo.phone),
    },
    {
      icon: Mail,
      label: t("contact.email"),
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: MapPin,
      label: t("contact.location"),
      value: pickLang(personalInfo.location, language),
    },
    {
      icon: Globe,
      label: t("contact.website"),
      value: personalInfo.website.replace(/^https?:\/\//, ""),
      href: personalInfo.website,
    },
  ];
};

const STATUS_COLORS: Record<string, string> = {
  available: "bg-green-500",
  considering: "bg-yellow-500",
  unavailable: "bg-red-500",
};

const getAvailability = (t: any, language: "es" | "en") =>
  getContact().availability.map((item) => ({
    service: pickLang(item.label, language),
    status: t(`contact.${item.statusToken}`),
    color: STATUS_COLORS[item.statusToken] ?? "bg-gray-500",
  }));

export default function ContactSection() {
  const { t, language, cvData } = useLanguage();
  const contactInfo = getContactInfo(t, language);
  const availability = getAvailability(t, language);
  const subjectOptions = getContact().subjectOptions;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const { toast } = useToast();

  const [isSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // For GitHub Pages deployment, use mailto link
    const subject = encodeURIComponent(formData.subject || t("contact.defaultSubject"));
    const body = encodeURIComponent(
      `${t("contact.name")}: ${formData.name}\n${t("contact.email")}: ${formData.email}\n\n${formData.message}`
    );
    
    const mailtoLink = `mailto:${getPersonalInfo().email}?subject=${subject}&body=${body}`;
    window.open(mailtoLink, '_blank');
    
    toast({
      title: t("contact.emailClientTitle"),
      description: t("contact.emailClientDesc"),
    });
    
    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="section-spacing bg-surface-low">
      <div className="container-spacing">
        <SectionHeader icon={Mail} eyebrow={t("contact.title")} title={t("contact.subtitleShort")} />

        <div className="grid items-start gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Stagger className="space-y-5" gap={0.08}>
            <motion.div variants={fadeUp} className="m3-card-elevated p-6 sm:p-8">
              <h3 className="text-lg font-bold">{t("contact.contactInfo")}</h3>
              <ul className="mt-5 space-y-1">
                {contactInfo.map((item, index) => {
                  const body = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-container text-primary-container-foreground">
                        <item.icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-on-surface-variant">{item.label}</span>
                        <span className="block truncate font-semibold">{item.value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={index}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-surface-container"
                        >
                          {body}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 p-2">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} className="m3-card-elevated p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-lg font-bold">
                <Clock className="h-5 w-5 text-tertiary" />
                {t("contact.availability")}
              </h3>
              <ul className="mt-4 divide-y divide-outline-variant">
                {availability.map((item, index) => (
                  <li key={index} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <span className="font-medium">{item.service}</span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-surface-container px-3 py-1 text-xs font-semibold">
                      <span className={`h-2 w-2 rounded-full ${item.color}`} />
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Stagger>

          <Reveal className="m3-card-elevated p-6 sm:p-8">
            <h3 className="text-lg font-bold">{t("contact.sendMessage")}</h3>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="relative block">
                  <span className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-on-surface-variant">
                    {t("contact.fullName")}
                  </span>
                  <input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder={t("contact.fullNamePlaceholder")}
                    required
                    className="m3-field"
                  />
                </label>
                <label className="relative block">
                  <span className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-on-surface-variant">
                    {t("contact.email")}
                  </span>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder={t("contact.emailPlaceholder")}
                    required
                    className="m3-field"
                  />
                </label>
              </div>

              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-2 z-10 text-xs font-medium text-on-surface-variant">
                  {t("contact.subject")}
                </span>
                <Select value={formData.subject} onValueChange={(value) => handleInputChange("subject", value)}>
                  <SelectTrigger className="m3-field h-auto min-h-[58px] items-end rounded-b-none rounded-t-2xl border-x-0 border-t-0 bg-surface-high px-4 pb-2 pt-6 text-base shadow-none focus:ring-0 focus:ring-offset-0 data-[placeholder]:text-on-surface-variant">
                    <SelectValue placeholder={t("contact.selectSubject")} />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-0 bg-surface-high p-1 shadow-[var(--elevation-2)]">
                    {subjectOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value} className="rounded-xl">
                        {pickLang(option.label, language)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <label className="relative block">
                <span className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-on-surface-variant">
                  {t("contact.message")}
                </span>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  placeholder={t("contact.messagePlaceholder")}
                  rows={5}
                  required
                  className="m3-field resize-none"
                />
              </label>

              <button type="submit" disabled={isSubmitting} className="m3-btn m3-btn-filled m3-btn-lg w-full disabled:opacity-50">
                <Send className="h-[18px] w-[18px]" />
                {isSubmitting ? t("contact.sending") : t("contact.send")}
              </button>
            </form>
          </Reveal>
        </div>

        {/* Download CV */}
        <Reveal className="mt-5">
          <div className="relative overflow-hidden rounded-[28px] bg-primary-container p-8 text-primary-container-foreground sm:p-10">
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[color-mix(in_oklab,var(--primary)_22%,transparent)]" />
            <div aria-hidden className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-[color-mix(in_oklab,var(--tertiary)_20%,transparent)]" />
            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-2xl font-bold">{t("contact.downloadCV")}</h3>
                <p className="mt-1 max-w-xl opacity-80">{t("contact.downloadCVDesc")}</p>
              </div>
              <button
                className="m3-btn m3-btn-filled m3-btn-lg"
                onClick={() => cvData && downloadCV(cvData, language, t)}
              >
                <Download className="h-[18px] w-[18px]" />
                {t("hero.downloadCV")}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
