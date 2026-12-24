import Image from "next/image";
import { brand } from "@/config/brand";

export function Wordmark() {
  return (
    <span className="wordmark">
      <Image
        className="wordmark-mark"
        src="/peacock-mark.png"
        alt=""
        width={371}
        height={400}
        priority
        style={{ width: "auto", height: "2.5rem" }}
      />
      <span className="wordmark-text">{brand.name}</span>
    </span>
  );
}
