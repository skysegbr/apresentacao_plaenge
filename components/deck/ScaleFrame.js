import { h, useEffect } from '../../dist/nexa.js';
import { stagger, useTimeline } from '../../dist/nexa-motion.js';
import { GROUP_METRICS } from '../../data.js';
import { AnimatedNumber } from './AnimatedNumber.js';
import { FrameAtmosphere } from './FrameAtmosphere.js';

export function ScaleFrame({ active }) {
  const metricTracks = Object.fromEntries(GROUP_METRICS.map((metric, index) => [
    `metric-${index}`,
    stagger([{ at: 420, y: 62, opacity: 0 }, { at: 1080, y: 0, opacity: 1, ease: 'outBack' }], 170, index),
  ]));

  const timeline = useTimeline({
    autoplay: false,
    duration: 2100,
    tracks: {
      title: [{ at: 0, x: -45, opacity: 0 }, { at: 700, x: 0, opacity: 1, ease: 'outCubic' }],
      rule: [{ at: 300, scaleX: 0, opacity: 0 }, { at: 1050, scaleX: 1, opacity: 1, ease: 'outCubic' }],
      note: [{ at: 1350, y: 24, opacity: 0 }, { at: 1980, y: 0, opacity: 1, ease: 'outCubic' }],
      ...metricTracks,
    },
  });

  useEffect(() => {
    if (active) timeline.gotoAndPlay(0);
  }, [active]);

  return h('article', { className: 'p-frame p-scale', ariaLabel: 'A escala do Grupo Plaenge' },
    h(FrameAtmosphere, { variant: 'scale', active }),
    h('div', { className: 'p-scale__topography' }),
    h('header', { ref: timeline.track('title'), className: 'p-scale__header' },
      h('p', { className: 'p-kicker' }, 'A dimensão do sonho'),
      h('h2', { className: 'p-section-title' }, 'Escala com', h('br'), 'assinatura.'),
      h('div', { ref: timeline.track('rule'), className: 'p-scale__rule' }),
    ),
    h('section', { className: 'p-scale__metrics' },
      GROUP_METRICS.map((metric, index) => h('article', { key: metric.label, ref: timeline.track(`metric-${index}`), className: 'p-scale__metric' },
        h(AnimatedNumber, { active, value: metric.value, prefix: metric.prefix, suffix: metric.suffix, duration: 1350 + index * 160 }),
        h('h3', null, metric.label),
        h('p', null, metric.note),
      )),
    ),
    h('p', { ref: timeline.track('note'), className: 'p-scale__note' },
      'Hoje, o Grupo Plaenge se apresenta como a maior construtora imobiliária do Sul do Brasil e um dos grupos de engenharia mais tradicionais do país.',
    ),
    h('span', { className: 'p-source' }, 'Números oficiais · Grupo Plaenge · 2026'),
  );
}
