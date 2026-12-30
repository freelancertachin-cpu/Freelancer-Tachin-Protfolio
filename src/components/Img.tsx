import { useState } from "react";

/** Remote image with a fixed frame; shows a text panel if there is none or it can't load. */
export default function Img({ src, alt, fallback, eager, className = "" }: {
  src?: string; alt: string; fallback: string; eager?: boolean; className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`frame ${className}`}>
      {src && !failed ? (
        <img src={src} alt={alt} width={800} height={800} loading={eager ? "eager" : "lazy"} decoding="async"
          referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      ) : (
        <span className="frame-text">{fallback}</span>
      )}
    </div>
  );
}
