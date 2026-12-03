import { BrandLogo } from "@/components/brand-logo";
import { Badge } from "@/components/ui/badge";
import { brands } from "@/lib/brands";

export function BrandBadges() {
  return (
    <ul className="flex max-w-5xl flex-wrap justify-center gap-3">
      {brands.map((brand) => (
        <li key={brand.slug}>
          <Badge icon={<BrandLogo icon={brand} />}>{brand.title}</Badge>
        </li>
      ))}
    </ul>
  );
}
