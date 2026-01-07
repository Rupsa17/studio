import { Building2 } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="CityFix Home">
      <Building2 className="h-8 w-8 text-primary" />
      <h1 className="text-2xl font-bold font-headline text-foreground">CityFix</h1>
    </Link>
  );
}
