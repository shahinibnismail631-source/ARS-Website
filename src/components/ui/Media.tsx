import Image from "next/image";
import { cn } from "@/lib/cn";
import { RiseSteps } from "./RiseSteps";

type MediaProps = {
  src: string | null;
  alt: string;
  /** One Tailwind aspect class. */
  aspect?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** "contain" shows the whole image inside the frame. */
  fit?: "cover" | "contain";
};

/** A responsive image, or a branded placeholder until the file is supplied. */
export function Media({ src, alt, aspect = "aspect-[4/3]", className, sizes = "100vw", priority, fit = "cover" }: MediaProps) {
  return (
    <div
      data-cursor="image"
      className={cn("relative overflow-hidden rounded-card border border-white/15 bg-black", aspect, className)}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={priority}
          className={cn(
            "transition-transform duration-500 ease-rise group-hover:scale-[1.03]",
            fit === "contain" ? "object-contain p-[4%]" : "object-cover",
          )}
        />
      ) : (
        <>
          <RiseSteps className="absolute inset-x-[12%] bottom-0 h-[70%]" />
          <span className="absolute top-4 left-4 text-sm text-white/70">Image to be added</span>
        </>
      )}
    </div>
  );
}
