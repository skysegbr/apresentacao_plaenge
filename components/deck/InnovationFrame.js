import { h, useEffect } from '../../dist/nexa.js';
import { stagger, useTimeline } from '../../dist/nexa-motion.js';
import { INNOVATION_MILESTONES } from '../../data.js';
import { FrameAtmosphere } from './FrameAtmosphere.js';

export function InnovationFrame({ active }) {
  const milestoneTracks = Object.fromEntries(INNOVATION_MILESTONES.map((item, index) => [
    `milestone-${index}`,
    stagger([{ at: 680, x: 42, opacity: 0 }, { at: 1260, x: 0, opacity: 1, ease: 'outCubic' }], 180, index),
  ]));

  const timeline = useTimeline({
    autoplay: false,
    duration: 2350,
    tracks: {
      photo: [{ at: 0, x: -100, opacity: 0 }, { at: 900, x: 0, opacity: 1, ease: 'outCubic' }],
      scan: [{ at: 350, y: -380, opacity: 0 }, { at: 750, opacity: .75 }, { at: 1900, y: 380, opacity: .05, ease: 'inOutCubic' }],
      title: [{ at: 220, y: 45, opacity: 0 }, { at: 980, y: 0, opacity: 1, ease: 'outBack' }],
      ...milestoneTracks,
    },
  });

  useEffect(() => {
    if (active) timeline.gotoAndPlay(0);
  }, [active]);

  return h('article', { className: 'p-frame p-innovation', ariaLabel: 'Marcos de inovação da Plaenge' },
    h(FrameAtmosphere, { variant: 'innovation', active }),
    h('div', { className: 'p-innovation__media' },
      h('img', { ref: timeline.track('photo'), src: './assets/images/bim-2017.jpg', alt: 'Representação do projeto BIM da Plaenge' }),
      h('span', { ref: timeline.track('scan'), className: 'p-innovation__scan' }),
      h('span', { className: 'p-innovation__media-label' }, 'BIM · Building Information Modeling'),
    ),
    h('section', { className: 'p-innovation__content' },
      h('header', { ref: timeline.track('title') },
        h('p', { className: 'p-kicker' }, 'Engenharia + design'),
        h('h2', { className: 'p-section-title' }, 'Precisão para', h('br'), 'imaginar o novo.'),
      ),
      h('div', { className: 'p-innovation__milestones' },
        INNOVATION_MILESTONES.map((item, index) => h('article', { key: item.year, ref: timeline.track(`milestone-${index}`), className: 'p-innovation__milestone' },
          h('span', null, item.year),
          h('div', null, h('h3', null, item.title), h('p', null, item.text)),
        )),
      ),
    ),
    h('span', { className: 'p-source' }, 'Fonte: Grupo Plaenge · História'),
  );
}
