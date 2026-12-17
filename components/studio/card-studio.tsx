'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { jsPDF } from 'jspdf';
import Link from 'next/link';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Bookmark,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileJson,
  FlipHorizontal,
  FlipVertical,
  FolderOpen,
  Gift,
  Grid3X3,
  Heart,
  ImagePlus,
  Italic,
  Layers,
  LayoutTemplate,
  Lock,
  MailOpen,
  Maximize2,
  Minimize2,
  Palette,
  Plus,
  QrCode,
  Redo2,
  RotateCcw,
  RotateCw,
  Save,
  Search,
  Share2,
  Sparkles,
  Trash2,
  Type,
  Undo2,
  Unlock,
  Upload,
  Wand2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ALL_TEMPLATES, getTemplateById, TEMPLATE_CATEGORIES } from '@/data/templates';
import { CURATED_WISHES, STUDIO_STICKERS } from '@/data/templates/wishes';
import {
  exportAnimatedGifBlob,
  exportAnimatedVideoBlob,
  renderDesignToCanvas,
  type SurpriseEffect,
} from '@/lib/canvas-renderer';
import {
  deleteProjectLocally,
  getFavoriteTemplateIds,
  listSavedProjects,
  saveProjectLocally,
  toggleFavoriteTemplateId,
} from '@/lib/studio-storage';
import { SITE_URL } from '@/lib/site-config';
import type {
  BorderStyleKind,
  CanvasBackground,
  CanvasLayer,
  CardTemplate,
  ImageFilterType,
  ImageLayer,
  PatternKind,
  SavedDesignProject,
  ShapeKind,
  ShapeLayer,
  StickerLayer,
  TextLayer,
} from '@/types/studio';
import { TemplateThumbnail } from '@/components/studio/template-thumbnail';
import { cn } from '@/lib/utils';

type EditorTab = 'templates' | 'info' | 'wishes' | 'photo' | 'design' | 'surprise' | 'drafts';

interface StudioSnapshot {
  width: number;
  height: number;
  background: CanvasBackground;
  layers: CanvasLayer[];
}

interface CardStudioProps {
  initialToolSlug?: string;
  initialTemplateCategory?: string;
  initialTemplateId?: string;
  initialGreeting?: string;
  initialWidth?: number;
  initialHeight?: number;
}

const FONT_OPTIONS = [
  { label: 'Playfair Display (Editorial Serif)', value: 'var(--font-card-playfair), Georgia, serif' },
  { label: 'Fraunces (Warm Display Serif)', value: 'var(--font-card-fraunces), Georgia, serif' },
  { label: 'Lora (Classic Book Serif)', value: 'var(--font-card-lora), Georgia, serif' },
  { label: 'Outfit (Modern Geometric)', value: 'var(--font-card-outfit), sans-serif' },
  { label: 'Oswald (Bold Condensed)', value: 'var(--font-card-oswald), sans-serif' },
  { label: 'Dancing Script (Calligraphy)', value: 'var(--font-card-script), cursive' },
  { label: 'Caveat (Handwritten)', value: 'var(--font-card-caveat), cursive' },
  { label: 'DM Sans (Clean UI Sans)', value: 'var(--font-body), sans-serif' },
];

const DIMENSION_PRESETS = [
  { label: 'Greeting Card (1200×1600)', w: 1200, h: 1600 },
  { label: 'Square Post (1080×1080)', w: 1080, h: 1080 },
  { label: 'Instagram Story (1080×1920)', w: 1080, h: 1920 },
  { label: 'YouTube Thumbnail (1280×720)', w: 1280, h: 720 },
  { label: 'Pinterest Pin (1000×1500)', w: 1000, h: 1500 },
  { label: 'Facebook Cover (1640×624)', w: 1640, h: 624 },
  { label: 'Wide Banner (1600×600)', w: 1600, h: 600 },
  { label: 'Gift Tag (800×1200)', w: 800, h: 1200 },
];

const DEFAULT_SHADOW = {
  enabled: false,
  color: 'rgba(15, 23, 42, 0.25)',
  blur: 14,
  offsetX: 0,
  offsetY: 6,
};

const PRO_COLOR_THEMES: {
  id: string;
  label: string;
  gradFrom: string;
  gradTo: string;
  accent: string;
  ink: string;
  mutedInk: string;
}[] = [
  {
    id: 'swiss-crimson',
    label: 'Swiss Crimson',
    gradFrom: '#7f1d1d',
    gradTo: '#dc2626',
    accent: '#fbbf24',
    ink: '#ffffff',
    mutedInk: '#fee2e2',
  },
  {
    id: 'dutch-orange',
    label: 'Dutch Orange',
    gradFrom: '#c2410c',
    gradTo: '#f97316',
    accent: '#1d4ed8',
    ink: '#ffffff',
    mutedInk: '#ffedd5',
  },
  {
    id: 'nordic-midsummer',
    label: 'Nordic Summer',
    gradFrom: '#0c4a6e',
    gradTo: '#0284c7',
    accent: '#facc15',
    ink: '#f8fafc',
    mutedInk: '#e0f2fe',
  },
  {
    id: 'royal-indigo',
    label: 'Royal Indigo',
    gradFrom: '#0f1021',
    gradTo: '#312e81',
    accent: '#f59e0b',
    ink: '#ffffff',
    mutedInk: '#c7d2fe',
  },
  {
    id: 'emerald-gold',
    label: 'Emerald Gold',
    gradFrom: '#022c22',
    gradTo: '#065f46',
    accent: '#facc15',
    ink: '#ecfdf5',
    mutedInk: '#a7f3d0',
  },
  {
    id: 'ivory-editorial',
    label: 'Ivory Classic',
    gradFrom: '#fcfbf8',
    gradTo: '#f1f5f9',
    accent: '#4f46e5',
    ink: '#0f172a',
    mutedInk: '#475569',
  },
];

function cloneSnapshot(snap: StudioSnapshot): StudioSnapshot {
  return JSON.parse(JSON.stringify(snap)) as StudioSnapshot;
}

