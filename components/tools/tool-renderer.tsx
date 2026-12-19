'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import type { ToolDefinition } from '@/data/tools';
import { PhotoCollageTool } from '@/components/tools/photo-collage-tool';
import { ImageResizerTool } from '@/components/tools/image-resizer-tool';
import {
  DiscordTimestampTool,
  EmojiExplorerTool,
  FancyTextTool,
  InstagramBioTool,
  InvisibleTextTool,
  LinkedinFormatterTool,
  SymbolCopyTool,
  XFormatterTool,
} from '@/components/tools/text-social-tools';
import { BoldTextGeneratorTool } from '@/components/tools/bold-text-tool';
import {
  DigitalColoringBookTool,
  GamingNicknameTool,
  HeightComparisonTool,
  RandomBirthdayTool,
  RandomObjectTool,
  WordPuzzleGamesTool,
} from '@/components/tools/generators-fun-tools';
import {
  DuplicateLineRemoverTool,
  EmailSignatureTool,
  QrCodeTool,
  TeacherWorksheetTool,
  TextDiffTool,
  TypingSpeedTestTool,
} from '@/components/tools/productivity-dev-tools';

const DynamicCardStudio = dynamic(
  () => import('@/components/studio/card-studio').then((m) => m.CardStudio),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[620px] items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm text-slate-500 dark:border-slate-800 dark:bg-[#131622]">
        Loading interactive design studio…
      </div>
    ),
  }
);

export function ToolRenderer({
  tool,
  initialTemplateId,
}: {
  tool: ToolDefinition;
  initialTemplateId?: string;
}) {
  if (tool.mode === 'studio') {
    return (
      <DynamicCardStudio
        initialToolSlug={tool.slug}
        initialTemplateCategory={tool.defaultTemplateCategory}
        initialTemplateId={initialTemplateId}
        initialWidth={tool.presetWidth}
        initialHeight={tool.presetHeight}
      />
    );
  }

  if (tool.mode === 'collage') return <PhotoCollageTool />;
  if (tool.mode === 'image-editor') return <ImageResizerTool />;

  switch (tool.slug) {
    case 'emoji-explorer':
      return <EmojiExplorerTool />;
    case 'bold-text-generator':
      return <BoldTextGeneratorTool />;
    case 'fancy-text-generator':
      return <FancyTextTool />;
    case 'instagram-bio-maker':
      return <InstagramBioTool />;
    case 'discord-timestamp-builder':
      return <DiscordTimestampTool />;
    case 'linkedin-post-formatter':
      return <LinkedinFormatterTool />;
    case 'x-post-formatter':
      return <XFormatterTool />;
    case 'invisible-text-generator':
      return <InvisibleTextTool />;
    case 'symbol-copy-and-paste':
      return <SymbolCopyTool />;
    case 'random-birthday-generator':
      return <RandomBirthdayTool />;
    case 'height-comparison-chart':
      return <HeightComparisonTool />;
    case 'gaming-nickname-generator':
      return <GamingNicknameTool />;
    case 'random-object-generator':
      return <RandomObjectTool />;
    case 'word-puzzle-games':
      return <WordPuzzleGamesTool />;
    case 'digital-coloring-book':
      return <DigitalColoringBookTool />;
    case 'teacher-worksheet-studio':
      return <TeacherWorksheetTool />;
    case 'email-signature-generator':
      return <EmailSignatureTool />;
    case 'qr-code-generator':
      return <QrCodeTool />;
    case 'text-difference-checker':
      return <TextDiffTool />;
    case 'duplicate-line-remover':
      return <DuplicateLineRemoverTool />;
    case 'typing-speed-test':
      return <TypingSpeedTestTool />;
    default:
      return <DynamicCardStudio />;
  }
}
