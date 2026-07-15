import { h } from '../../dist/nexa.js';
import { CoverFrame } from './CoverFrame.js';
import { OriginFrame } from './OriginFrame.js';
import { EssenceFrame } from './EssenceFrame.js';
import { ScaleFrame } from './ScaleFrame.js';
import { TerritoryFrame } from './TerritoryFrame.js';
import { InnovationFrame } from './InnovationFrame.js';
import { PhotoStoryFrame } from './PhotoStoryFrame.js';
import { LivingFrame } from './LivingFrame.js';
import { PanoramaFrame } from './PanoramaFrame.js';

const FRAME_BY_KIND = {
  cover: CoverFrame,
  origin: OriginFrame,
  essence: EssenceFrame,
  scale: ScaleFrame,
  territory: TerritoryFrame,
  innovation: InnovationFrame,
  architecture: PhotoStoryFrame,
  signatures: PhotoStoryFrame,
  interiors: PhotoStoryFrame,
  landscape: PhotoStoryFrame,
  living: LivingFrame,
  panorama: PanoramaFrame,
};

export function FrameContent({ kind, active }) {
  const Component = FRAME_BY_KIND[kind] || CoverFrame;
  return h(Component, { active, kind });
}
