import { LOGO_URL } from "@/lib/site";

export default function BrandMark({ variant = "header" }) {
  if (variant === "footer") {
    return (
      <img
        src={LOGO_URL}
        alt="Bugdata Investments"
        width={132}
        height={143}
        className="h-[118px] w-auto"
        loading="lazy"
      />
    );
  }

  return (
    <img
      src={LOGO_URL}
      alt="Bugdata Investments"
      width={48}
      height={52}
      className="h-11 w-auto sm:h-12"
    />
  );
}