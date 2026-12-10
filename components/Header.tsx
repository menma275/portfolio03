import { SocialLinks } from "@/components/SocialLinks";
import { HeroVideo } from "@/components/HeroVideo";
import { LanguageToggle } from "@/components/LanguageToggle";
import Link from "next/link";

export const Header: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 lg:h-full lg:justify-between">
      <div className="flex flex-col gap-6">
        <div className="hidden lg:block">
          <HeroVideo
            videoSrc="/river.mp4"
            webmSrc="/river.webm"
            imageSrc="/river.jpg"
          />
        </div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2 min-w-0">
            <Link href="/" className="hover:opacity-70 transition-opacity">
              <h1 className="text-fg-primary">Kusuke SAKAMURA / 坂村 空介</h1>
            </Link>
            <p className="text-fg-secondary">go with the flow, like water.</p>
          </div>
          <div className="lg:hidden shrink-0 pt-0.5">
            <LanguageToggle />
          </div>
        </div>
      </div>
      <SocialLinks />
    </div>
  );
};
