import { sitePath } from "../site-path";

const mask = `url("${sitePath("/getx-wordmark.svg")}") left center / 38.25% auto no-repeat`;

export default function GetXWordmark() {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "block",
        width: "100%",
        // Retain the footprint of the original 1200 × 352 artwork.
        aspectRatio: "1200 / 352",
        backgroundColor: "currentColor",
        mask,
        WebkitMask: mask,
      }}
    />
  );
}
