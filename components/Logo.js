import Link from 'next/link';
import Image from 'next/image';
import { ORG } from '@/lib/markets';
const AR_LOGO_ALT = 'برايد هاير'; // the wordmark in the image (DRAFT: native review with the other Arabic strings)
const AR_LOGO_LABEL = 'برايد هاير — الصفحة الرئيسية';

// `ar` ({ src, width, height } from lib/brand-logo.js) is passed only on /sa/ar pages and only when public/brand/logo-ar.png exists; otherwise the current logo is used.
export default function Logo({ href = '/', className = '', dark = false, ar = null }) {
  if (ar) {
    const h = 40; // same height as the English logo (h-10); width/height attributes reserve the space so nothing shifts
    return (
      <Link href={href} aria-label={AR_LOGO_LABEL} className={`group inline-flex items-center ${dark ? 'rounded-lg bg-white px-3 py-1.5' : ''} ${className}`}>
        <Image src={ar.src} alt={AR_LOGO_ALT} width={Math.round((ar.width / ar.height) * h)} height={h} priority sizes={`${Math.round((ar.width / ar.height) * h)}px`} className="block h-10 w-auto" />
      </Link>
    );
  }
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
