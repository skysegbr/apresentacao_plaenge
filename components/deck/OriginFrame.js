import { h, useEffect } from '../../dist/nexa.js';
import { useTimeline } from '../../dist/nexa-motion.js';
import { FrameAtmosphere } from './FrameAtmosphere.js';

export function OriginFrame({ active }) {
  const timeline = useTimeline({
    autoplay: false,
    duration: 1800,
    tracks: {
      photo: [{ at: 0, x: -90, opacity: 0 }, { at: 850, x: 0, opacity: 1, ease: 'outCubic' }],
      year: [{ at: 280, scale: .72, opacity: 0 }, { at: 1050, scale: 1, opacity: 1, ease: 'outBack' }],
      copy: [{ at: 620, y: 50, opacity: 0 }, { at: 1320, y: 0, opacity: 1, ease: 'outCubic' }],
      quote: [{ at: 1050, y: 28, opacity: 0 }, { at: 1680, y: 0, opacity: 1, ease: 'outCubic' }],
    },
  });

  useEffect(() => {
    if (active) timeline.gotoAndPlay(0);
  }, [active]);

  return h('article', { className: 'p-frame p-origin', ariaLabel: 'A origem da Plaenge em 1970' },
    h(FrameAtmosphere, { variant: 'origin', active }),
    h('div', { className: 'p-origin__photo-wrap' },
      h('img', { ref: timeline.track('photo'), className: 'p-origin__photo', src: './assets/images/historia-1970.jpg', alt: 'Ézaro Fabian, fundador da Plaenge' }),
      h('span', { className: 'p-origin__photo-caption' }, 'Arquivo Grupo Plaenge'),
    ),
    h('div', { className: 'p-origin__content' },
      h('p', { className: 'p-kicker' }, 'O início de um grande sonho'),
      h('div', { ref: timeline.track('year'), className: 'p-origin__year' }, '1970'),
      h('div', { ref: timeline.track('copy'), className: 'p-origin__copy' },
        h('p', null, 'Uma pequena sala.'),
        h('p', null, 'Duas máquinas de escrever.'),
        h('p', null, 'Uma betoneira emprestada.'),
        h('p', { className: 'p-origin__turn' }, 'E uma visão grande o bastante para atravessar décadas.'),
      ),
      h('blockquote', { ref: timeline.track('quote'), className: 'p-origin__quote' },
        '“Toda grande realização começa com um sonho.”',
      ),
    ),
    h('div', { className: 'p-origin__line' }),
    h('span', { className: 'p-source' }, 'Fonte: Grupo Plaenge · História'),
  );
}
