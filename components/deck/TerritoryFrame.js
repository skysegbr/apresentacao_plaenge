import { h, useEffect } from '../../dist/nexa.js';
import { stagger, useTimeline } from '../../dist/nexa-motion.js';
import { CITIES } from '../../data.js';
import { FrameAtmosphere } from './FrameAtmosphere.js';

export function TerritoryFrame({ active }) {
  const cityTracks = Object.fromEntries(CITIES.map((city, index) => [
    `city-${index}`,
    stagger([{ at: 650, y: 24, opacity: 0 }, { at: 1080, y: 0, opacity: 1, ease: 'outCubic' }], 75, index),
  ]));

  const timeline = useTimeline({
    autoplay: false,
    duration: 2700,
    tracks: {
      photo: [{ at: 0, scale: 1.1, opacity: 0 }, { at: 1000, scale: 1, opacity: 1, ease: 'inOutCubic' }],
      title: [{ at: 250, x: -48, opacity: 0 }, { at: 950, x: 0, opacity: 1, ease: 'outCubic' }],
      traveler: [
        { at: 500, x: 0, y: 0, opacity: 0 },
        { at: 760, opacity: 1 },
        { at: 2150, path: 'M 0 0 C 160 -120 280 125 470 6 S 790 -95 1020 22', opacity: 1, ease: 'inOutCubic' },
        { at: 2550, opacity: 0 },
      ],
      ...cityTracks,
    },
  });

  useEffect(() => {
    if (active) timeline.gotoAndPlay(0);
  }, [active]);

  return h('article', { className: 'p-frame p-territory', ariaLabel: 'Presença da Plaenge no Brasil e no Chile' },
    h('img', { ref: timeline.track('photo'), className: 'p-territory__photo', src: './assets/images/sao-paulo-2023.jpg', alt: 'São Paulo, um dos mercados da Plaenge' }),
    h('div', { className: 'p-territory__shade' }),
    h(FrameAtmosphere, { variant: 'territory', active }),
    h('div', { className: 'p-territory__content' },
      h('header', { ref: timeline.track('title'), className: 'p-territory__header' },
        h('p', { className: 'p-kicker' }, 'Brasil ↔ Chile'),
        h('h2', { className: 'p-section-title' }, 'Presença que', h('br'), 'redesenha horizontes.'),
      ),
      h('div', { className: 'p-territory__route' },
        h('span', { className: 'p-territory__route-line' }),
        h('span', { ref: timeline.track('traveler'), className: 'p-territory__traveler' }),
      ),
      h('div', { className: 'p-territory__cities' },
        CITIES.map((city, index) => h('span', { key: city, ref: timeline.track(`city-${index}`), className: city === 'Chile' ? 'p-territory__city p-territory__city--accent' : 'p-territory__city' }, city)),
      ),
    ),
    h('span', { className: 'p-territory__caption' }, 'São Paulo · expansão iniciada em 2023'),
    h('span', { className: 'p-source' }, 'Mercados listados no site Plaenge'),
  );
}
