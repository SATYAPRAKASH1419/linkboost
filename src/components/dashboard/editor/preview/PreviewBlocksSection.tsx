'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';
import type { ButtonStyle, PreviewBlock } from '../EditorPhonePreview';
import type { ShadowStyle } from '../types';
import { getButtonShadowCss, sanitizeExternalUrl } from './previewPalettes';
import { renderSpecialBlock } from './blocks/PreviewSpecialBlocks';
import { renderLayoutBlock } from './blocks/PreviewLayoutBlocks';

export { PreviewSocialsRow } from './blocks/PreviewSocialsRow';

interface PreviewBlocksSectionProps {
  blocks: PreviewBlock[];
  hasSocials: boolean;
  highlightedBlockId?: string | null;
  buttonStyle: ButtonStyle;
  btnShadow?: ShadowStyle;
  btnShadowColor?: string;
  cornerRadiusPx?: string;
  radiusClass: string;
  textColor: string;
  btnBg: string;
  btnText: string;
  isLightBg: boolean;
  publicPage: boolean;
}

export function PreviewBlocksSection({
  blocks,
  hasSocials,
  highlightedBlockId,
  buttonStyle,
  btnShadow = 'none',
  btnShadowColor,
  cornerRadiusPx,
  radiusClass,
  textColor,
  btnBg,
  btnText,
  isLightBg,
  publicPage,
}: PreviewBlocksSectionProps) {
  const shadowCss = getButtonShadowCss(btnShadow, btnShadowColor || textColor);
  const [submittedIds, setSubmittedIds] = useState<Record<string, boolean>>({});

  return (
    <div className={`w-full space-y-[8px] flex-1 ${!hasSocials ? 'mt-3.5' : ''}`}>
      {blocks.length === 0 ? (
        <div className="rounded-xl border border-current/20 px-4 py-6 text-center text-xs opacity-60">
          Enable or add a block to preview it here.
        </div>
      ) : (
        blocks.map((block) => {
          const isHighlighted = highlightedBlockId === block.id;
          const highlightClass = isHighlighted
            ? 'ring-2 ring-brand ring-offset-1 ring-offset-transparent scale-[1.015]'
            : '';

          if (block.type === 'header') {
            const alignClass = block.meta?.align === 'left' ? 'text-left' : 'text-center';
            return (
              <p
                key={block.id}
                className={`pt-2 pb-0.5 ${alignClass} text-[10.5px] font-bold uppercase tracking-[0.12em] opacity-75 transition-transform rounded-md ${highlightClass}`}
              >
                {block.title}
              </p>
            );
          }

          let blockStyle: CSSProperties;
          if (buttonStyle === 'outline') {
            blockStyle = { backgroundColor: 'transparent', color: textColor, borderColor: textColor };
          } else if (buttonStyle === 'soft') {
            blockStyle = {
              backgroundColor: isLightBg ? 'rgba(24, 24, 27, 0.08)' : 'rgba(255, 255, 255, 0.12)',
              color: textColor,
              borderColor: 'transparent',
            };
          } else {
            blockStyle = {
              backgroundColor: btnBg,
              color: btnText,
              borderColor: isLightBg ? 'rgba(24,24,27,0.06)' : 'transparent',
            };
          }

          const layout = block.layout ?? 'classic';
          if (shadowCss) blockStyle.boxShadow = shadowCss;
          if (cornerRadiusPx && layout === 'classic') blockStyle.borderRadius = cornerRadiusPx;

          const blockHref = publicPage ? sanitizeExternalUrl(block.url) : null;
          const wrapBlock = (node: ReactNode) =>
            blockHref ? (
              <a
                key={block.id}
                href={blockHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current rounded-[14px]"
              >
                {node}
              </a>
            ) : (
              node
            );

          const special = renderSpecialBlock({
            block,
            blockStyle,
            highlightClass,
            blockHref,
            publicPage,
            isSubmitted: Boolean(submittedIds[block.id]),
            onMarkSubmitted: (id) => setSubmittedIds((prev) => ({ ...prev, [id]: true })),
            wrapBlock,
          });
          if (special) return special;

          return renderLayoutBlock({
            block,
            layout,
            blockStyle,
            highlightClass,
            radiusClass,
            blockHref,
            wrapBlock,
          });
        })
      )}
    </div>
  );
}
