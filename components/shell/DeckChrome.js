import { h } from '../../dist/nexa.js';

export function DeckChrome({ frames, index, onPrev, onNext, onGoTo, sourceUrl }) {
  const current = frames[index];
  const isFirst = index === 0;
  const isLast = index === frames.length - 1;

  return h('div', { className: 'p-chrome' },
    h('header', { className: 'p-chrome__header' },
      h('a', { className: 'p-chrome__brand', href: sourceUrl, target: '_blank', rel: 'noreferrer', title: 'Abrir site oficial da Plaenge' },
        h('img', { src: './assets/images/plaenge-logo.svg', alt: 'Plaenge' }),
      ),
      h('div', { className: 'p-chrome__meta' },
        h('span', { className: 'p-chrome__chapter' }, current.title),
        h('span', { className: 'p-chrome__count' }, `${String(index + 1).padStart(2, '0')} / ${String(frames.length).padStart(2, '0')}`),
      ),
    ),
    h('nav', { className: 'p-chrome__chapters', ariaLabel: 'Capítulos da apresentação' },
      frames.map((frame, frameIndex) => h('button', {
        key: frame.id,
        className: frameIndex === index ? 'p-chrome__dot p-chrome__dot--active' : 'p-chrome__dot',
        onClick: () => onGoTo(frameIndex),
        ariaLabel: `Ir para ${frame.title}`,
        ariaCurrent: frameIndex === index ? 'step' : undefined,
        title: frame.title,
      }, h('span', null, frame.title))),
    ),
    h('div', { className: 'p-chrome__controls' },
      h('button', { className: 'p-chrome__button', onClick: onPrev, disabled: isFirst, ariaLabel: 'Cena anterior' }, '←'),
      h('div', { className: 'p-chrome__keyboard' }, h('span', null, '←'), h('span', null, '→'), h('small', null, 'navegar')),
      h('button', { className: 'p-chrome__button p-chrome__button--next', onClick: onNext, disabled: isLast, ariaLabel: 'Próxima cena' }, isLast ? '✓' : '→'),
    ),
  );
}
