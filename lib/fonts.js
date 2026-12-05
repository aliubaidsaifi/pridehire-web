import { Plus_Jakarta_Sans } from 'next/font/google';

// Latin UI font used by every LTR locale (India, global and Saudi English): Plus Jakarta Sans, weights 400 / 600 / 700 only. (next/font must be called at module scope.)
export const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '600', '700'], display: 'swap', variable: '--font-body' });
