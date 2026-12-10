import { cloneElement } from 'react';
import { ImageResponse } from 'next/og';
import { getPost } from '@/lib/blog';
import { COVERS } from '@/components/blog/covers';

// Social share image for a blog post (1200x630): the post's own topic illustration (the same scene component as the site covers, components/blog/covers.js) on the right, the category and
// title on the start side. The image renderer cannot read CSS variables, so the scene gets this literal palette (the site tokens, as rgb()).
const PAL = { ink: 'rgb(17,17,17)', ink2: 'rgb(63,63,70)', ink3: 'rgb(161,161,170)', line: 'rgb(231,227,220)', fill: 'rgb(242,239,233)', paper: 'rgb(255,255,255)', accent: 'rgb(238,106,82)', soft: 'rgb(253,238,234)', edge: 'rgb(234,223,210)', cream: 'rgb(250,247,242)' };

export async function GET(_req, { params }) {
  const { slug } = await params;
  const post = getPost(slug);
  const category = post ? post.meta.category : '';
  const title = post ? post.meta.title : 'Pride Hire';
  const scene = COVERS[post ? post.meta.cover || slug : ''];
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: PAL.cream, color: PAL.ink }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 640, padding: '64px 24px 64px 72px' }}>
          <div style={{ display: 'flex' }}>
            <div style={{ display: 'flex', background: PAL.soft, border: `2px solid ${PAL.edge}`, borderRadius: 999, padding: '10px 24px', fontSize: 26, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase' }}>{category || 'Blog'}</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 58, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5 }}>{title}</div>
            <div style={{ display: 'flex', marginTop: 28, fontSize: 30, fontWeight: 700, color: PAL.accent }}>Pride Hire</div>
          </div>
        </div>
        <div style={{ display: 'flex', width: 560, height: 630, overflow: 'hidden', borderLeft: `2px solid ${PAL.edge}` }}>
          {scene ? cloneElement(scene(PAL), { width: 560, height: 630 }) : null}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
