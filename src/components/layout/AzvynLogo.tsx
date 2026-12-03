import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface AzvynLogoProps {
  className?: string;
  showWordmark?: boolean;
  compactOnMobile?: boolean;
  href?: string;
}

export function AzvynLogo({
  className,
  showWordmark = true,
  compactOnMobile = false,
  href = "/",
}: AzvynLogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-brand-orange",
        className
      )}
      aria-label="Azvyn AI — Home"
    >
      <Image
        src="/brand/azvyn-logo.png"
        alt="Azvyn AI monogram"
        width={42}
        height={27}
        priority
        className="h-7 w-auto object-contain sm:h-8"
      />
      {showWordmark && (
        <span
          className={cn(
            "font-heading text-lg font-extrabold tracking-[-0.03em] text-text-primary sm:text-xl",
            compactOnMobile && "hidden xs:inline sm:inline"
          )}
        >
          AZVYN <span className="text-brand-orange">AI</span>
        </span>
      )}
    </Link>
  );
}
