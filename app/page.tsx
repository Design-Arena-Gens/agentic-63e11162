import { ContactFooter } from "@/components/ContactFooter";
import { EditorialManifesto } from "@/components/EditorialManifesto";
import { EditorialNotes } from "@/components/EditorialNotes";
import { Hero } from "@/components/Hero";
import { ReelsShowcase } from "@/components/ReelsShowcase";
import { ServicesRibbon } from "@/components/ServicesRibbon";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-6 py-16 sm:px-10 lg:gap-24">
      <Hero />
      <ReelsShowcase />
      <EditorialManifesto />
      <ServicesRibbon />
      <EditorialNotes />
      <ContactFooter />
    </main>
  );
}
