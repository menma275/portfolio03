import { SocialLinks } from "@/components/SocialLinks";
import { HeroVideo } from "@/components/HeroVideo";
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
        <div className="flex flex-col gap-2">
          <Link href="/" className="hover:opacity-70 transition-opacity">
            <h1 className="text-fg-primary">Kusuke SAKAMURA / 坂村 空介</h1>
          </Link>
          <p className="text-fg-secondary">go with the flow, like water.</p>
        </div>
      </div>
      <SocialLinks />
    </div>
  );
};
