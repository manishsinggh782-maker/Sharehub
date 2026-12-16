export type LayerType = 'text' | 'image' | 'shape' | 'sticker';

export type ImageFilterType = 'none' | 'warm' | 'cool' | 'bw' | 'vintage' | 'vivid';

export type ShapeKind = 'rect' | 'circle' | 'star' | 'heart' | 'badge' | 'line' | 'arch';

export type PatternKind = 'none' | 'dots' | 'grid' | 'stripes' | 'confetti' | 'snow';

export type BorderStyleKind = 'none' | 'solid' | 'double' | 'dashed' | 'ornate';

export interface LayerShadow {
  enabled: boolean;
  color: string;
  blur: number;
  offsetX: number;
  offsetY: number;
}

export interface BaseLayer {
  id: string;
  type: LayerType;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  visible: boolean;
  locked: boolean;
  flipX: boolean;
  flipY: boolean;
  shadow: LayerShadow;
}

export interface TextLayer extends BaseLayer {
  type: 'text';
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: '400' | '600' | '700';
  fontStyle: 'normal' | 'italic';
  textAlign: 'left' | 'center' | 'right';
  color: string;
  lineHeight: number;
  letterSpacing: number;
  backgroundColor: string;
  padding: number;
  borderRadius: number;
}

export interface ImageLayer extends BaseLayer {
  type: 'image';
  src: string;
  objectFit: 'cover' | 'contain';
  cropZoom: number;
  cropX: number;
  cropY: number;
  borderRadius: number;
  borderWidth: number;
  borderColor: string;
  filter: ImageFilterType;
}

export interface ShapeLayer extends BaseLayer {
  type: 'shape';
  shape: ShapeKind;
  fill: string;
  stroke: string;
  strokeWidth: number;
  borderRadius: number;
}

export interface StickerLayer extends BaseLayer {
  type: 'sticker';
  emoji: string;
  label: string;
}

export type CanvasLayer = TextLayer | ImageLayer | ShapeLayer | StickerLayer;

export interface CanvasBackground {
  type: 'solid' | 'gradient' | 'image';
  color: string;
  gradientFrom: string;
  gradientTo: string;
  gradientAngle: number;
  imageUrl?: string;
  pattern: PatternKind;
  patternOpacity: number;
  borderStyle: BorderStyleKind;
  borderColor: string;
  borderWidth: number;
}

export interface CardTemplate {
  id: string;
  title: string;
  category: string;
  toolSlug: string;
  width: number;
  height: number;
  region: string;
  styleTag: string;
  background: CanvasBackground;
  layers: CanvasLayer[];
}

export interface SavedDesignProject {
  id: string;
  title: string;
  templateId?: string;
  toolSlug?: string;
  width: number;
  height: number;
  background: CanvasBackground;
  layers: CanvasLayer[];
  updatedAt: string;
  thumbnailDataUrl?: string;
}
