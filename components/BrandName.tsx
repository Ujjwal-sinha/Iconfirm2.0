import { site } from "@/lib/content";

type BrandNameProps = {
  className?: string;
  withVersion?: boolean;
};

/** Always renders the official brand casing: iConFIRM / iConFIRM 2.0 */
export default function BrandName({
  className = "",
  withVersion = true,
}: BrandNameProps) {
  return (
    <span className={`normal-case ${className}`.trim()}>
      {withVersion ? site.shortName : site.brand}
    </span>
  );
}