export function CardStudio({
  initialToolSlug,
  initialTemplateCategory = 'All',
  initialTemplateId,
  initialGreeting,
  initialWidth,
  initialHeight,
}: CardStudioProps) {
  const startingTemplate: CardTemplate = useMemo(() => {
    if (initialTemplateId) {
      const byId = getTemplateById(initialTemplateId);
      if (byId) return byId;
    }
    if (initialToolSlug) {
      const byTool = ALL_TEMPLATES.find((t) => t.toolSlug === initialToolSlug);
      if (byTool) return byTool;
    }
    if (initialTemplateCategory && initialTemplateCategory !== 'All') {
      const byCat = ALL_TEMPLATES.find((t) => t.category === initialTemplateCategory);
      if (byCat) return byCat;
    }
    return ALL_TEMPLATES[0];
  }, [initialTemplateId, initialToolSlug, initialTemplateCategory]);

  const trimmedInitialGreeting = initialGreeting?.trim();
  const [activeTab, setActiveTab] = useState<EditorTab>(trimmedInitialGreeting ? 'info' : 'templates');
  const [projectTitle, setProjectTitle] = useState(startingTemplate.title);
  const [activeTemplateId, setActiveTemplateId] = useState(startingTemplate.id);

  const [canvasW, setCanvasW] = useState(initialWidth ?? startingTemplate.width);
  const [canvasH, setCanvasH] = useState(initialHeight ?? startingTemplate.height);
  const [background, setBackground] = useState<CanvasBackground>(() =>
    JSON.parse(JSON.stringify(startingTemplate.background))
  );
  const [layers, setLayers] = useState<CanvasLayer[]>(() => {
    const cloned = JSON.parse(JSON.stringify(startingTemplate.layers)) as CanvasLayer[];
    if (trimmedInitialGreeting) {
      const msgLayer =
        cloned.find((l): l is TextLayer => l.type === 'text' && l.name === 'Message') ??
        cloned.find((l): l is TextLayer => l.type === 'text');
      if (msgLayer) {
        msgLayer.text = trimmedInitialGreeting;
      }
    }
    return cloned;
  });

  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(
    startingTemplate.layers[0]?.id ?? null
  );
  const [history, setHistory] = useState<StudioSnapshot[]>([]);
  const [redoStack, setRedoStack] = useState<StudioSnapshot[]>([]);

  const [zoomMode, setZoomMode] = useState<'fit' | number>('fit');
  const [previewMode, setPreviewMode] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [stageView, setStageView] = useState<'cover' | 'opened'>('opened');
  const [surpriseEffect, setSurpriseEffect] = useState<SurpriseEffect>('sparkles');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [exportingFormat, setExportingFormat] = useState<string | null>(null);

  // Template browser filters
  const [tplSearch, setTplSearch] = useState('');
  const [tplCategory, setTplCategory] = useState<string>(
    initialTemplateCategory !== 'All' ? initialTemplateCategory : startingTemplate.category
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [savedDrafts, setSavedDrafts] = useState<SavedDesignProject[]>([]);

  // QR generator inside Surprise tab
  const [qrTargetUrl, setQrTargetUrl] = useState<string>(
    initialToolSlug ? `${SITE_URL}/tools/${initialToolSlug}` : `${SITE_URL}/studio`
  );
  const [qrPreviewDataUrl, setQrPreviewDataUrl] = useState<string>('');

  // Snap guides during drag
  const [snapGuideX, setSnapGuideX] = useState(false);
  const [snapGuideY, setSnapGuideY] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [viewportSize, setViewportSize] = useState({ w: 680, h: 640 });
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const bgFileInputRef = useRef<HTMLInputElement | null>(null);
  const jsonImportRef = useRef<HTMLInputElement | null>(null);
  const replacePhotoLayerIdRef = useRef<string | null>(null);

  const dragStateRef = useRef<{
    kind: 'move' | 'resize' | 'rotate';
    layerId: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
    origRot: number;
    centerX: number;
    centerY: number;
  } | null>(null);

  const notify = useCallback((msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  useEffect(() => {
    Promise.resolve().then(() => setFavoriteIds(getFavoriteTemplateIds()));
    listSavedProjects().then(setSavedDrafts).catch(() => {});
  }, []);

  useEffect(() => {
    QRCode.toDataURL(qrTargetUrl || SITE_URL, { width: 320, margin: 2 })
      .then(setQrPreviewDataUrl)
      .catch(() => {});
  }, [qrTargetUrl]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setViewportSize({
          w: Math.max(280, entry.contentRect.width - 32),
          h: Math.max(320, entry.contentRect.height - 32),
        });
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [fullscreen, previewMode]);

  const effectiveScale = useMemo(() => {
    if (zoomMode === 'fit') {
      const s = Math.min(viewportSize.w / canvasW, viewportSize.h / canvasH, 0.72);
      return Math.max(0.18, s);
    }
    return zoomMode;
  }, [zoomMode, viewportSize, canvasW, canvasH]);

  const pushHistory = useCallback(() => {
    setHistory((prev) => [
      ...prev.slice(-24),
      cloneSnapshot({ width: canvasW, height: canvasH, background, layers }),
    ]);
    setRedoStack([]);
  }, [canvasW, canvasH, background, layers]);

  const handleUndo = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setRedoStack((r) => [
        ...r,
        cloneSnapshot({ width: canvasW, height: canvasH, background, layers }),
      ]);
      setCanvasW(last.width);
      setCanvasH(last.height);
      setBackground(last.background);
      setLayers(last.layers);
      return prev.slice(0, -1);
    });
  }, [canvasW, canvasH, background, layers]);

  const handleRedo = useCallback(() => {
    setRedoStack((prev) => {
      if (prev.length === 0) return prev;
      const next = prev[prev.length - 1];
      setHistory((h) => [
        ...h,
        cloneSnapshot({ width: canvasW, height: canvasH, background, layers }),
      ]);
      setCanvasW(next.width);
      setCanvasH(next.height);
      setBackground(next.background);
      setLayers(next.layers);
      return prev.slice(0, -1);
    });
  }, [canvasW, canvasH, background, layers]);

  const selectedLayer = useMemo(
    () => layers.find((l) => l.id === selectedLayerId) ?? null,
    [layers, selectedLayerId]
  );

  const updateLayer = useCallback(
    (id: string, patch: Partial<CanvasLayer>, recordHistory = false) => {
      if (recordHistory) pushHistory();
      setLayers((prev) =>
        prev.map((layer) => (layer.id === id ? ({ ...layer, ...patch } as CanvasLayer) : layer))
      );
    },
    [pushHistory]
  );

  const applyTemplate = useCallback(
    (tpl: CardTemplate) => {
      pushHistory();
      setActiveTemplateId(tpl.id);
      setProjectTitle(tpl.title);
      setCanvasW(tpl.width);
      setCanvasH(tpl.height);
      setBackground(JSON.parse(JSON.stringify(tpl.background)));
      const nextLayers = JSON.parse(JSON.stringify(tpl.layers)) as CanvasLayer[];
      setLayers(nextLayers);
      setSelectedLayerId(nextLayers[0]?.id ?? null);
      notify(`Loaded "${tpl.title}"`);
    },
    [pushHistory, notify]
  );

  const nextLayerSeqRef = useRef(1);
  const createLayerId = useCallback((prefix: string) => {
    const n = nextLayerSeqRef.current;
    nextLayerSeqRef.current += 1;
    return `${prefix}-${n}`;
  }, []);

  const addTextLayer = useCallback(() => {
    pushHistory();
    const id = createLayerId('text');
    const next: TextLayer = {
      id,
      type: 'text',
      name: 'New Text',
      x: Math.round(canvasW * 0.15),
      y: Math.round(canvasH * 0.42),
      width: Math.round(canvasW * 0.7),
      height: 120,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      flipX: false,
      flipY: false,
      shadow: { ...DEFAULT_SHADOW },
      text: 'Double-click or edit text here',
      fontFamily: FONT_OPTIONS[0].value,
      fontSize: 48,
      fontWeight: '700',
      fontStyle: 'normal',
      textAlign: 'center',
      color: '#1e293b',
      lineHeight: 1.2,
      letterSpacing: 0,
      backgroundColor: 'transparent',
      padding: 8,
      borderRadius: 8,
    };
    setLayers((prev) => [...prev, next]);
    setSelectedLayerId(id);
  }, [pushHistory, createLayerId, canvasW, canvasH]);

  const addShapeLayer = useCallback((shape: ShapeKind) => {
    pushHistory();
    const id = createLayerId('shape');
    const next: ShapeLayer = {
      id,
      type: 'shape',
      name: `Shape (${shape})`,
      x: Math.round(canvasW * 0.35),
      y: Math.round(canvasH * 0.35),
      width: shape === 'line' ? Math.round(canvasW * 0.4) : 240,
      height: shape === 'line' ? 8 : 240,
      rotation: 0,
      opacity: 0.9,
      visible: true,
      locked: false,
      flipX: false,
      flipY: false,
      shadow: { ...DEFAULT_SHADOW },
      shape,
      fill: '#4f46e5',
      stroke: '#ffffff',
      strokeWidth: 0,
      borderRadius: shape === 'rect' ? 24 : 0,
    };
    setLayers((prev) => [...prev, next]);
    setSelectedLayerId(id);
  }, [pushHistory, createLayerId, canvasW, canvasH]);

  const addStickerLayer = useCallback((emoji: string, label: string) => {
    pushHistory();
    const id = createLayerId('sticker');
    const next: StickerLayer = {
      id,
      type: 'sticker',
      name: label,
      x: Math.round(canvasW / 2 - 70),
      y: Math.round(canvasH / 2 - 70),
      width: 140,
      height: 140,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      flipX: false,
      flipY: false,
      shadow: { ...DEFAULT_SHADOW },
      emoji,
      label,
    };
    setLayers((prev) => [...prev, next]);
    setSelectedLayerId(id);
  }, [pushHistory, createLayerId, canvasW, canvasH]);

  const addImageFromDataUrl = useCallback(
    (dataUrl: string, label = 'Uploaded Photo', targetId?: string | null) => {
      pushHistory();
      if (targetId) {
        setLayers((prev) =>
          prev.map((l) =>
            l.id === targetId && l.type === 'image' ? ({ ...l, src: dataUrl, name: label } as ImageLayer) : l
          )
        );
        setSelectedLayerId(targetId);
        notify('Updated photo frame locally.');
        return;
      }

      const id = `img-${Date.now()}`;
      const size = Math.round(Math.min(canvasW, canvasH) * 0.52);
      const next: ImageLayer = {
        id,
        type: 'image',
        name: label,
        x: Math.round((canvasW - size) / 2),
        y: Math.round((canvasH - size) / 2),
        width: size,
        height: size,
        rotation: 0,
        opacity: 1,
        visible: true,
        locked: false,
        flipX: false,
        flipY: false,
        shadow: { enabled: true, color: 'rgba(15, 23, 42, 0.18)', blur: 16, offsetX: 0, offsetY: 6 },
        src: dataUrl,
        objectFit: 'cover',
        cropZoom: 1,
        cropX: 0,
        cropY: 0,
        borderRadius: 20,
        borderWidth: 6,
        borderColor: '#ffffff',
        filter: 'none',
      };
      setLayers((prev) => [...prev, next]);
      setSelectedLayerId(id);
      notify('Photo added locally to canvas.');
    },
    [pushHistory, canvasW, canvasH, notify]
  );

  const handleLocalPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        addImageFromDataUrl(reader.result, file.name.slice(0, 24), replacePhotoLayerIdRef.current);
        replacePhotoLayerIdRef.current = null;
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleBgPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        pushHistory();
        setBackground((prev) => ({ ...prev, type: 'image', imageUrl: reader.result as string }));
        notify('Background photo applied locally.');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const duplicateSelected = () => {
    if (!selectedLayer) return;
    pushHistory();
    const copy = JSON.parse(JSON.stringify(selectedLayer)) as CanvasLayer;
    copy.id = `${copy.type}-${Date.now()}`;
    copy.name = `${copy.name} Copy`;
    copy.x += 28;
    copy.y += 28;
    setLayers((prev) => [...prev, copy]);
    setSelectedLayerId(copy.id);
  };

  const deleteSelected = useCallback(() => {
    if (!selectedLayerId) return;
    pushHistory();
    setLayers((prev) => prev.filter((l) => l.id !== selectedLayerId));
    setSelectedLayerId(null);
  }, [selectedLayerId, pushHistory]);

  const moveLayerOrder = (id: string, dir: 'up' | 'down') => {
    pushHistory();
    setLayers((prev) => {
      const idx = prev.findIndex((l) => l.id === id);
      if (idx === -1) return prev;
      const target = dir === 'up' ? idx + 1 : idx - 1;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  const alignSelectedLayer = (mode: 'left' | 'centerX' | 'right' | 'top' | 'centerY' | 'bottom') => {
    if (!selectedLayer) return;
    pushHistory();
    const margin = 48;
    const patch: Partial<CanvasLayer> = {};
    if (mode === 'left') patch.x = margin;
    if (mode === 'centerX') patch.x = Math.round((canvasW - selectedLayer.width) / 2);
    if (mode === 'right') patch.x = Math.round(canvasW - selectedLayer.width - margin);
    if (mode === 'top') patch.y = margin;
    if (mode === 'centerY') patch.y = Math.round((canvasH - selectedLayer.height) / 2);
    if (mode === 'bottom') patch.y = Math.round(canvasH - selectedLayer.height - margin);
    updateLayer(selectedLayer.id, patch);
  };

  const applyProTheme = (theme: (typeof PRO_COLOR_THEMES)[number]) => {
    pushHistory();
    setBackground((prev) => ({
      ...prev,
      type: 'gradient',
      color: theme.gradFrom,
      gradientFrom: theme.gradFrom,
      gradientTo: theme.gradTo,
      borderColor: theme.accent,
    }));
    setLayers((prev) =>
      prev.map((layer) => {
        if (layer.type === 'text') {
          const isAccent =
            layer.name === 'Kicker' ||
            layer.name === 'Eyebrow' ||
            layer.name === 'Signature' ||
            layer.name === 'Date / Occasion';
          return {
            ...layer,
            color: isAccent ? theme.accent : layer.name === 'Message' ? theme.mutedInk : theme.ink,
          };
        }
        if (layer.type === 'shape') {
          return {
            ...layer,
            fill: layer.fill === 'transparent' ? 'transparent' : theme.accent,
            stroke: layer.stroke === 'transparent' ? 'transparent' : theme.accent,
          };
        }
        return layer;
      })
    );
    notify(`Applied ${theme.label} palette.`);
  };

  const resizeCanvasWithReflow = (nextW: number, nextH: number) => {
    if (nextW === canvasW && nextH === canvasH) return;
    pushHistory();
    const scaleX = nextW / canvasW;
    const scaleY = nextH / canvasH;
    const uni = Math.min(scaleX, scaleY);
    setLayers((prev) =>
      prev.map((l) => ({
        ...l,
        x: Math.round(l.x * scaleX),
        y: Math.round(l.y * scaleY),
        width: Math.max(40, Math.round(l.width * scaleX)),
        height: Math.max(24, Math.round(l.height * scaleY)),
        ...(l.type === 'text' ? { fontSize: Math.max(12, Math.round(l.fontSize * uni)) } : {}),
      }))
    );
    setCanvasW(nextW);
    setCanvasH(nextH);
    notify(`Smart-reflowed layout to ${nextW} × ${nextH}px.`);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedLayerId && !selectedLayer?.locked) {
          e.preventDefault();
          deleteSelected();
        }
      } else if (selectedLayerId && !selectedLayer?.locked) {
        const step = e.shiftKey ? 10 : 2;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          updateLayer(selectedLayerId, { x: (selectedLayer?.x ?? 0) - step });
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          updateLayer(selectedLayerId, { x: (selectedLayer?.x ?? 0) + step });
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          updateLayer(selectedLayerId, { y: (selectedLayer?.y ?? 0) - step });
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          updateLayer(selectedLayerId, { y: (selectedLayer?.y ?? 0) + step });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedLayerId, selectedLayer, handleUndo, handleRedo, deleteSelected, updateLayer]);

  // Pointer dragging / resizing / rotating on canvas
  const startInteraction = (
    e: React.PointerEvent,
    kind: 'move' | 'resize' | 'rotate',
    layer: CanvasLayer
  ) => {
    if (previewMode || layer.locked) return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setSelectedLayerId(layer.id);
    pushHistory();
    const rect = (e.currentTarget.closest('[data-canvas-stage="true"]') as HTMLElement)?.getBoundingClientRect();
    const centerX = rect ? rect.left + ((layer.x + layer.width / 2) * effectiveScale) : e.clientX;
    const centerY = rect ? rect.top + ((layer.y + layer.height / 2) * effectiveScale) : e.clientY;
    dragStateRef.current = {
      kind,
      layerId: layer.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: layer.x,
      origY: layer.y,
      origW: layer.width,
      origH: layer.height,
      origRot: layer.rotation,
      centerX,
      centerY,
    };
  };

  const handleStagePointerMove = (e: React.PointerEvent) => {
    const st = dragStateRef.current;
    if (!st) return;
    const dx = (e.clientX - st.startX) / effectiveScale;
    const dy = (e.clientY - st.startY) / effectiveScale;

    if (st.kind === 'move') {
      let nextX = Math.round(st.origX + dx);
      let nextY = Math.round(st.origY + dy);
      const layerCenterX = nextX + st.origW / 2;
      const layerCenterY = nextY + st.origH / 2;
      const snapX = Math.abs(layerCenterX - canvasW / 2) < 18;
      const snapY = Math.abs(layerCenterY - canvasH / 2) < 18;
      if (snapX) nextX = Math.round(canvasW / 2 - st.origW / 2);
      if (snapY) nextY = Math.round(canvasH / 2 - st.origH / 2);
      setSnapGuideX(snapX);
      setSnapGuideY(snapY);
      updateLayer(st.layerId, { x: nextX, y: nextY });
    } else if (st.kind === 'resize') {
      updateLayer(st.layerId, {
        width: Math.max(40, Math.round(st.origW + dx)),
        height: Math.max(24, Math.round(st.origH + dy)),
      });
    } else if (st.kind === 'rotate') {
      const angle = (Math.atan2(e.clientY - st.centerY, e.clientX - st.centerX) * 180) / Math.PI + 90;
      updateLayer(st.layerId, { rotation: Math.round(angle) });
    }
  };

  const endInteraction = () => {
    dragStateRef.current = null;
    setSnapGuideX(false);
    setSnapGuideY(false);
  };

  const insertWish = (wishText: string) => {
    pushHistory();
    const bodyLayer =
      layers.find((l) => l.type === 'text' && l.id.includes('body')) ??
      layers.find((l) => l.type === 'text' && l.name.toLowerCase().includes('message')) ??
      layers.find((l) => l.type === 'text');
    if (bodyLayer) {
      updateLayer(bodyLayer.id, { text: wishText });
      setSelectedLayerId(bodyLayer.id);
      notify('Inserted wish onto card.');
    } else {
      addTextLayer();
    }
  };

  // Export handlers
  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const safeSlug = projectTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'sharetara-design';

  const handleExport = async (format: 'png' | 'jpg' | 'pdf' | 'gif' | 'video') => {
    try {
      setExportingFormat(format.toUpperCase());
      const canvas = document.createElement('canvas');

      if (format === 'png' || format === 'jpg') {
        await renderDesignToCanvas(canvas, canvasW, canvasH, background, layers, 'none', 0, 1);
        const mime = format === 'png' ? 'image/png' : 'image/jpeg';
        const blob = await new Promise<Blob>((resolve, reject) =>
          canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Export failed'))), mime, 0.94)
        );
        triggerDownload(blob, `${safeSlug}.${format}`);
        notify(`Downloaded ${format.toUpperCase()} locally.`);
      } else if (format === 'pdf') {
        await renderDesignToCanvas(canvas, canvasW, canvasH, background, layers, 'none', 0, 1);
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        const orientation = canvasW >= canvasH ? 'landscape' : 'portrait';
        const pdf = new jsPDF({ orientation, unit: 'px', format: [canvasW, canvasH] });
        pdf.addImage(imgData, 'JPEG', 0, 0, canvasW, canvasH);
        pdf.save(`${safeSlug}.pdf`);
        notify('Downloaded print-ready PDF.');
      } else if (format === 'gif') {
        const blob = await exportAnimatedGifBlob(canvasW, canvasH, background, layers, surpriseEffect);
        triggerDownload(blob, `${safeSlug}.gif`);
        notify('Downloaded animated GIF.');
      } else if (format === 'video') {
        const { blob, ext } = await exportAnimatedVideoBlob(
          canvasW,
          canvasH,
          background,
          layers,
          surpriseEffect
        );
        triggerDownload(blob, `${safeSlug}.${ext}`);
        notify(`Downloaded ${ext.toUpperCase()} animation.`);
      }
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Export failed on this browser.');
    } finally {
      setExportingFormat(null);
    }
  };

  const handleWebShare = async () => {
    try {
      const canvas = document.createElement('canvas');
      await renderDesignToCanvas(canvas, canvasW, canvasH, background, layers, 'none', 0, 1);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (blob && navigator.share && navigator.canShare) {
        const file = new File([blob], `${safeSlug}.png`, { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: projectTitle,
            text: 'Created with ShareTara',
            files: [file],
          });
          return;
        }
      }
      if (navigator.share) {
        await navigator.share({ title: projectTitle, url: qrTargetUrl });
        return;
      }
      await navigator.clipboard.writeText(qrTargetUrl);
      notify('Copied share link to clipboard.');
    } catch {
      // user canceled share
    }
  };

  const handleSaveDraft = async () => {
    const canvas = document.createElement('canvas');
    await renderDesignToCanvas(canvas, Math.round(canvasW * 0.35), Math.round(canvasH * 0.35), background, layers, 'none', 0, 1);
    const thumbCanvas = document.createElement('canvas');
    await renderDesignToCanvas(thumbCanvas, canvasW, canvasH, background, layers, 'none', 0, 1);
    const small = document.createElement('canvas');
    small.width = 240;
    small.height = Math.round((240 * canvasH) / canvasW);
    small.getContext('2d')?.drawImage(thumbCanvas, 0, 0, small.width, small.height);

    const project: SavedDesignProject = {
      id: `proj-${Date.now()}`,
      title: projectTitle || 'Untitled Design',
      templateId: activeTemplateId,
      toolSlug: initialToolSlug,
      width: canvasW,
      height: canvasH,
      background,
      layers,
      updatedAt: new Date().toISOString(),
      thumbnailDataUrl: small.toDataURL('image/jpeg', 0.72),
    };
    await saveProjectLocally(project);
    const refreshed = await listSavedProjects();
    setSavedDrafts(refreshed);
    notify('Saved project locally in browser.');
  };

  const handleExportProjectJson = () => {
    const payload: SavedDesignProject = {
      id: `export-${Date.now()}`,
      title: projectTitle,
      templateId: activeTemplateId,
      toolSlug: initialToolSlug,
      width: canvasW,
      height: canvasH,
      background,
      layers,
      updatedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    triggerDownload(blob, `${safeSlug}.sharetara.json`);
    notify('Exported editable project JSON.');
  };

  const handleImportProjectJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as SavedDesignProject;
        if (!parsed.layers || !parsed.background) throw new Error('Invalid file');
        pushHistory();
        setProjectTitle(parsed.title || 'Imported Project');
        setCanvasW(parsed.width || 1200);
        setCanvasH(parsed.height || 1600);
        setBackground(parsed.background);
        setLayers(parsed.layers);
        setSelectedLayerId(parsed.layers[0]?.id ?? null);
        notify('Imported editable project JSON.');
      } catch {
        notify('Invalid ShareTara JSON project file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const filteredTemplates = useMemo(() => {
    return ALL_TEMPLATES.filter((t) => {
      const catMatch = tplCategory === 'All' || tplCategory === 'Favorites'
        ? tplCategory === 'Favorites'
          ? favoriteIds.includes(t.id)
          : true
        : t.category === tplCategory;
      const q = tplSearch.trim().toLowerCase();
      const qMatch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.styleTag.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [tplCategory, tplSearch, favoriteIds]);

  const textLayers = useMemo(() => layers.filter((l): l is TextLayer => l.type === 'text'), [layers]);
  const imageLayers = useMemo(() => layers.filter((l): l is ImageLayer => l.type === 'image'), [layers]);

  const tabs: { id: EditorTab; label: string; icon: React.ReactNode }[] = [
    { id: 'templates', label: 'Templates', icon: <LayoutTemplate className="h-4 w-4" /> },
    { id: 'info', label: 'Info', icon: <Type className="h-4 w-4" /> },
    { id: 'wishes', label: 'Wishes', icon: <Sparkles className="h-4 w-4" /> },
    { id: 'photo', label: 'Photo', icon: <ImagePlus className="h-4 w-4" /> },
    { id: 'design', label: 'Design', icon: <Palette className="h-4 w-4" /> },
    { id: 'surprise', label: 'Surprise', icon: <Wand2 className="h-4 w-4" /> },
    { id: 'drafts', label: 'Drafts', icon: <FolderOpen className="h-4 w-4" /> },
  ];

  const bgCss: React.CSSProperties =
    background.type === 'gradient'
      ? {
          backgroundImage: `linear-gradient(${background.gradientAngle}deg, ${background.gradientFrom}, ${background.gradientTo})`,
        }
      : background.type === 'image' && background.imageUrl
      ? {
          backgroundColor: background.color,
          backgroundImage: `url(${background.imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }
      : { backgroundColor: background.color };

  return (
    <div
      className={cn(
        'flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#131622]',
        fullscreen ? 'fixed inset-0 z-50 rounded-none border-0' : 'min-h-[760px]'
      )}
    >
      {/* Hidden local file pickers */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleLocalPhotoUpload}
      />
      <input
        ref={bgFileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleBgPhotoUpload}
      />
      <input
        ref={jsonImportRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={handleImportProjectJson}
      />

      {/* International Occasion Quick-Switch & Ready Presets */}
      <div className="space-y-3 border-b border-slate-200 bg-slate-50/70 px-4 py-3.5 dark:border-slate-800 dark:bg-[#0e111b]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            International Occasions ({TEMPLATE_CATEGORIES.length} Categories)
          </span>
          <span className="text-emerald-700 dark:text-emerald-400 font-medium">
            100% Browser Private · Live GIF, Video, PNG, JPG &amp; PDF
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TEMPLATE_CATEGORIES.map((cat) => {
            const active = tplCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setTplCategory(cat);
                  const first = ALL_TEMPLATES.find((t) => t.category === cat);
                  if (first) applyTemplate(first);
                }}
                className={cn(
                  'rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0',
                  active
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-300'
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-medium text-slate-500 dark:text-slate-400 mr-1">Ready Presets:</span>
            {[
              { id: 'new-year-card-maker-01', label: 'New Year 2027 Gold' },
              { id: 'international-festival-card-maker-01', label: 'Swiss 1. August' },
              { id: 'international-festival-card-maker-02', label: 'Dutch Koningsdag' },
              { id: 'international-festival-card-maker-03', label: 'Swedish Midsommar' },
              { id: 'eid-mubarak-card-maker-01', label: 'Eid / Idul Fitri' },
              { id: 'lunar-new-year-card-maker-01', label: 'Lunar New Year' },
              { id: 'christmas-card-maker-01', label: 'Evergreen Xmas' },
            ].map((preset) => {
              const tpl = getTemplateById(preset.id);
              if (!tpl) return null;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setTplCategory(tpl.category);
                    applyTemplate(tpl);
                    setStageView('opened');
                  }}
                  className={cn(
                    'rounded-lg border px-2.5 py-1 font-medium transition-colors whitespace-nowrap',
                    activeTemplateId === preset.id
                      ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-500/60 dark:bg-amber-950/40 dark:text-amber-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-300'
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
          <Link
            href="/templates"
            className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
          >
            Browse All {ALL_TEMPLATES.length}+ Templates →
          </Link>
        </div>
      </div>

      {/* Top Studio Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
        <div className="flex items-center gap-2 min-w-0">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-[#0b0d14]">
            <button
              type="button"
              onClick={() => setStageView('cover')}
              className={cn(
                'rounded-md px-2.5 py-1 text-xs font-semibold transition-colors',
                stageView === 'cover'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              )}
            >
              Cover
            </button>
            <button
              type="button"
              onClick={() => setStageView('opened')}
              className={cn(
                'rounded-md px-2.5 py-1 text-xs font-semibold transition-colors',
                stageView === 'opened'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              )}
            >
              Opened
            </button>
            <button
              type="button"
              title="Replay reveal animation"
              onClick={() => {
                setStageView('cover');
                setTimeout(() => setStageView('opened'), 450);
              }}
              className="rounded-md px-2 py-1 text-xs text-slate-500 hover:text-indigo-600 dark:text-slate-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
          <input
            type="text"
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
            aria-label="Design Title"
            className="w-36 sm:w-56 truncate rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0b0d14] dark:text-white"
          />
          <span className="hidden md:inline-block text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
            {canvasW} × {canvasH}px
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            title="Undo"
            aria-label="Undo"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Undo2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={redoStack.length === 0}
            title="Redo"
            aria-label="Redo"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Redo2 className="h-4 w-4" />
          </button>

          <div className="hidden sm:flex items-center gap-1 rounded-lg border border-slate-200 px-1.5 py-1 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setZoomMode(Math.max(0.25, +(effectiveScale - 0.1).toFixed(2)))}
              aria-label="Zoom out"
              className="p-1 text-slate-600 hover:text-indigo-600 dark:text-slate-300"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomMode('fit')}
              className="px-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 tabular-nums"
            >
              {zoomMode === 'fit' ? 'Fit' : `${Math.round(effectiveScale * 100)}%`}
            </button>
            <button
              type="button"
              onClick={() => setZoomMode(Math.min(1.5, +(effectiveScale + 0.1).toFixed(2)))}
              aria-label="Zoom in"
              className="p-1 text-slate-600 hover:text-indigo-600 dark:text-slate-300"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowGrid((g) => !g)}
            title="Toggle Safe-Zone & Rule-of-Thirds Grid"
            aria-label="Toggle Grid Guides"
            className={cn(
              'inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors whitespace-nowrap',
              showGrid
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
            )}
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Guides</span>
          </button>

          <button
            type="button"
            onClick={() => setPreviewMode((p) => !p)}
            className={cn(
              'inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap',
              previewMode
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
            )}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{previewMode ? 'Edit' : 'Preview'}</span>
          </button>

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            aria-label={fullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={handleSaveDraft}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Save className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Save</span>
          </button>

          <button
            type="button"
            onClick={handleWebShare}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Share</span>
          </button>

          {/* Primary Download Menu */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={!!exportingFormat}
              onClick={() => handleExport('png')}
              className="inline-flex h-9 items-center gap-1.5 rounded-l-lg bg-indigo-600 px-3 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{exportingFormat ? `${exportingFormat}…` : 'PNG'}</span>
            </button>
            <button
              type="button"
              disabled={!!exportingFormat}
              onClick={() => handleExport('jpg')}
              className="inline-flex h-9 items-center bg-indigo-600 px-2.5 text-xs font-semibold text-white border-l border-indigo-500 hover:bg-indigo-700 disabled:opacity-60"
            >
              JPG
            </button>
            <button
              type="button"
              disabled={!!exportingFormat}
              onClick={() => handleExport('pdf')}
              className="inline-flex h-9 items-center bg-indigo-600 px-2.5 text-xs font-semibold text-white border-l border-indigo-500 hover:bg-indigo-700 disabled:opacity-60"
            >
              PDF
            </button>
            <button
              type="button"
              disabled={!!exportingFormat}
              onClick={() => handleExport('gif')}
              className="inline-flex h-9 items-center bg-violet-600 px-2.5 text-xs font-semibold text-white border-l border-violet-500 hover:bg-violet-700 disabled:opacity-60"
            >
              GIF
            </button>
            <button
              type="button"
              disabled={!!exportingFormat}
              onClick={() => handleExport('video')}
              title="Export animated video (MP4/WebM where supported)"
              className="inline-flex h-9 items-center rounded-r-lg bg-violet-700 px-2.5 text-xs font-semibold text-white border-l border-violet-500 hover:bg-violet-800 disabled:opacity-60"
            >
              Video
            </button>
          </div>
        </div>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="flex items-center justify-between border-b border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-medium text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-200"
        >
          <span className="flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5" />
            {statusMessage}
          </span>
        </div>
      )}

      {/* Main Split Workspace */}
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        {/* Left Navigation + Tool Drawer */}
        {!previewMode && (
          <div className="flex flex-col border-b border-slate-200 lg:col-span-5 xl:col-span-4 lg:border-b-0 lg:border-r dark:border-slate-800">
            {/* 7-Tab Ribbon */}
            <div
              role="tablist"
              aria-label="Editor Sections"
              className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50 px-2 py-2 dark:border-slate-800 dark:bg-[#0b0d14]"
            >
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0',
                    activeTab === tab.id
                      ? 'bg-white text-indigo-600 shadow-sm dark:bg-[#131622] dark:text-indigo-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  )}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Active Panel Body */}
            <div className="flex-1 overflow-y-auto p-4 max-h-[540px] lg:max-h-[700px] space-y-5">
              {/* TAB 1: TEMPLATES */}
              {activeTab === 'templates' && (
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="search"
                      value={tplSearch}
                      onChange={(e) => setTplSearch(e.target.value)}
                      placeholder="Search 250+ templates..."
                      className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0b0d14] dark:text-white"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Filter template category"
                      value={tplCategory}
                      onChange={(e) => setTplCategory(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-[#0b0d14] dark:text-slate-200"
                    >
                      <option value="All">All Categories ({ALL_TEMPLATES.length})</option>
                      <option value="Favorites">Favorites ({favoriteIds.length})</option>
                      {TEMPLATE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {filteredTemplates.slice(0, 36).map((tpl) => {
                      const isFav = favoriteIds.includes(tpl.id);
                      const isActive = activeTemplateId === tpl.id;
                      return (
                        <div
                          key={tpl.id}
                          className={cn(
                            'group relative flex flex-col overflow-hidden rounded-xl border transition-all',
                            isActive
                              ? 'border-indigo-600 ring-2 ring-indigo-500/20'
                              : 'border-slate-200 hover:border-indigo-400 dark:border-slate-800'
                          )}
                        >
                          <button
                            type="button"
                            onClick={() => applyTemplate(tpl)}
                            className="w-full text-left focus-visible:outline-none"
                          >
                            <TemplateThumbnail template={tpl} />
                            <div className="bg-white p-2 dark:bg-[#131622]">
                              <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                                {tpl.title}
                              </p>
                              <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                                {tpl.category}
                              </p>
                            </div>
                          </button>
                          <button
                            type="button"
                            aria-label={isFav ? 'Remove from favorites' : 'Save template to favorites'}
                            onClick={() => setFavoriteIds(toggleFavoriteTemplateId(tpl.id))}
                            className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm hover:text-rose-600 dark:bg-slate-900/90 dark:text-slate-200"
                          >
                            <Heart className={cn('h-3.5 w-3.5', isFav && 'fill-rose-500 text-rose-500')} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  {filteredTemplates.length === 0 && (
                    <p className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
                      No templates match that filter. Try another category or clear search.
                    </p>
                  )}
                </div>
              )}

              {/* TAB 2: INFO (QUICK TEXT EDITING) */}
              {activeTab === 'info' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      Card Text Fields
                    </h3>
                    <button
                      type="button"
                      onClick={addTextLayer}
                      className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Text
                    </button>
                  </div>

                  {textLayers.map((tl) => (
                    <div
                      key={tl.id}
                      onClick={() => setSelectedLayerId(tl.id)}
                      className={cn(
                        'space-y-2 rounded-xl border p-3 transition-colors',
                        selectedLayerId === tl.id
                          ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/20'
                          : 'border-slate-200 dark:border-slate-800'
                      )}
                    >
                      <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                        <span>{tl.name}</span>
                        <span>{tl.fontSize}px</span>
                      </div>
                      <textarea
                        rows={tl.text.length > 50 ? 3 : 2}
                        value={tl.text}
                        onChange={(e) => updateLayer(tl.id, { text: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0b0d14] dark:text-white"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 3: WISHES */}
              {activeTab === 'wishes' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Click any international greeting message below to insert it directly into your card’s message block.
                  </p>
                  {CURATED_WISHES.map((group) => (
                    <div key={group.category} className="space-y-2">
                      <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
                        {group.category}
                      </h4>
                      <div className="space-y-1.5">
                        {group.wishes.map((w, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => insertWish(w)}
                            className="w-full rounded-lg border border-slate-200 bg-white p-2.5 text-left text-xs leading-relaxed text-slate-700 transition-colors hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-[#0b0d14] dark:text-slate-300 dark:hover:border-indigo-500"
                          >
                            {w}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 4: PHOTO */}
              {activeTab === 'photo' && (
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => {
                      replacePhotoLayerIdRef.current = null;
                      fileInputRef.current?.click();
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50/50 px-4 py-5 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/30 dark:text-indigo-300"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Upload Photo From Device (Local Only)</span>
                  </button>

                  {imageLayers.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
                        Photo Slots On Canvas
                      </h4>
                      {imageLayers.map((img) => (
                        <div
                          key={img.id}
                          onClick={() => setSelectedLayerId(img.id)}
                          className={cn(
                            'space-y-3 rounded-xl border p-3',
                            selectedLayerId === img.id
                              ? 'border-indigo-500'
                              : 'border-slate-200 dark:border-slate-800'
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                              {img.name}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                replacePhotoLayerIdRef.current = img.id;
                                fileInputRef.current?.click();
                              }}
                              className="rounded-md bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-indigo-700"
                            >
                              Replace Photo
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <label className="space-y-1">
                              <span className="text-slate-500">Filter</span>
                              <select
                                value={img.filter}
                                onChange={(e) =>
                                  updateLayer(img.id, { filter: e.target.value as ImageFilterType })
                                }
                                className="w-full rounded border border-slate-200 bg-white px-2 py-1 dark:border-slate-700 dark:bg-[#0b0d14]"
                              >
                                <option value="none">Original</option>
                                <option value="warm">Warm</option>
                                <option value="cool">Cool</option>
                                <option value="bw">Black & White</option>
                                <option value="vintage">Vintage</option>
                                <option value="vivid">Vivid</option>
                              </select>
                            </label>
                            <label className="space-y-1">
                              <span className="text-slate-500">Crop Zoom ({img.cropZoom.toFixed(1)}x)</span>
                              <input
                                type="range"
                                min={1}
                                max={2.5}
                                step={0.1}
                                value={img.cropZoom}
                                onChange={(e) =>
                                  updateLayer(img.id, { cropZoom: Number(e.target.value) })
                                }
                                className="w-full accent-indigo-600"
                              />
                            </label>
                            <label className="space-y-1">
                              <span className="text-slate-500">Corner Radius</span>
                              <input
                                type="range"
                                min={0}
                                max={200}
                                value={img.borderRadius}
                                onChange={(e) =>
                                  updateLayer(img.id, { borderRadius: Number(e.target.value) })
                                }
                                className="w-full accent-indigo-600"
                              />
                            </label>
                            <label className="space-y-1">
                              <span className="text-slate-500">Frame Border</span>
                              <input
                                type="range"
                                min={0}
                                max={24}
                                value={img.borderWidth}
                                onChange={(e) =>
                                  updateLayer(img.id, { borderWidth: Number(e.target.value) })
                                }
                                className="w-full accent-indigo-600"
                              />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 5: DESIGN (BACKGROUND, ELEMENTS, LAYER INSPECTOR) */}
              {activeTab === 'design' && (
                <div className="space-y-5">
                  {/* Add Elements */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
                      Add Elements
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={addTextLayer}
                        className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium hover:border-indigo-400 dark:border-slate-700"
                      >
                        + Text
                      </button>
                      {(['rect', 'circle', 'star', 'heart', 'arch', 'line'] as ShapeKind[]).map((sh) => (
                        <button
                          key={sh}
                          type="button"
                          onClick={() => addShapeLayer(sh)}
                          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium capitalize hover:border-indigo-400 dark:border-slate-700"
                        >
                          + {sh}
                        </button>
                      ))}
                    </div>

                    <div className="pt-1">
                      <p className="mb-1.5 text-[11px] font-medium text-slate-500">Stickers</p>
                      <div className="flex flex-wrap gap-1">
                        {STUDIO_STICKERS.map((s) => (
                          <button
                            key={s.label}
                            type="button"
                            title={s.label}
                            onClick={() => addStickerLayer(s.emoji, s.label)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-base hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800"
                          >
                            {s.emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Selected Layer Controls */}
                  {selectedLayer && (
                    <div className="space-y-3 rounded-xl border border-indigo-200 bg-indigo-50/30 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/20">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                          Selected: {selectedLayer.name}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            title="Bring Forward"
                            onClick={() => moveLayerOrder(selectedLayer.id, 'up')}
                            className="rounded p-1 hover:bg-white dark:hover:bg-slate-800"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Send Backward"
                            onClick={() => moveLayerOrder(selectedLayer.id, 'down')}
                            className="rounded p-1 hover:bg-white dark:hover:bg-slate-800"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Duplicate"
                            onClick={duplicateSelected}
                            className="rounded p-1 hover:bg-white dark:hover:bg-slate-800"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            title={selectedLayer.locked ? 'Unlock' : 'Lock'}
                            onClick={() =>
                              updateLayer(selectedLayer.id, { locked: !selectedLayer.locked })
                            }
                            className="rounded p-1 hover:bg-white dark:hover:bg-slate-800"
                          >
                            {selectedLayer.locked ? (
                              <Lock className="h-3.5 w-3.5 text-amber-600" />
                            ) : (
                              <Unlock className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            title="Delete Layer"
                            onClick={deleteSelected}
                            className="rounded p-1 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Text Specific Controls */}
                      {selectedLayer.type === 'text' && (
                        <div className="space-y-2.5 text-xs">
                          <select
                            aria-label="Font Family"
                            value={selectedLayer.fontFamily}
                            onChange={(e) =>
                              updateLayer(selectedLayer.id, { fontFamily: e.target.value }, true)
                            }
                            className="w-full rounded border border-slate-200 bg-white px-2 py-1.5 dark:border-slate-700 dark:bg-[#0b0d14]"
                          >
                            {FONT_OPTIONS.map((f) => (
                              <option key={f.label} value={f.value}>
                                {f.label}
                              </option>
                            ))}
                          </select>

                          <div className="grid grid-cols-3 gap-2">
                            <label className="space-y-1">
                              <span className="text-slate-500">Size</span>
                              <input
                                type="number"
                                min={10}
                                max={220}
                                value={selectedLayer.fontSize}
                                onChange={(e) =>
                                  updateLayer(selectedLayer.id, { fontSize: Number(e.target.value) || 24 })
                                }
                                className="w-full rounded border border-slate-200 bg-white px-2 py-1 dark:border-slate-700 dark:bg-[#0b0d14]"
                              />
                            </label>
                            <label className="space-y-1">
                              <span className="text-slate-500">Weight</span>
                              <select
                                value={selectedLayer.fontWeight}
                                onChange={(e) =>
                                  updateLayer(selectedLayer.id, {
                                    fontWeight: e.target.value as '400' | '600' | '700',
                                  })
                                }
                                className="w-full rounded border border-slate-200 bg-white px-2 py-1 dark:border-slate-700 dark:bg-[#0b0d14]"
                              >
                                <option value="400">Regular</option>
                                <option value="600">SemiBold</option>
                                <option value="700">Bold</option>
                              </select>
                            </label>
                            <label className="space-y-1">
                              <span className="text-slate-500">Color</span>
                              <input
                                type="color"
                                value={selectedLayer.color}
                                onChange={(e) =>
                                  updateLayer(selectedLayer.id, { color: e.target.value })
                                }
                                className="h-7 w-full cursor-pointer rounded border border-slate-200 dark:border-slate-700"
                              />
                            </label>
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => updateLayer(selectedLayer.id, { textAlign: 'left' })}
                                className={cn(
                                  'rounded border p-1.5',
                                  selectedLayer.textAlign === 'left'
                                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950'
                                    : 'border-slate-200 dark:border-slate-700'
                                )}
                              >
                                <AlignLeft className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => updateLayer(selectedLayer.id, { textAlign: 'center' })}
                                className={cn(
                                  'rounded border p-1.5',
                                  selectedLayer.textAlign === 'center'
                                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950'
                                    : 'border-slate-200 dark:border-slate-700'
                                )}
                              >
                                <AlignCenter className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => updateLayer(selectedLayer.id, { textAlign: 'right' })}
                                className={cn(
                                  'rounded border p-1.5',
                                  selectedLayer.textAlign === 'right'
                                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950'
                                    : 'border-slate-200 dark:border-slate-700'
                                )}
                              >
                                <AlignRight className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                title="Toggle Italic"
                                onClick={() =>
                                  updateLayer(selectedLayer.id, {
                                    fontStyle: selectedLayer.fontStyle === 'italic' ? 'normal' : 'italic',
                                  })
                                }
                                className={cn(
                                  'rounded border p-1.5',
                                  selectedLayer.fontStyle === 'italic'
                                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950'
                                    : 'border-slate-200 dark:border-slate-700'
                                )}
                              >
                                <Italic className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => alignSelectedLayer('centerX')}
                              className="rounded border border-slate-200 px-2 py-1 text-[11px] font-medium dark:border-slate-700"
                            >
                              Center H
                            </button>
                          </div>

                          {/* Pro Typography Tracking, Leading & Pill Highlight */}
                          <div className="grid grid-cols-2 gap-2 pt-1">
                            <label className="space-y-1">
                              <span className="text-slate-500">
                                Line Height ({selectedLayer.lineHeight.toFixed(2)})
                              </span>
                              <input
                                type="range"
                                min={0.9}
                                max={2.0}
                                step={0.05}
                                value={selectedLayer.lineHeight}
                                onChange={(e) =>
                                  updateLayer(selectedLayer.id, { lineHeight: Number(e.target.value) })
                                }
                                className="w-full accent-indigo-600"
                              />
                            </label>
                            <label className="space-y-1">
                              <span className="text-slate-500">
                                Letter Spacing ({selectedLayer.letterSpacing}px)
                              </span>
                              <input
                                type="range"
                                min={-2}
                                max={14}
                                step={1}
                                value={selectedLayer.letterSpacing}
                                onChange={(e) =>
                                  updateLayer(selectedLayer.id, {
                                    letterSpacing: Number(e.target.value),
                                  })
                                }
                                className="w-full accent-indigo-600"
                              />
                            </label>
                          </div>
                        </div>
                      )}

                      {/* Shape Colors */}
                      {selectedLayer.type === 'shape' && (
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <label className="space-y-1">
                            <span className="text-slate-500">Fill</span>
                            <input
                              type="color"
                              value={
                                selectedLayer.fill === 'transparent' ? '#4f46e5' : selectedLayer.fill
                              }
                              onChange={(e) =>
                                updateLayer(selectedLayer.id, { fill: e.target.value })
                              }
                              className="h-7 w-full cursor-pointer rounded border border-slate-200 dark:border-slate-700"
                            />
                          </label>
                          <label className="space-y-1">
                            <span className="text-slate-500">Stroke</span>
                            <input
                              type="color"
                              value={
                                selectedLayer.stroke === 'transparent'
                                  ? '#ffffff'
                                  : selectedLayer.stroke
                              }
                              onChange={(e) =>
                                updateLayer(selectedLayer.id, {
                                  stroke: e.target.value,
                                  strokeWidth: Math.max(2, selectedLayer.strokeWidth),
                                })
                              }
                              className="h-7 w-full cursor-pointer rounded border border-slate-200 dark:border-slate-700"
                            />
                          </label>
                        </div>
                      )}

                      {/* Universal Transform Controls */}
                      <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                        <label className="space-y-1">
                          <span className="text-slate-500">
                            Opacity ({Math.round(selectedLayer.opacity * 100)}%)
                          </span>
                          <input
                            type="range"
                            min={0.1}
                            max={1}
                            step={0.05}
                            value={selectedLayer.opacity}
                            onChange={(e) =>
                              updateLayer(selectedLayer.id, { opacity: Number(e.target.value) })
                            }
                            className="w-full accent-indigo-600"
                          />
                        </label>
                        <label className="space-y-1">
                          <span className="text-slate-500">Rotate ({selectedLayer.rotation}°)</span>
                          <input
                            type="range"
                            min={-180}
                            max={180}
                            value={selectedLayer.rotation}
                            onChange={(e) =>
                              updateLayer(selectedLayer.id, { rotation: Number(e.target.value) })
                            }
                            className="w-full accent-indigo-600"
                          />
                        </label>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
                        <button
                          type="button"
                          onClick={() =>
                            updateLayer(selectedLayer.id, { flipX: !selectedLayer.flipX })
                          }
                          className="inline-flex items-center gap-1 rounded border border-slate-200 px-2 py-1 dark:border-slate-700"
                        >
                          <FlipHorizontal className="h-3 w-3" /> Flip H
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateLayer(selectedLayer.id, { flipY: !selectedLayer.flipY })
                          }
                          className="inline-flex items-center gap-1 rounded border border-slate-200 px-2 py-1 dark:border-slate-700"
                        >
                          <FlipVertical className="h-3 w-3" /> Flip V
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateLayer(selectedLayer.id, {
                              shadow: {
                                ...selectedLayer.shadow,
                                enabled: !selectedLayer.shadow.enabled,
                              },
                            })
                          }
                          className={cn(
                            'rounded border px-2 py-1',
                            selectedLayer.shadow.enabled
                              ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950'
                              : 'border-slate-200 dark:border-slate-700'
                          )}
                        >
                          Shadow
                        </button>
                      </div>
                      {/* Precision 6-Way Stage Alignment */}
                      <div className="space-y-1 pt-1">
                        <span className="text-[11px] font-medium text-slate-500">Quick Align on Canvas</span>
                        <div className="grid grid-cols-6 gap-1 text-[11px]">
                          {(
                            [
                              { id: 'left', label: 'Left' },
                              { id: 'centerX', label: 'Center' },
                              { id: 'right', label: 'Right' },
                              { id: 'top', label: 'Top' },
                              { id: 'centerY', label: 'Mid' },
                              { id: 'bottom', label: 'Bottom' },
                            ] as const
                          ).map((btn) => (
                            <button
                              key={btn.id}
                              type="button"
                              onClick={() => alignSelectedLayer(btn.id)}
                              className="rounded border border-slate-200 bg-white py-1 font-medium text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-[#0b0d14] dark:text-slate-200"
                            >
                              {btn.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 1-Click Pro Color Theme Palettes */}
                  <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                    <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
                      1-Click Pro Color Themes
                    </h4>
                    <div className="grid grid-cols-3 gap-1.5">
                      {PRO_COLOR_THEMES.map((theme) => (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => applyProTheme(theme)}
                          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white p-1.5 text-left text-[11px] font-medium text-slate-800 hover:border-indigo-400 dark:border-slate-800 dark:bg-[#0b0d14] dark:text-slate-200"
                        >
                          <span
                            className="h-4 w-4 shrink-0 rounded-full border border-white/40"
                            style={{
                              background: `linear-gradient(135deg, ${theme.gradFrom}, ${theme.gradTo})`,
                            }}
                          />
                          <span className="truncate">{theme.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Background & Dimensions */}
                  <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                    <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
                      Canvas Size (Smart Reflow) &amp; Background
                    </h4>
                    <select
                      aria-label="Canvas Dimension Preset"
                      value={`${canvasW}x${canvasH}`}
                      onChange={(e) => {
                        const found = DIMENSION_PRESETS.find(
                          (p) => `${p.w}x${p.h}` === e.target.value
                        );
                        if (found) {
                          resizeCanvasWithReflow(found.w, found.h);
                        }
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-[#0b0d14]"
                    >
                      {DIMENSION_PRESETS.map((p) => (
                        <option key={p.label} value={`${p.w}x${p.h}`}>
                          {p.label}
                        </option>
                      ))}
                    </select>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <label className="space-y-1">
                        <span className="text-slate-500">Width (px)</span>
                        <input
                          type="number"
                          min={300}
                          max={3000}
                          value={canvasW}
                          onChange={(e) => setCanvasW(Math.max(300, Number(e.target.value) || 1200))}
                          className="w-full rounded border border-slate-200 bg-white px-2 py-1 dark:border-slate-700 dark:bg-[#0b0d14]"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="text-slate-500">Height (px)</span>
                        <input
                          type="number"
                          min={300}
                          max={3000}
                          value={canvasH}
                          onChange={(e) => setCanvasH(Math.max(300, Number(e.target.value) || 1600))}
                          className="w-full rounded border border-slate-200 bg-white px-2 py-1 dark:border-slate-700 dark:bg-[#0b0d14]"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <label className="space-y-1">
                        <span className="text-slate-500">Fill Type</span>
                        <select
                          value={background.type}
                          onChange={(e) =>
                            setBackground((prev) => ({
                              ...prev,
                              type: e.target.value as 'solid' | 'gradient' | 'image',
                            }))
                          }
                          className="w-full rounded border border-slate-200 bg-white px-2 py-1 dark:border-slate-700 dark:bg-[#0b0d14]"
                        >
                          <option value="solid">Solid Color</option>
                          <option value="gradient">Gradient</option>
                          <option value="image">Background Photo</option>
                        </select>
                      </label>
                      <label className="space-y-1">
                        <span className="text-slate-500">Pattern Overlay</span>
                        <select
                          value={background.pattern}
                          onChange={(e) =>
                            setBackground((prev) => ({
                              ...prev,
                              pattern: e.target.value as PatternKind,
                            }))
                          }
                          className="w-full rounded border border-slate-200 bg-white px-2 py-1 dark:border-slate-700 dark:bg-[#0b0d14]"
                        >
                          <option value="none">None</option>
                          <option value="dots">Dots</option>
                          <option value="grid">Grid</option>
                          <option value="stripes">Stripes</option>
                          <option value="snow">Snow</option>
                          <option value="confetti">Confetti</option>
                        </select>
                      </label>
                    </div>

                    {background.type === 'solid' && (
                      <label className="flex items-center justify-between text-xs">
                        <span className="text-slate-500">Background Color</span>
                        <input
                          type="color"
                          value={background.color}
                          onChange={(e) =>
                            setBackground((prev) => ({ ...prev, color: e.target.value }))
                          }
                          className="h-7 w-20 cursor-pointer rounded border border-slate-200 dark:border-slate-700"
                        />
                      </label>
                    )}

                    {background.type === 'gradient' && (
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <label className="space-y-1">
                          <span className="text-slate-500">From</span>
                          <input
                            type="color"
                            value={background.gradientFrom}
                            onChange={(e) =>
                              setBackground((prev) => ({ ...prev, gradientFrom: e.target.value }))
                            }
                            className="h-7 w-full cursor-pointer rounded border border-slate-200 dark:border-slate-700"
                          />
                        </label>
                        <label className="space-y-1">
                          <span className="text-slate-500">To</span>
                          <input
                            type="color"
                            value={background.gradientTo}
                            onChange={(e) =>
                              setBackground((prev) => ({ ...prev, gradientTo: e.target.value }))
                            }
                            className="h-7 w-full cursor-pointer rounded border border-slate-200 dark:border-slate-700"
                          />
                        </label>
                      </div>
                    )}

                    {background.type === 'image' && (
                      <button
                        type="button"
                        onClick={() => bgFileInputRef.current?.click()}
                        className="w-full rounded-lg border border-slate-200 py-2 text-xs font-medium hover:border-indigo-400 dark:border-slate-700"
                      >
                        Choose Local Background Image
                      </button>
                    )}

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <label className="space-y-1">
                        <span className="text-slate-500">Border Style</span>
                        <select
                          value={background.borderStyle}
                          onChange={(e) =>
                            setBackground((prev) => ({
                              ...prev,
                              borderStyle: e.target.value as BorderStyleKind,
                            }))
                          }
                          className="w-full rounded border border-slate-200 bg-white px-2 py-1 dark:border-slate-700 dark:bg-[#0b0d14]"
                        >
                          <option value="none">None</option>
                          <option value="solid">Solid</option>
                          <option value="double">Double</option>
                          <option value="dashed">Dashed</option>
                          <option value="ornate">Ornate Frame</option>
                        </select>
                      </label>
                      <label className="space-y-1">
                        <span className="text-slate-500">Border Color</span>
                        <input
                          type="color"
                          value={background.borderColor}
                          onChange={(e) =>
                            setBackground((prev) => ({ ...prev, borderColor: e.target.value }))
                          }
                          className="h-7 w-full cursor-pointer rounded border border-slate-200 dark:border-slate-700"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Layer Stack */}
                  <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Layers ({layers.length})</span>
                    </div>
                    <div className="space-y-1">
                      {[...layers].reverse().map((l) => (
                        <div
                          key={l.id}
                          onClick={() => setSelectedLayerId(l.id)}
                          className={cn(
                            'flex cursor-pointer items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs',
                            selectedLayerId === l.id
                              ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30'
                              : 'border-slate-200 dark:border-slate-800'
                          )}
                        >
                          <span className="truncate font-medium">{l.name}</span>
                          <button
                            type="button"
                            aria-label={l.visible ? 'Hide layer' : 'Show layer'}
                            onClick={(e) => {
                              e.stopPropagation();
                              updateLayer(l.id, { visible: !l.visible });
                            }}
                            className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                          >
                            {l.visible ? (
                              <Eye className="h-3.5 w-3.5" />
                            ) : (
                              <EyeOff className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: SURPRISE (ANIMATION & QR CODE) */}
              {activeTab === 'surprise' && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
                      Animated Celebration Overlay (for GIF & Video Export)
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          { id: 'none', label: 'No Effect' },
                          { id: 'confetti', label: 'Confetti Burst' },
                          { id: 'snow', label: 'Winter Snowfall' },
                          { id: 'sparkles', label: 'Golden Sparkles' },
                        ] as { id: SurpriseEffect; label: string }[]
                      ).map((eff) => (
                        <button
                          key={eff.id}
                          type="button"
                          onClick={() => setSurpriseEffect(eff.id)}
                          className={cn(
                            'rounded-lg border px-3 py-2 text-xs font-medium transition-colors',
                            surpriseEffect === eff.id
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                              : 'border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-300'
                          )}
                        >
                          {eff.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => handleExport('gif')}
                        className="flex-1 rounded-lg bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-700"
                      >
                        Render Animated GIF
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExport('video')}
                        className="flex-1 rounded-lg border border-violet-300 px-3 py-2 text-xs font-semibold text-violet-700 hover:bg-violet-50 dark:border-violet-800 dark:text-violet-300"
                      >
                        Export Video
                      </button>
                    </div>
                  </div>

                  {/* QR Code Helper */}
                  <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white">
                      <QrCode className="h-4 w-4 text-indigo-600" />
                      <span>Generate QR Code for RSVP or Sharing</span>
                    </div>
                    <input
                      type="url"
                      value={qrTargetUrl}
                      onChange={(e) => setQrTargetUrl(e.target.value)}
                      placeholder="https://www.sharetara.pdftara.com/..."
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-[#0b0d14]"
                    />
                    {qrPreviewDataUrl && (
                      <div className="flex items-center gap-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={qrPreviewDataUrl}
                          alt="Generated QR code"
                          className="h-24 w-24 rounded-lg border border-slate-200 bg-white p-1"
                        />
                        <div className="space-y-2">
                          <button
                            type="button"
                            onClick={() => addImageFromDataUrl(qrPreviewDataUrl, 'QR Code')}
                            className="block rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                          >
                            Insert QR Onto Card
                          </button>
                          <a
                            href={qrPreviewDataUrl}
                            download="sharetara-qr.png"
                            className="inline-block text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                          >
                            Download QR PNG
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 7: DRAFTS (LOCAL PROJECTS & JSON) */}
              {activeTab === 'drafts' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleSaveDraft}
                      className="flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                      Save Local Draft
                    </button>
                    <button
                      type="button"
                      onClick={handleExportProjectJson}
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                    >
                      <FileJson className="h-3.5 w-3.5" />
                      Export JSON
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => jsonImportRef.current?.click()}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 py-2 text-xs font-medium text-slate-600 hover:border-indigo-400 dark:border-slate-700 dark:text-slate-300"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Import Editable Project JSON
                  </button>

                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
                      Saved Projects ({savedDrafts.length})
                    </h4>
                    {savedDrafts.length === 0 ? (
                      <p className="rounded-lg border border-slate-200 p-4 text-center text-xs text-slate-500 dark:border-slate-800">
                        No local drafts saved yet. Click Save Local Draft above to store a project in your browser.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {savedDrafts.map((proj) => (
                          <div
                            key={proj.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-2.5 dark:border-slate-800"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {proj.thumbnailDataUrl && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={proj.thumbnailDataUrl}
                                  alt={proj.title}
                                  className="h-12 w-10 rounded object-cover border border-slate-200"
                                />
                              )}
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                                  {proj.title}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  {new Date(proj.updatedAt).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  pushHistory();
                                  setProjectTitle(proj.title);
                                  setCanvasW(proj.width);
                                  setCanvasH(proj.height);
                                  setBackground(proj.background);
                                  setLayers(proj.layers);
                                  setSelectedLayerId(proj.layers[0]?.id ?? null);
                                  notify(`Loaded "${proj.title}"`);
                                }}
                                className="rounded bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
                              >
                                Open
                              </button>
                              <button
                                type="button"
                                aria-label="Delete draft"
                                onClick={async () => {
                                  await deleteProjectLocally(proj.id);
                                  setSavedDrafts(await listSavedProjects());
                                }}
                                className="rounded p-1 text-slate-400 hover:text-rose-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Right Interactive Canvas Viewport */}
        <div
          ref={viewportRef}
          onClick={() => setSelectedLayerId(null)}
          onPointerMove={handleStagePointerMove}
          onPointerUp={endInteraction}
          onPointerCancel={endInteraction}
          className={cn(
            'relative flex flex-col items-center justify-between gap-5 overflow-auto bg-gradient-to-br from-slate-100 via-slate-100 to-indigo-50/60 p-4 sm:p-8 dark:from-[#07090f] dark:via-[#0b0d14] dark:to-[#13162b]',
            previewMode ? 'lg:col-span-12' : 'lg:col-span-7 xl:col-span-8'
          )}
        >
          <div className="flex flex-1 items-center justify-center w-full">
            {stageView === 'cover' ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setStageView('opened');
                }}
                style={{
                  width: canvasW * effectiveScale,
                  height: canvasH * effectiveScale,
                  background: `linear-gradient(145deg, ${background.gradientFrom || '#0b0d14'}, ${background.gradientTo || '#1e1b4b'})`,
                }}
                className="group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-amber-400/50 p-6 text-center shadow-2xl transition-transform duration-300 hover:scale-[1.01]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-xl border border-amber-400/40"
                />
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/40 transition-transform duration-200 group-hover:scale-110">
                    <MailOpen className="h-8 w-8" />
                  </span>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold tracking-widest text-amber-300 uppercase">
                      {tplCategory} Special Edition
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {projectTitle}
                    </h3>
                    <p className="text-xs text-slate-300">
                      Sealed &amp; ready to reveal — tap to open your personalized card
                    </p>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-md">
                    <Gift className="h-4 w-4" />
                    Tap to Open Card
                  </span>
                </div>
              </button>
            ) : (
              <div
                data-canvas-stage="true"
                style={{
                  width: canvasW * effectiveScale,
                  height: canvasH * effectiveScale,
                }}
                className="relative shrink-0 shadow-2xl ring-1 ring-slate-900/10 dark:ring-white/10"
              >
                {/* True-scale inner stage */}
                <div
                  style={{
                    width: canvasW,
                    height: canvasH,
                    transform: `scale(${effectiveScale})`,
                    transformOrigin: 'top left',
                    ...bgCss,
                  }}
                  className="relative overflow-hidden"
                >
                  {/* Pattern Overlay */}
                  {background.pattern !== 'none' && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        opacity: background.patternOpacity,
                        backgroundImage:
                          background.pattern === 'dots' || background.pattern === 'snow'
                            ? 'radial-gradient(#ffffff 2.5px, transparent 2.5px)'
                            : background.pattern === 'grid'
                            ? 'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)'
                            : background.pattern === 'stripes'
                            ? 'repeating-linear-gradient(45deg, rgba(255,255,255,0.4), rgba(255,255,255,0.4) 10px, transparent 10px, transparent 36px)'
                            : 'radial-gradient(#fde047 2.5px, transparent 2.5px), radial-gradient(#f472b6 2.5px, transparent 2.5px)',
                        backgroundSize:
                          background.pattern === 'grid'
                            ? '64px 64px'
                            : background.pattern === 'confetti'
                            ? '72px 72px'
                            : '48px 48px',
                        backgroundPosition: background.pattern === 'confetti' ? '0 0, 36px 36px' : undefined,
                      }}
                    />
                  )}

                  {/* Outer Border */}
                  {background.borderStyle !== 'none' && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[28px]"
                      style={{
                        borderColor: background.borderColor,
                        borderWidth: `${background.borderWidth}px`,
                        borderStyle:
                          background.borderStyle === 'dashed'
                            ? 'dashed'
                            : background.borderStyle === 'double' || background.borderStyle === 'ornate'
                            ? 'double'
                            : 'solid',
                      }}
                    />
                  )}

                  {/* Rule-of-Thirds & Safe-Zone Grid Overlay (Non-exported editor helper) */}
                  {showGrid && !previewMode && (
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
                      <div className="absolute inset-[48px] border-2 border-dashed border-cyan-400/70" />
                      <div className="absolute inset-y-0 left-1/3 w-px bg-cyan-400/45" />
                      <div className="absolute inset-y-0 left-2/3 w-px bg-cyan-400/45" />
                      <div className="absolute inset-x-0 top-1/3 h-px bg-cyan-400/45" />
                      <div className="absolute inset-x-0 top-2/3 h-px bg-cyan-400/45" />
                    </div>
                  )}

                  {/* Snap Center Guides */}
                  {snapGuideX && (
                    <div className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] bg-indigo-500/70 z-30" />
                  )}
                  {snapGuideY && (
                    <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] bg-indigo-500/70 z-30" />
                  )}

                  {/* Render Interactive Layers */}
                  {layers.map((layer) => {
                    if (!layer.visible) return null;
                    const isSelected = !previewMode && selectedLayerId === layer.id;

                    return (
                      <div
                        key={layer.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!previewMode) setSelectedLayerId(layer.id);
                        }}
                        onPointerDown={(e) => startInteraction(e, 'move', layer)}
                        style={{
                          position: 'absolute',
                          left: layer.x,
                          top: layer.y,
                          width: layer.width,
                          height: layer.height,
                          opacity: layer.opacity,
                          transform: `rotate(${layer.rotation}deg) scaleX(${layer.flipX ? -1 : 1}) scaleY(${layer.flipY ? -1 : 1})`,
                          cursor: previewMode ? 'default' : layer.locked ? 'not-allowed' : 'move',
                          filter: layer.shadow?.enabled
                            ? `drop-shadow(${layer.shadow.offsetX}px ${layer.shadow.offsetY}px ${layer.shadow.blur}px ${layer.shadow.color})`
                            : undefined,
                          touchAction: 'none',
                        }}
                        className={cn(
                          'select-none',
                          isSelected && 'outline outline-4 outline-indigo-500 outline-offset-4'
                        )}
                      >
                        {layer.type === 'shape' && (
                          <div
                            className="h-full w-full"
                            style={{
                              backgroundColor:
                                layer.fill === 'transparent' ? 'transparent' : layer.fill,
                              border:
                                layer.strokeWidth > 0
                                  ? `${layer.strokeWidth}px solid ${layer.stroke}`
                                  : undefined,
                              borderRadius:
                                layer.shape === 'circle'
                                  ? '9999px'
                                  : layer.shape === 'arch'
                                  ? '9999px 9999px 0 0'
                                  : `${layer.borderRadius}px`,
                              clipPath:
                                layer.shape === 'star'
                                  ? 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'
                                  : undefined,
                            }}
                          />
                        )}

                        {layer.type === 'image' && (
                          <div
                            className="h-full w-full overflow-hidden"
                            style={{
                              borderRadius: `${layer.borderRadius}px`,
                              border:
                                layer.borderWidth > 0
                                  ? `${layer.borderWidth}px solid ${layer.borderColor}`
                                  : undefined,
                            }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={layer.src}
                              alt={layer.name}
                              draggable={false}
                              className="h-full w-full"
                              style={{
                                objectFit: layer.objectFit,
                                transform: `scale(${layer.cropZoom}) translate(${layer.cropX}px, ${layer.cropY}px)`,
                                filter:
                                  layer.filter === 'warm'
                                    ? 'sepia(0.28) saturate(1.25)'
                                    : layer.filter === 'cool'
                                    ? 'hue-rotate(12deg) contrast(1.05)'
                                    : layer.filter === 'bw'
                                    ? 'grayscale(1) contrast(1.1)'
                                    : layer.filter === 'vintage'
                                    ? 'sepia(0.45) contrast(0.92)'
                                    : layer.filter === 'vivid'
                                    ? 'saturate(1.4) contrast(1.1)'
                                    : undefined,
                              }}
                            />
                          </div>
                        )}

                        {layer.type === 'sticker' && (
                          <div
                            className="flex h-full w-full items-center justify-center leading-none"
                            style={{ fontSize: `${Math.round(Math.min(layer.width, layer.height) * 0.78)}px` }}
                          >
                            {layer.emoji}
                          </div>
                        )}

                        {layer.type === 'text' && (
                          <div
                            className="flex h-full w-full items-center whitespace-pre-wrap break-words"
                            style={{
                              fontFamily: layer.fontFamily,
                              fontSize: `${layer.fontSize}px`,
                              fontWeight: layer.fontWeight,
                              fontStyle: layer.fontStyle,
                              textAlign: layer.textAlign,
                              color: layer.color,
                              lineHeight: layer.lineHeight,
                              letterSpacing: `${layer.letterSpacing}px`,
                              backgroundColor: layer.backgroundColor,
                              padding: `${layer.padding}px`,
                              borderRadius: `${layer.borderRadius}px`,
                              justifyContent:
                                layer.textAlign === 'left'
                                  ? 'flex-start'
                                  : layer.textAlign === 'right'
                                  ? 'flex-end'
                                  : 'center',
                            }}
                          >
                            <span className="w-full">{layer.text}</span>
                          </div>
                        )}

                        {/* Resize & Rotate Handles */}
                        {isSelected && !layer.locked && (
                          <>
                            <div
                              onPointerDown={(e) => startInteraction(e, 'rotate', layer)}
                              title="Rotate"
                              className="absolute -top-12 left-1/2 flex h-8 w-8 -translate-x-1/2 cursor-grab items-center justify-center rounded-full bg-indigo-600 text-white shadow-md"
                            >
                              <RotateCw className="h-4 w-4" />
                            </div>
                            <div
                              onPointerDown={(e) => startInteraction(e, 'resize', layer)}
                              title="Resize"
                              className="absolute -bottom-3 -right-3 h-7 w-7 cursor-nwse-resize rounded-full border-4 border-white bg-indigo-600 shadow-md"
                            />
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Instant Export & Share Deck Below Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl space-y-2"
          >
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={!!exportingFormat}
                onClick={() => handleExport('gif')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4" />
                {exportingFormat === 'GIF' ? 'Rendering GIF…' : 'Download Live GIF'}
              </button>
              <button
                type="button"
                disabled={!!exportingFormat}
                onClick={() => handleExport('video')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:border-indigo-400 disabled:opacity-60 dark:border-slate-700 dark:bg-[#131622] dark:text-white"
              >
                <Download className="h-4 w-4" />
                {exportingFormat === 'VIDEO' ? 'Recording…' : 'Download Video'}
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                disabled={!!exportingFormat}
                onClick={() => handleExport('png')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
              >
                <Download className="h-3.5 w-3.5" /> PNG
              </button>
              <button
                type="button"
                disabled={!!exportingFormat}
                onClick={() => handleExport('jpg')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
              >
                <Download className="h-3.5 w-3.5" /> JPG
              </button>
              <button
                type="button"
                disabled={!!exportingFormat}
                onClick={() => handleExport('pdf')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
              >
                <Download className="h-3.5 w-3.5" /> PDF
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFavoriteIds(toggleFavoriteTemplateId(activeTemplateId))}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-800 hover:border-rose-400 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
              >
                <Heart className={cn('h-3.5 w-3.5', favoriteIds.includes(activeTemplateId) && 'fill-rose-500 text-rose-500')} />
                {favoriteIds.includes(activeTemplateId) ? 'Saved in Favorites' : 'Save Favorite'}
              </button>
              <button
                type="button"
                onClick={handleWebShare}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 py-2 text-xs font-semibold text-white hover:bg-violet-700"
              >
                <Share2 className="h-3.5 w-3.5" />
                Share &amp; QR Code
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
