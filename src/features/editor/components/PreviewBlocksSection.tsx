"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowUp, LayoutGrid } from "lucide-react";
import type {
  ButtonStyle,
  PreviewBlock,
} from "@/features/editor/components/EditorPhonePreview";
import type { ShadowStyle } from "@/features/editor/types";
import { getButtonShadowCss } from "@/features/editor/data/previewPalettes";
import { sanitizeExternalUrl } from "@/lib/format";
import { renderSpecialBlock } from "@/features/editor/components/PreviewSpecialBlocks";
import { renderLayoutBlock } from "@/features/editor/components/PreviewLayoutBlocks";

export { PreviewSocialsRow } from "@/features/editor/components/PreviewSocialsRow";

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
  studioInteractive?: boolean;
  selectedBlockId?: string | null;
  onStudioSelectBlock?: (id: string) => void;
  onStudioMoveBlock?: (id: string, dir: -1 | 1) => void;
  onStudioCycleBlockLayout?: (id: string) => void;
}

export function PreviewBlocksSection({
  blocks,
  hasSocials,
  highlightedBlockId,
  buttonStyle,
  btnShadow = "none",
  btnShadowColor,
  cornerRadiusPx,
  radiusClass,
  textColor,
  btnBg,
  btnText,
  isLightBg,
  publicPage,
  studioInteractive = false,
  selectedBlockId,
  onStudioSelectBlock,
  onStudioMoveBlock,
  onStudioCycleBlockLayout,
}: PreviewBlocksSectionProps) {
  const shadowCss = getButtonShadowCss(btnShadow, btnShadowColor || textColor);
  const [submittedIds, setSubmittedIds] = useState<Record<string, boolean>>({});

  return (
    <div
      className={`w-full space-y-[8px] flex-1 ${!hasSocials ? "mt-3.5" : ""}`}
    >
      {blocks.length === 0 ? (
        <div className="rounded-xl border border-current/20 px-4 py-6 text-center text-xs opacity-60">
          Enable or add a block to preview it here.
        </div>
      ) : (
        blocks.map((block, index) => {
          const isSelected =
            !publicPage && studioInteractive && selectedBlockId === block.id;
          const isHighlighted = highlightedBlockId === block.id;
          const highlightClass =
            isHighlighted && !isSelected
              ? "ring-2 ring-brand ring-offset-1 ring-offset-transparent scale-[1.015]"
              : "";

          const wrapInteractive = (node: ReactNode) => {
            if (publicPage || !studioInteractive) return node;
            const layoutLabel = block.layout ?? "classic";
            return (
              <div
                key={block.id}
                data-studio-selectable="true"
                onClick={(e) => {
                  e.stopPropagation();
                  onStudioSelectBlock?.(block.id);
                }}
                className={`relative cursor-pointer rounded-2xl transition-all ${
                  isSelected
                    ? "ring-2 ring-rose-500 ring-offset-2 ring-offset-transparent"
                    : "hover:ring-1 hover:ring-rose-500/50"
                }`}
              >
                {isSelected && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute -top-8 right-1 z-30 flex items-center gap-0.5 px-1.5 py-1 rounded-lg bg-[#161514] text-white shadow-lg"
                  >
                    <button
                      type="button"
                      onClick={() => onStudioMoveBlock?.(block.id, -1)}
                      disabled={index <= 0}
                      title="Move up"
                      aria-label="Move block up"
                      className="p-1 rounded hover:bg-white/15 disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onStudioMoveBlock?.(block.id, 1)}
                      disabled={index >= blocks.length - 1}
                      title="Move down"
                      aria-label="Move block down"
                      className="p-1 rounded hover:bg-white/15 disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    {block.type !== "header" && (
                      <button
                        type="button"
                        onClick={() => onStudioCycleBlockLayout?.(block.id)}
                        title="Switch block layout"
                        aria-label="Switch block layout"
                        className="p-1 rounded hover:bg-white/15 transition-colors cursor-pointer flex items-center gap-1 text-[10px] px-1.5"
                      >
                        <LayoutGrid className="w-3 h-3" />
                        <span className="capitalize">{layoutLabel}</span>
                      </button>
                    )}
                  </div>
                )}
                {node}
              </div>
            );
          };

          if (block.type === "header") {
            const alignClass =
              block.meta?.align === "left" ? "text-left" : "text-center";
            return wrapInteractive(
              <p
                key={block.id}
                className={`pt-2 pb-0.5 ${alignClass} text-[10.5px] font-bold uppercase tracking-[0.12em] opacity-75 transition-transform rounded-md ${highlightClass}`}
              >
                {block.title}
              </p>,
            );
          }

          let blockStyle: CSSProperties;
          const effectiveShadowColor = btnShadowColor || btnText;
          if (buttonStyle === "outline") {
            blockStyle = {
              backgroundColor: "transparent",
              color: btnText,
              borderColor: btnText,
            };
          } else if (buttonStyle === "soft") {
            const glassBg =
              btnBg.startsWith("#") && btnBg.length === 7
                ? `${btnBg}B8`
                : btnBg;
            blockStyle = {
              backgroundColor: glassBg,
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              color: btnText,
              borderColor:
                btnText.startsWith("#") && btnText.length === 7
                  ? `${btnText}22`
                  : "rgba(255,255,255,0.18)",
            };
          } else {
            blockStyle = {
              backgroundColor: btnBg,
              color: btnText,
              borderColor:
                btnShadow === "hard"
                  ? effectiveShadowColor
                  : btnText.startsWith("#") && btnText.length === 7
                    ? `${btnText}14`
                    : isLightBg
                      ? "rgba(24,24,27,0.08)"
                      : "rgba(255,255,255,0.12)",
            };
          }

          const layout = block.layout ?? "classic";
          if (shadowCss) blockStyle.boxShadow = shadowCss;
          if (cornerRadiusPx && layout === "classic")
            blockStyle.borderRadius = cornerRadiusPx;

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
            onMarkSubmitted: (id) =>
              setSubmittedIds((prev) => ({ ...prev, [id]: true })),
            wrapBlock,
          });
          if (special) return wrapInteractive(special);

          return wrapInteractive(
            renderLayoutBlock({
              block,
              layout,
              blockStyle,
              highlightClass,
              radiusClass,
              blockHref,
              wrapBlock,
            }),
          );
        })
      )}
    </div>
  );
}
