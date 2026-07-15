import { h, render, useEffect, useRef, useState } from './dist/nexa.js';
import { ZoomStage } from './dist/nexa-zoom.js';
import { SOURCES, STORY_FRAMES } from './data.js';
import { FrameContent } from './components/deck/FrameContent.js';
import { DeckChrome } from './components/shell/DeckChrome.js';

function App() {
  const [index, setIndex] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [transitionToken, setTransitionToken] = useState(0);
  const controllerRef = useRef(null);
  const transitionTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(transitionTimerRef.current), []);

  const handleIndexChange = (nextIndex) => {
    setIndex(nextIndex);
    setTransitioning(true);
    setTransitionToken((token) => token + 1);
    clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = setTimeout(() => setTransitioning(false), 1320);
  };

  const frames = STORY_FRAMES.map((frame, frameIndex) => ({
    ...frame,
    content: h(FrameContent, {
      key: frame.id,
      kind: frame.kind,
      active: frameIndex === index,
    }),
  }));

  return h('main', { className: 'p-app' },
    h(ZoomStage, {
      frames,
      path: STORY_FRAMES.map((frame) => frame.id),
      index,
      onIndexChange: handleIndexChange,
      controllerRef,
      duration: 1250,
      padding: 0.025,
      keyboardNav: true,
      advanceOnClick: false,
      className: transitioning ? 'p-stage p-stage--transitioning' : 'p-stage',
    }),
    transitioning && h('div', {
      key: transitionToken,
      className: 'p-transition-fade',
      ariaHidden: 'true',
    }),
    h(DeckChrome, {
      frames: STORY_FRAMES,
      index,
      onPrev: () => controllerRef.current?.prev(),
      onNext: () => controllerRef.current?.next(),
      onGoTo: (target) => controllerRef.current?.goTo(target),
      sourceUrl: SOURCES.plaenge,
    }),
  );
}

render(App, document.getElementById('app'));
