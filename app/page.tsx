import { BackToTop } from "@/components/back-to-top";
import { Breakfast } from "@/components/breakfast";
import { ContactSection } from "@/components/contact-section";
import { DishCarousel } from "@/components/dish-carousel";
import { GalleryStair } from "@/components/gallery-stair";
import { Hero } from "@/components/hero";
import { MenuTabs } from "@/components/menu-tabs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Story } from "@/components/story";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Story />
        <GalleryStair />
        <DishCarousel />
        <Breakfast />
        <MenuTabs />
        <ContactSection />
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  );
}
