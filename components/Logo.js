import Link from 'next/link';
import Image from 'next/image';
import { ORG } from '@/lib/markets';

export default function Logo({ href = '/', className = '', dark = false }) {
  return (
    <Link href={href} aria-label={`${ORG.name} home`} className={`group inline-flex items-center gap-2.5 ${className}`}>
      {/* Your logo image */}
      <span className="relative block h-10 w-10 shrink-0">
        <Image
          src="/logo.png"
          alt=""
          fill
          priority
          sizes="40px"
          className="object-contain"
        />
      </span>

      {/* Text next to it */}
      <span className={`font-display text-lg font-bold uppercase tracking-[0.08em] ${dark ? 'text-white' : 'text-ink'}`}>
        Pride Hire
      </span>
    </Link>
  );
}