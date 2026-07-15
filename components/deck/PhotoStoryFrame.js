import { h, useEffect } from '../../dist/nexa.js';
import { useTimeline } from '../../dist/nexa-motion.js';
import { PHOTO_STORIES } from '../../data.js';

export function PhotoStoryFrame({ active, kind }) {
  const story = PHOTO_STORIES[kind] || PHOTO_STORIES.architecture;
  const timeline = useTimeline({
    autoplay: false,
    duration: 2600,
    tracks: {
      photoA: [
        { at: 0, x: -86, scale: 1.08, opacity: 0 },
        { at: 1050, x: 0, scale: 1, opacity: 1, ease: 'inOutCubic' },
      ],
      photoB: [
        { at: 180, x: 104, y: 28, rotate: 3, opacity: 0 },
        { at: 1280, x: 0, y: 0, rotate: 0, opacity: 1, ease: 'outBack' },
      ],
      index: [
        { at: 380, y: -28, opacity: 0 },
        { at: 980, y: 0, opacity: 1, ease: 'outCubic' },
      ],
      kicker: [
        { at: 520, y: 22, opacity: 0 },
        { at: 1120, y: 0, opacity: 1, ease: 'outCubic' },
      ],
      title: [
        { at: 700, y: 64, opacity: 0 },
        { at: 1480, y: 0, opacity: 1, ease: 'outBack' },
      ],
      body: [
        { at: 1180, y: 26, opacity: 0 },
        { at: 1880, y: 0, opacity: 1, ease: 'outCubic' },
      ],
      rule: [
        { at: 1320, scaleX: 0, opacity: 0 },
        { at: 2120, scaleX: 1, opacity: 1, ease: 'outCubic' },
      ],
    },
  });

  useEffect(() => {
    if (active) timeline.gotoAndPlay(0);
  }, [active]);

  const className = `p-frame p-photo-story p-photo-story--${kind}${active ? ' p-photo-story--active' : ''}`;

  return h('article', { className, ariaLabel: `${story.kicker}: ${story.title.join(' ')}` },
    h('div', { className: 'p-photo-story__grid', ariaHidden: 'true' }),
    h('figure', { ref: timeline.track('photoA'), className: 'p-photo-story__photo p-photo-story__photo--a' },
      h('div', { className: 'p-photo-story__image-wrap' },
        h('img', { src: story.imageA, alt: story.imageAAlt }),
      ),
      h('figcaption', null, story.imageALabel),
    ),
    h('figure', { ref: timeline.track('photoB'), className: 'p-photo-story__photo p-photo-story__photo--b' },
      h('div', { className: 'p-photo-story__image-wrap' },
        h('img', { src: story.imageB, alt: story.imageBAlt }),
      ),
      h('figcaption', null, story.imageBLabel),
    ),
    h('div', { className: 'p-photo-story__wash' }),
    h('div', { className: 'p-photo-story__kinetic', ariaHidden: 'true' },
      h('span', { className: 'p-photo-story__orbit' }),
      h('span', { className: 'p-photo-story__sweep' }),
      h('span', { className: 'p-photo-story__trace p-photo-story__trace--1' }),
      h('span', { className: 'p-photo-story__trace p-photo-story__trace--2' }),
      h('span', { className: 'p-photo-story__trace p-photo-story__trace--3' }),
      h('span', { className: 'p-photo-story__focus' }),
    ),
    h('section', { className: 'p-photo-story__copy' },
      h('span', { ref: timeline.track('index'), className: 'p-photo-story__index' }, story.index),
      h('p', { ref: timeline.track('kicker'), className: 'p-photo-story__kicker' }, story.kicker),
      h('h2', { ref: timeline.track('title'), className: 'p-photo-story__title' },
        story.title[0], h('br'), h('em', null, story.title[1]),
      ),
      h('div', { ref: timeline.track('rule'), className: 'p-photo-story__rule' }),
      h('p', { ref: timeline.track('body'), className: 'p-photo-story__body' }, story.body),
    ),
    h('span', { className: 'p-photo-story__source' }, story.source),
  );
}
