import Image from "next/image";
import { IMAGE_QUALITY } from "@/lib/image";
import styles from "./ImagePlaceholder.module.css";

type Tone = "light" | "mid" | "dark";

type ImagePlaceholderProps = {
  label?: string;
  ratio?: string;
  tone?: Tone;
  src?: string;
  alt?: string;
  objectPosition?: string;
  className?: string;
};

export function ImagePlaceholder({
  label = "Image Placeholder",
  ratio = "1 / 1",
  tone = "mid",
  src,
  alt,
  objectPosition,
  className,
}: ImagePlaceholderProps) {
  const classNames = [styles.frame, styles[tone], className]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classNames}
      style={{ aspectRatio: ratio }}
      role={src ? undefined : "img"}
      aria-label={src ? undefined : label}
    >
      {src ? (
        <Image
          src={src}
          alt={alt ?? label}
          fill
          quality={IMAGE_QUALITY}
          sizes="(max-width: 800px) 100vw, 42vw"
          className={styles.image}
          style={objectPosition ? { objectPosition } : undefined}
        />
      ) : (
        <>
          <span className={styles.corners} aria-hidden="true" />
          <span className={styles.cross} aria-hidden="true" />
          <span className={styles.label}>{label}</span>
        </>
      )}
    </div>
  );
}
