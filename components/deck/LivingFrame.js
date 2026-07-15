import { h, useEffect } from '../../dist/nexa.js';
import { useTimeline } from '../../dist/nexa-motion.js';
import { FrameAtmosphere } from './FrameAtmosphere.js';

export function LivingFrame({ active }) {
  const timeline = useTimeline({
    autoplay: false,
    duration: 2400,
    tracks: {
      image: [{ at: 0, scale: 1.14, opacity: 0 }, { at: 1200, scale: 1, opacity: 1, ease: 'inOutCubic' }],
      crop: [{ at: 250, x: 110, opacity: 0 }, { at: 1120, x: 0, opacity: 1, ease: 'outBack' }],
      kicker: [{ at: 620, y: -22, opacity: 0 }, { at: 1180, y: 0, opacity: 1, ease: 'outCubic' }],
      title: [{ at: 760, y: 70, opacity: 0 }, { at: 1500, y: 0, opacity: 1, ease: 'outBack' }],
      body: [{ at: 1280, y: 28, opacity: 0 }, { at: 1980, y: 0, opacity: 1, ease: 'outCubic' }],
      seal: [{ at: 1700, rotate: -40, scale: .5, opacity: 0 }, { at: 2260, rotate: 0, scale: 1, opacity: 1, ease: 'outBack' }],
    },
  });

  useEffect(() => {
    if (active) timeline.gotoAndPlay(0);
  }, [active]);

  return h('article', { className: 'p-frame p-living', ariaLabel: 'A experiência de viver Plaenge' },
    h('img', { ref: timeline.track('image'), className: 'p-living__image', src: './assets/images/casa-constant.jpg', alt: 'Detalhe arquitetônico de empreendimento Plaenge' }),
    h('div', { className: 'p-living__shade' }),
    h(FrameAtmosphere, { variant: 'living', active }),
    h('div', { ref: timeline.track('crop'), className: 'p-living__crop' },
      h('img', { src: './assets/images/pininfarina.jpg', alt: 'Plaenge Design by Pininfarina' }),
      h('span', null, 'Design by Pininfarina'),
    ),
    h('section', { className: 'p-living__content' },
      h('p', { ref: timeline.track('kicker'), className: 'p-kicker' }, 'Arquitetura como experiência'),
      h('h2', { ref: timeline.track('title'), className: 'p-living__title' }, 'Sonhe viver', h('br'), h('em', null, 'com classe.')),
      h('p', { ref: timeline.track('body'), className: 'p-living__body' }, 'Elegância, conforto e sofisticação traduzidos em espaços pensados para acolher histórias — e continuar relevantes no tempo.'),
    ),
    h('div', { ref: timeline.track('seal'), className: 'p-living__seal' }, h('span', null, 'Plaenge'), h('small', null, 'alto padrão')),
    h('span', { className: 'p-source' }, 'Imagens oficiais · Plaenge'),
  );
}
