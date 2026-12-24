"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { socialLinks } from "@/lib/links";
import {
  IconMail,
  IconGithub,
  IconLinkedin,
  IconInstagram,
  IconFacebook,
} from "@/components/ui/SocialIcons";
import { ArrowUpRight } from "lucide-react";

export function ContactBand() {
  const contact = useTranslations("contact");
  const about = useTranslations("about");

  const channels = [
    { href: socialLinks.email, label: about("email"), icon: IconMail },
    { href: socialLinks.linkedin, label: about("linkedin"), icon: IconLinkedin },
    { href: socialLinks.github, label: about("github"), icon: IconGithub },
    { href: socialLinks.instagram, label: about("instagram"), icon: IconInstagram },
    { href: socialLinks.facebook, label: about("facebook"), icon: IconFacebook },
  ];

  return (
    <section className="border-t border-border/70 bg-bg-elevated/20">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-border/80 bg-gradient-to-br from-bg-elevated/90 via-bg-elevated/65 to-bg-primary/80 px-5 py-10 sm:px-10 sm:py-14">
          <div className="grid-bg absolute inset-0 opacity-25" />
          <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-accent-cyan/8 blur-3xl" />
          <div className="relative">
            <SectionHeader
              eyebrow={contact("eyebrow")}
              title={contact("title")}
              subtitle={about("contactCta")}
              align="center"
            />
            <div className="mx-auto mt-9 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {channels.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-bg-primary/55 px-4 py-3.5 text-sm text-text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-cyan/30 hover:bg-bg-primary/80 hover:text-accent-cyan"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent-cyan/15 bg-accent-cyan/5 text-accent-cyan">
                      <Icon size={17} />
                    </span>
                    <span className="truncate">{label}</span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 opacity-50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </a>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button
                href={`mailto:${socialLinks.email.replace("mailto:", "")}`}
                external
                className="rounded-xl px-5 py-3"
              >
                {contact("emailCta")}
              </Button>
              <Button
                href="/about"
                variant="secondary"
                className="rounded-xl px-5 py-3"
              >
                {about("contactTitle")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
