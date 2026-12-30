import { ICONS, type IconName } from "../icons";

/** A real brand or interface SVG. `brand` paints it in the owner's colour. */
export default function Icon({ name, brand = false, className = "" }: { name: IconName; brand?: boolean; className?: string }) {
  const icon = ICONS[name];
  return <span className={`icon ${className}`} style={brand && icon.color ? { color: icon.color } : undefined} dangerouslySetInnerHTML={{ __html: icon.svg }} />;
}
