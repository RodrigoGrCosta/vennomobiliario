type PictureImageProps = {
  name: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
};

export function PictureImage({
  name,
  alt,
  className = "",
  loading = "lazy",
}: PictureImageProps) {
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={`/images/mobile/${name}-mobile.webp`} />
      <img
        src={`/images/desktop/${name}-desktop.webp`}
        alt={alt}
        className={className}
        loading={loading}
      />
    </picture>
  );
}
