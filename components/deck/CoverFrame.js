import { h, useEffect } from '../../dist/nexa.js';
import { useTimeline } from '../../dist/nexa-motion.js';
import { FrameAtmosphere } from './FrameAtmosphere.js';

export function CoverFrame({ active }) {
  const timeline = useTimeline({
    autoplay: false,
    duration: 2200,
    tracks: {
      image: [
        { at: 0, scale: 1.12, opacity: 0 },
        { at: 1200, scale: 1, opacity: 1, ease: 'inOutCubic' },
      ],
      wash: [
        { at: 0, opacity: 1 },
        { at: 1400, opacity: .18, ease: 'outCubic' },
      ],
      logo: [
        { at: 120, y: -28, opacity: 0 },
        { at: 720, y: 0, opacity: 1, ease: 'outCubic' },
      ],
      kicker: [
        { at: 420, y: 24, opacity: 0 },
        { at: 980, y: 0, opacity: 1, ease: 'outCubic' },
      ],
      title: [
        { at: 600, y: 70, opacity: 0 },
        { at: 1320, y: 0, opacity: 1, ease: 'outBack' },
      ],
      rule: [
        { at: 1020, scaleX: 0, opacity: 0 },
        { at: 1580, scaleX: 1, opacity: 1, ease: 'outCubic' },
      ],
      hint: [
        { at: 1400, y: 16, opacity: 0 },
        { at: 2050, y: 0, opacity: 1, ease: 'outCubic' },
      ],
    },
  });

  useEffect(() => {
    if (active) timeline.gotoAndPlay(0);
  }, [active]);

  return h('article', { className: 'p-frame p-cover', ariaLabel: 'Plaenge, do sonho ao horizonte' },
    h('img', { ref: timeline.track('image'), className: 'p-cover__image', src: './assets/images/grupo-plaenge.jpg', alt: '' }),
    h('div', { ref: timeline.track('wash'), className: 'p-cover__wash' }),
    h('div', { className: 'p-cover__grain' }),
    h(FrameAtmosphere, { variant: 'cover', active }),
    h('div', { className: 'p-cover__content' },
      h('img', { ref: timeline.track('logo'), className: 'p-cover__logo', src: './assets/images/plaenge-logo.svg', alt: 'Plaenge' }),
      h('p', { ref: timeline.track('kicker'), className: 'p-cover__kicker' }, 'Uma história em movimento'),
      h('h1', { ref: timeline.track('title'), className: 'p-cover__title' },
        'Do sonho', h('br'), h('em', null, 'ao horizonte.'),
      ),
      h('div', { ref: timeline.track('rule'), className: 'p-cover__rule' }),
      h('p', { ref: timeline.track('hint'), className: 'p-cover__hint' }, 'Use as setas para atravessar 56 anos de história'),
    ),
    h('span', { className: 'p-cover__index' }, '01'),
  );
}
