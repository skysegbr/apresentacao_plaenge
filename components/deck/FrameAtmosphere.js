import { h } from '../../dist/nexa.js';

export function FrameAtmosphere({ variant, active }) {
  const className = [
    'p-atmosphere',
    `p-atmosphere--${variant}`,
    active && 'p-atmosphere--active',
  ].filter(Boolean).join(' ');

  return h('div', { className, ariaHidden: 'true' },
    h('span', { className: 'p-atmosphere__ring' }),
    h('span', { className: 'p-atmosphere__ring p-atmosphere__ring--inner' }),
    h('span', { className: 'p-atmosphere__sweep' }),
    h('span', { className: 'p-atmosphere__coordinate' }, '23° 18′ · 51° 10′'),
    h('div', { className: 'p-atmosphere__lines' },
      [0, 1, 2, 3].map((index) => h('span', {
        key: `line-${index}`,
        style: { '--p-atmosphere-index': index },
      })),
    ),
    h('div', { className: 'p-atmosphere__dots' },
      [0, 1, 2].map((index) => h('span', {
        key: `dot-${index}`,
        style: { '--p-atmosphere-index': index },
      })),
    ),
    h('div', { className: 'p-atmosphere__bars' },
      [0, 1, 2, 3, 4].map((index) => h('span', {
        key: `bar-${index}`,
        style: { '--p-atmosphere-index': index },
      })),
    ),
  );
}
