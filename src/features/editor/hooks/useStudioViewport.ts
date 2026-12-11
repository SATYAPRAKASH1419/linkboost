"use client";

import { useRef, useState } from "react";
import {
  STUDIO_INSPECTOR_BOUNDS,
  STUDIO_LIMITS,
  getStudioInspectorBounds,
  type StudioDeviceMode,
} from "@/features/editor/data/studioConfig";

/**
 * Manages studio canvas pan/zoom, device mode, and resizable inspector width.
 */
export function useStudioViewport() {
  const [device, setDevice] = useState<StudioDeviceMode>("mobile");
  const [zoom, setZoom] = useState<number>(STUDIO_LIMITS.defaultZoom);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDraggingDevice, setIsDraggingDevice] = useState(false);
  const dragOriginRef = useRef<{
    pointerX: number;
    pointerY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const [inspectorWidth, setInspectorWidth] = useState<number>(
    STUDIO_LIMITS.defaultInspectorWidth,
  );
  const [isResizingInspector, setIsResizingInspector] = useState(false);
  const resizeOriginRef = useRef<{
    pointerX: number;
    startWidth: number;
  } | null>(null);

  const deviceMaxInspector = STUDIO_INSPECTOR_BOUNDS[device].maxInspector;
  const effectiveInspectorWidth = Math.max(
    STUDIO_LIMITS.minInspectorWidth,
    Math.min(inspectorWidth, deviceMaxInspector),
  );

  function handleDividerPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    resizeOriginRef.current = {
      pointerX: e.clientX,
      startWidth: effectiveInspectorWidth,
    };
    setIsResizingInspector(true);
  }

  function handleDividerPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const origin = resizeOriginRef.current;
    if (!origin) return;
    const containerWidth =
      workspaceRef.current?.clientWidth ?? window.innerWidth;
    const { min, max } = getStudioInspectorBounds(device, containerWidth);
    const delta = origin.pointerX - e.clientX;
    const next = Math.max(min, Math.min(max, origin.startWidth + delta));
    setInspectorWidth(next);
  }

  function handleDividerPointerEnd(e: React.PointerEvent<HTMLDivElement>) {
    if (!resizeOriginRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    resizeOriginRef.current = null;
    setIsResizingInspector(false);
  }

  function handleDividerKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const containerWidth =
      workspaceRef.current?.clientWidth ?? window.innerWidth;
    const { min, max } = getStudioInspectorBounds(device, containerWidth);
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setInspectorWidth(
        Math.min(max, effectiveInspectorWidth + STUDIO_LIMITS.inspectorKeyStep),
      );
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setInspectorWidth(
        Math.max(min, effectiveInspectorWidth - STUDIO_LIMITS.inspectorKeyStep),
      );
    } else if (e.key === "Home") {
      e.preventDefault();
      setInspectorWidth(STUDIO_LIMITS.defaultInspectorWidth);
    }
  }

  const canResetViewport =
    pan.x !== 0 ||
    pan.y !== 0 ||
    Math.abs(zoom - STUDIO_LIMITS.defaultZoom) > 0.001;

  function handleResetViewport() {
    setPan({ x: 0, y: 0 });
    setZoom(STUDIO_LIMITS.defaultZoom);
  }

  function handleDevicePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    if (
      (e.target as HTMLElement).closest(
        "button, a, input, textarea, select, label, [data-studio-selectable]",
      )
    ) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    dragOriginRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
    setIsDraggingDevice(true);
  }

  function handleDevicePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const origin = dragOriginRef.current;
    if (!origin) return;
    setPan({
      x: origin.originX + (e.clientX - origin.pointerX),
      y: origin.originY + (e.clientY - origin.pointerY),
    });
  }

  function handleDevicePointerEnd(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragOriginRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragOriginRef.current = null;
    setIsDraggingDevice(false);
  }

  return {
    workspaceRef,
    device,
    setDevice,
    zoom,
    setZoom,
    pan,
    isDraggingDevice,
    isResizingInspector,
    deviceMaxInspector,
    effectiveInspectorWidth,
    setInspectorWidth,
    canResetViewport,
    handleResetViewport,
    handleDividerPointerDown,
    handleDividerPointerMove,
    handleDividerPointerEnd,
    handleDividerKeyDown,
    handleDevicePointerDown,
    handleDevicePointerMove,
    handleDevicePointerEnd,
  };
}
