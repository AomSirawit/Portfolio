type Props = {
  src: string; // base path without extension
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Showcase images are pre-encoded at 960w and 1920w WebP (16:9). */
export default function WorkImage({ src, alt, sizes, priority, className = "" }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${src}.webp`}
      srcSet={`${src}-960.webp 960w, ${src}.webp 1920w`}
      sizes={sizes}
      width={1920}
      height={1080}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`block aspect-video h-auto w-full object-cover ${className}`}
    />
  );
}
