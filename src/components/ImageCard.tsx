import Image from "next/image";

type ImageCardProps = {
  image: {
    src: string;
    alt: string;
  };
  priority?: boolean;
};

export function ImageCard({ image, priority = false }: ImageCardProps) {
  return (
    <div className="image-card">
      <Image src={image.src} alt={image.alt} fill priority={priority} sizes="(max-width: 768px) 100vw, 44vw" />
    </div>
  );
}
