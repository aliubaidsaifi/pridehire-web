import { Timeline } from '@/components/service/Sections';

// Mini "what happens next" timeline for the inner pages: the same timeline as the service pages, fed from a small list.
export default function NextSteps({ tone = 'white', eyebrow = 'What happens next', title = 'Three steps', accent = 'to a clear quote.', lead, steps }) {
  return <Timeline tone={tone} page={{ rich: { process: { eyebrow, title, accent, lead } }, steps }} L={{ stepWord: 'Step' }} />;
}
