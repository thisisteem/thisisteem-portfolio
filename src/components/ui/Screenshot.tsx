import Image from "next/image";
import { clsx } from "clsx";
import type { ProjectImage } from "@/content/types";
import { DeviceFrame } from "@/components/ui/DeviceFrame";

export function Screenshot({
  image,
  title,
  priority = false,
  compact = false,
  detail = false,
  className,
}: {
  image: ProjectImage;
  title?: string;
  priority?: boolean;
  compact?: boolean;
  detail?: boolean;
  className?: string;
}) {
  const isPhone = image.chrome === "phone";
  const frameClass = clsx(
    "w-full object-cover",
    isPhone && (compact ? "h-36" : "aspect-[9/19]"),
    !isPhone && compact && "h-20 object-top",
    !isPhone && !compact && !detail && "max-h-80 object-contain bg-navy-mid",
    !isPhone && detail && "h-auto object-contain",
  );
  const sizes = compact
    ? isPhone
      ? "88px"
      : "160px"
    : isPhone
      ? "(min-width: 768px) 160px, 140px"
      : detail
        ? "(min-width: 640px) 220px, 50vw"
        : "(min-width: 768px) 420px, calc(100vw - 2rem)";

  return (
    <figure className={clsx("min-w-0", className)}>
      <DeviceFrame chrome={image.chrome} title={title} compact={compact}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          fetchPriority={priority ? "high" : "low"}
          decoding="async"
          sizes={sizes}
          className={frameClass}
        />
      </DeviceFrame>
      {image.promo ? (
        <figcaption className="mt-2 font-mono text-xs text-muted">
          Store promo
        </figcaption>
      ) : null}
    </figure>
  );
}
