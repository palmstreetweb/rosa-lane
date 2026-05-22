import Image, { ImageProps } from "next/image";

/**
 * Generates an elegant, minimalist base64 SVG placeholder.
 * These are styled to look like premium, intentional editorial layout blocks.
 */
export function getPlaceholderSvg(width: number, height: number, label: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <!-- Off-white textured-look background -->
    <rect width="100%" height="100%" fill="#E3E1DB"/>
    
    <!-- Sophisticated cross-hair design pattern -->
    <line x1="0" y1="0" x2="${width}" y2="${height}" stroke="#D1CFC9" stroke-width="0.75"/>
    <line x1="${width}" y1="0" x2="0" y2="${height}" stroke="#D1CFC9" stroke-width="0.75"/>
    <rect x="15" y="15" width="${width - 30}" height="${height - 30}" fill="none" stroke="#D1CFC9" stroke-width="0.75" stroke-dasharray="3 3"/>
    
    <!-- Clean, elegant central editorial watermark -->
    <circle cx="50%" cy="50%" r="${Math.min(width, height) * 0.12}" fill="none" stroke="#D6D4CD" stroke-width="1"/>
    <text x="50%" y="52%" font-family="Georgia, serif" font-size="${Math.min(width, height) * 0.08}" font-style="italic" fill="#B3B1A9" text-anchor="middle" dominant-baseline="middle">R L</text>
    
    <!-- Technical specs corner labels -->
    <text x="25" y="32" font-family="Inter, system-ui, sans-serif" font-size="9" font-weight="900" letter-spacing="0.12em" fill="#FF3B16">${label}</text>
    <text x="${width - 25}" y="${height - 25}" font-family="Inter, system-ui, sans-serif" font-size="9" font-weight="500" letter-spacing="0.05em" fill="#7A7873" text-anchor="end">${width} × ${height}</text>
  </svg>`;

  // Base64 encoding compatible with Node.js and Browser environments
  const base64 = typeof window === "undefined"
    ? Buffer.from(svg).toString("base64")
    : btoa(unescape(encodeURIComponent(svg)));

  return `data:image/svg+xml;base64,${base64}`;
}

// Pre-defined static placeholder data URIs
export const PLACEHOLDERS = {
  portrait: getPlaceholderSvg(800, 1000, "ROSA LANE / PORTRAIT 4:5"),
  square: getPlaceholderSvg(1000, 1000, "ROSA LANE / SQUARE 1:1"),
  landscape: getPlaceholderSvg(1600, 900, "ROSA LANE / EDITORIAL 16:9"),
  editorialTall: getPlaceholderSvg(800, 1200, "ROSA LANE / TALL 2:3"),
};

interface EditorialImageProps extends Omit<ImageProps, "src"> {
  src?: string;
  type?: keyof typeof PLACEHOLDERS;
  aspectRatioClassName?: string;
}

/**
 * EditorialImage wraps next/image with our custom CSS animations (grayscale to color on hover + zoom).
 * It defaults to a beautifully formatted offline SVG placeholder of the corresponding aspect ratio.
 */
export function EditorialImage({
  src,
  type = "portrait",
  alt = "Rosa Lane Studio Editorial",
  aspectRatioClassName = "aspect-4/5",
  className = "",
  priority = false,
  ...props
}: EditorialImageProps) {
  // Use the provided src or fallback to the requested aspect ratio placeholder
  const imageSrc = src || PLACEHOLDERS[type];

  // Map pre-set styles for the aspect ratios to enforce design fidelity
  const ratioStyles = {
    portrait: "aspect-[4/5]",
    square: "aspect-square",
    landscape: "aspect-[16/9]",
    editorialTall: "aspect-[2/3]"
  };

  const selectedRatio = ratioStyles[type] || aspectRatioClassName;

  return (
    <div className={`editorial-image-container w-full ${selectedRatio} ${className}`}>
      <Image
        src={imageSrc}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="editorial-image object-cover"
        priority={priority}
        loading={priority ? undefined : "lazy"}
        {...props}
      />
    </div>
  );
}
