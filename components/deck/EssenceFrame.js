import { h, useEffect } from '../../dist/nexa.js';
import { stagger, useTimeline } from '../../dist/nexa-motion.js';
import { VALUES } from '../../data.js';
import { FrameAtmosphere } from './FrameAtmosphere.js';

export function EssenceFrame({ active }) {
  const valueTracks = Object.fromEntries(VALUES.map((value, index) => [
    `value-${index}`,
    stagger([
      { at: 520, x: 44, opacity: 0 },
      { at: 1080, x: 0, opacity: 1, ease: 'outCubic' },
    ], 115, index),
  ]));

  const timeline = useTimeline({
    autoplay: false,
    duration: 2300,
    tracks: {
      eyebrow: [{ at: 0, y: -22, opacity: 0 }, { at: 520, y: 0, opacity: 1, ease: 'outCubic' }],
      title: [{ at: 180, y: 55, opacity: 0 }, { at: 850, y: 0, opacity: 1, ease: 'outBack' }],
      statement: [{ at: 1200, y: 28, opacity: 0 }, { at: 2060, y: 0, opacity: 1, ease: 'outCubic' }],
      ...valueTracks,
    },
  });

  useEffect(() => {
    if (active) timeline.gotoAndPlay(0);
  }, [active]);

  return h('article', { className: 'p-frame p-essence', ariaLabel: 'A essência e os valores da Plaenge' },
    h(FrameAtmosphere, { variant: 'essence', active }),
    h('div', { className: 'p-essence__halo' }),
    h('header', { className: 'p-essence__header' },
      h('p', { ref: timeline.track('eyebrow'), className: 'p-kicker' }, 'Mais do que construir'),
      h('h2', { ref: timeline.track('title'), className: 'p-section-title' }, 'Uma cultura', h('br'), 'que permanece.'),
    ),
    h('div', { className: 'p-essence__values' },
      VALUES.map((value, index) => h('article', { key: value.index, ref: timeline.track(`value-${index}`), className: 'p-essence__value' },
        h('span', { className: 'p-essence__number' }, value.index),
        h('div', null,
          h('h3', null, value.label),
          h('p', null, value.detail),
        ),
      )),
    ),
    h('p', { ref: timeline.track('statement'), className: 'p-essence__statement' },
      '“Construir o ideal de viver dos nossos clientes.”',
      h('span', null, 'Propósito Plaenge'),
    ),
    h('span', { className: 'p-source' }, 'Fonte: Plaenge · Nossa essência'),
  );
}
