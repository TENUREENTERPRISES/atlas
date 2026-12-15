import { DesktopHomeHero } from "@/components/DesktopHomeHero";
import { MobileHomeHero } from "@/components/MobileHomeHero";

export default function HomePage() {
  return (
    <>
      <div className="hidden md:block">
        <DesktopHomeHero />
      </div>
      <div className="md:hidden">
        <MobileHomeHero />
      </div>
    </>
  );
}
