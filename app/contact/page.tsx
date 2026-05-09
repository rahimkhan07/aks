import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact Us | Techbiomatic Middle East",
  description:
    "Get in touch with Techbiomatic Middle East L.L.C-FZ. Visit us at Meydan Grandstand, Dubai, call +971526955656, or send us a message. We respond within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactContent />
    </>
  );
}
