import { useState, useRef } from "react";
import { cn } from "@/src/lib/utils";

interface ZoomImageProps {
  src: string;
  alt: string;
  className?: string;
  zoomScale?: number;
}

export default function ZoomImage({ src, alt, className, zoomScale = 2 }: ZoomImageProps) {
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ display: "none" });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      display: "block",
      backgroundPosition: `${x}% ${y}%`,
      backgroundImage: `url(${src})`,
      backgroundSize: `${width * zoomScale}px ${height * zoomScale}px`,
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: "none" });
  };

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden cursor-zoom-in", className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
      <div
        className="absolute inset-0 pointer-events-none z-10 bg-no-repeat"
        style={zoomStyle}
      />
    </div>
  );
}
