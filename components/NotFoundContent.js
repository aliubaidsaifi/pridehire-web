import Link from 'next/link';
import Icon from '@/components/Icons';

export default function NotFoundContent() {
  return (
    <section className="svc-hero grid min-h-[70vh] place-items-center px-6 pb-20 pt-40 text-center">
      <div>
        <div aria-hidden className="text-[7rem] font-bold leading-none tracking-tight text-ink-200 sm:text-[10rem]">404</div>
        <h1 className="h1 mt-4 text-ink">This page took a day off.</h1>
        <p className="lead mx-auto mt-4 max-w-md">The page you are looking for does not exist or has moved. Let&apos;s get you back on track.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-dark">Back to home<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
          <Link href="/services" className="btn-ghost">See our services</Link>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
          <Link href="/portfolio" className="link-underline hover:text-ink">Portfolio</Link>
          <Link href="/blog" className="link-underline hover:text-ink">Blog</Link>
          <Link href="/free-audit" className="link-underline hover:text-ink">Free audit</Link>
          <Link href="/contact" className="link-underline hover:text-ink">Contact</Link>
        </div>
      </div>
    </section>
  );
}
