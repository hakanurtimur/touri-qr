import Image from "next/image";

type TouriQRLogoProps = {
  surface: "dark" | "light";
  compact?: boolean;
  className?: string;
};

const logoSourceBySurface = {
  dark: "/brand/touriqr-logo-horizontal-primary-dark.svg",
  light: "/brand/touriqr-logo-horizontal-primary-light.svg",
} as const;

const LOGO_WIDTH = 470.127;
const LOGO_HEIGHT = 115.2;
const COMPACT_WIDTH = 120;

export function TouriQRLogo({
  surface,
  compact = false,
  className,
}: TouriQRLogoProps) {
  const width = compact ? COMPACT_WIDTH : LOGO_WIDTH;

  return (
    <Image
      alt="TouriQR"
      className={className}
      data-touriqr-logo="true"
      height={(width / LOGO_WIDTH) * LOGO_HEIGHT}
      src={logoSourceBySurface[surface]}
      unoptimized
      width={width}
    />
  );
}
