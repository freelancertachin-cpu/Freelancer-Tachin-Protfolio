import { PROFILE } from "../content";

/** The one place the brand mark is drawn. Swap the text for the logo file when it is supplied. */
export default function Brand() {
  return <span className="wordmark">{PROFILE.brand}</span>;
}
