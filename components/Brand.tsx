import Link from "next/link";
import { Clapperboard } from "lucide-react";
import { APP_NAME } from "@/lib/constants";

type BrandProps = {
  compact?: boolean;
};

export function Brand({ compact = false }: BrandProps) {
  return (
    <Link href="/" className={compact ? "brand brand--compact" : "brand"} aria-label={`${APP_NAME} home`}>
      <span className="brand__mark">
        <Clapperboard size={compact ? 18 : 20} strokeWidth={2.4} />
      </span>
      <span>{APP_NAME}</span>
    </Link>
  );
}
