import { h } from '../../dist/nexa.js';
import { FrameAtmosphere } from './FrameAtmosphere.js';

export function PanoramaFrame({ active }) {
  const className = active ? 'p-frame p-panorama p-panorama--active' : 'p-frame p-panorama';

  return h('article', { className, ariaLabel: 'Encerramento da apresentação Plaenge' },
    h('img', { className: 'p-panorama__image', src: './assets/images/grupo-plaenge.jpg', alt: '' }),
    h('div', { className: 'p-panorama__wash' }),
    h('div', { className: 'p-panorama__grain' }),
    h(FrameAtmosphere, { variant: 'finale', active }),
    h('section', { className: 'p-panorama__content' },
      h('img', { className: 'p-panorama__logo', src: './assets/images/plaenge-logo.svg', alt: 'Plaenge' }),
      h('p', { className: 'p-panorama__kicker' }, '56 anos construindo confiança'),
      h('h2', { className: 'p-panorama__title' },
        'O futuro também', h('br'), h('em', null, 'começa com um sonho.'),
      ),
      h('div', { className: 'p-panorama__rule' }),
      h('p', { className: 'p-panorama__closing' },
        'Visão para imaginar. Engenharia para realizar. Qualidade para permanecer.',
      ),
    ),
    h('span', { className: 'p-panorama__index' }, '12'),
  );
}
