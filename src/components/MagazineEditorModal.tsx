"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Undo2,
  Redo2,
  Save,
  Eye,
  Rocket,
  Type,
  ImagePlus,
  MousePointerClick,
  Square,
  Circle,
  Palette,
  LayoutTemplate,
  Settings2,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  RotateCw,
  FolderOpen,
  X,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Check,
  Sparkles,
} from "lucide-react";
import { CATEGORIES } from "@/lib/seed-data";
import {
  Category,
  MagazineCanvasElement,
  MagazineDesign,
  ProductType,
} from "@/lib/types";
import { useAtlas } from "@/components/AtlasProvider";
import { createClient } from "@/lib/supabase/client";

export const CANVAS_W = 960;
export const CANVAS_H = 540;

const PRESET_BACKGROUNDS: {
  id: string;
  label: string;
  type: "gradient" | "solid";
  value: string;
}[] = [
  {
    id: "navy",
    label: "PLAZZA Navy",
    type: "gradient",
    value: "linear-gradient(135deg, #0B1220 0%, #13294B 52%, #1D4ED8 100%)",
  },
  {
    id: "violet",
    label: "Violet Dusk",
    type: "gradient",
    value: "linear-gradient(135deg, #140A2B 0%, #2E1065 55%, #6D28D9 100%)",
  },
  {
    id: "emerald",
    label: "Emerald",
    type: "gradient",
    value: "linear-gradient(135deg, #041F1A 0%, #064E3B 55%, #059669 100%)",
  },
  {
    id: "obsidian",
    label: "Obsidian",
    type: "gradient",
    value: "linear-gradient(135deg, #090D16 0%, #1E293B 60%, #334155 100%)",
  },
  {
    id: "sky",
    label: "Sky Frost",
    type: "gradient",
    value: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 55%, #BFDBFE 100%)",
  },
  {
    id: "clean",
    label: "Pure White",
    type: "solid",
    value: "#FFFFFF",
  },
];

export interface MagazineStarterSeed {
  title?: string;
  subtitle?: string;
  category?: Category;
  productType?: ProductType;
  websiteUrl?: string;
  ctaText?: string;
  accentColor?: string;
  imageUrl?: string | null;
}

function createStarterDesign(
  initial?: MagazineDesign | null,
  authorName?: string,
  seed?: MagazineStarterSeed
): MagazineDesign {
  if (initial) return JSON.parse(JSON.stringify(initial)) as MagazineDesign;
  const now = new Date().toISOString();
  const id =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `mag-${Date.now()}`;
  const titleText = seed?.title?.trim() || "Your App Name";
  const subText =
    seed?.subtitle?.trim() ||
    "Tell the world what makes your product remarkable. Drag, resize, rotate, or add images & buttons.";
  const ctaLabel = seed?.ctaText?.trim() || `Explore ${titleText}`;
  return {
    id,
    authorName: authorName || "PLAZZA Builder",
    title: seed?.title?.trim() || "Untitled Magazine",
    subtitle: seed?.subtitle?.trim() || "Designed in PLAZZA Magazine Studio",
    category: seed?.category || "AI",
    productType: seed?.productType || "app",
    websiteUrl: seed?.websiteUrl?.trim() || "https://plazza.app",
    background: {
      type: "gradient",
      value: PRESET_BACKGROUNDS[0].value,
    },
    elements: [
      {
        id: "el-badge",
        kind: "shape",
        shapeType: "pill",
        x: 56,
        y: 64,
        width: 150,
        height: 36,
        rotation: 0,
        zIndex: 1,
        fillColor: "rgba(255,255,255,0.14)",
        borderColor: "rgba(255,255,255,0.28)",
        borderWidth: 1,
      },
      {
        id: "el-title",
        kind: "text",
        text: titleText,
        x: 56,
        y: 120,
        width: 440,
        height: 76,
        rotation: 0,
        zIndex: 2,
        fontSize: 52,
        fontWeight: "extrabold",
        color: "#FFFFFF",
        align: "left",
      },
      {
        id: "el-sub",
        kind: "text",
        text: subText,
        x: 56,
        y: 210,
        width: 420,
        height: 84,
        rotation: 0,
        zIndex: 3,
        fontSize: 18,
        fontWeight: "semibold",
        color: "#CBD5E1",
        align: "left",
      },
      {
        id: "el-cta",
        kind: "button",
        text: ctaLabel,
        href: seed?.websiteUrl?.trim() || "https://plazza.app",
        x: 56,
        y: 325,
        width: 210,
        height: 52,
        rotation: 0,
        zIndex: 4,
        bgColor: "#FFFFFF",
        textColor: "#0F172A",
        borderRadius: 999,
        fontSize: 15,
        fontWeight: "bold",
      },
      {
        id: "el-card",
        kind: "shape",
        shapeType: "rounded",
        x: 520,
        y: 72,
        width: 380,
        height: 396,
        rotation: 0,
        zIndex: 1,
        fillColor: "rgba(255,255,255,0.1)",
        borderColor: "rgba(255,255,255,0.22)",
        borderWidth: 1,
      },
    ],
    status: "draft",
    createdAt: now,
    updatedAt: now,
  };
}

export function MagazineCanvasRenderer({
  design,
  interactive = false,
}: {
  design: MagazineDesign;
  interactive?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / CANVAS_W);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const bgStyle: React.CSSProperties =
    design.background.type === "image"
      ? {
          backgroundImage: `url(${design.background.value})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }
      : { background: design.background.value };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/9] overflow-hidden select-none"
      style={bgStyle}
    >
      <div
        style={{
          width: CANVAS_W,
          height: CANVAS_H,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        className="relative"
      >
        {[...design.elements]
          .sort((a, b) => a.zIndex - b.zIndex)
          .map((el) => {
            const commonStyle: React.CSSProperties = {
              position: "absolute",
              left: el.x,
              top: el.y,
              width: el.width,
              height: el.height,
              transform: `rotate(${el.rotation || 0}deg)`,
              zIndex: el.zIndex,
              opacity: el.opacity ?? 1,
            };

            if (el.kind === "text") {
              return (
                <div
                  key={el.id}
                  style={{
                    ...commonStyle,
                    fontSize: el.fontSize ?? 28,
                    fontWeight:
                      el.fontWeight === "extrabold"
                        ? 800
                        : el.fontWeight === "bold"
                        ? 700
                        : el.fontWeight === "semibold"
                        ? 600
                        : 400,
                    color: el.color ?? "#FFFFFF",
                    textAlign: el.align ?? "left",
                    lineHeight: 1.2,
                  }}
                  className="flex items-center whitespace-pre-wrap break-words px-1"
                >
                  <span className="w-full">{el.text}</span>
                </div>
              );
            }

            if (el.kind === "image") {
              return (
                <div
                  key={el.id}
                  style={{
                    ...commonStyle,
                    borderRadius: el.borderRadius ?? 16,
                  }}
                  className="overflow-hidden bg-black/20"
                >
                  {el.src && (
                    <img
                      src={el.src}
                      alt=""
                      draggable={false}
                      style={{ objectFit: el.objectFit ?? "cover" }}
                      className="w-full h-full"
                    />
                  )}
                </div>
              );
            }

            if (el.kind === "button") {
              const btnStyle: React.CSSProperties = {
                ...commonStyle,
                backgroundColor: el.bgColor ?? "#1D4ED8",
                color: el.textColor ?? "#FFFFFF",
                borderRadius: el.borderRadius ?? 999,
                fontSize: el.fontSize ?? 15,
                fontWeight: 700,
              };
              if (interactive && el.href) {
                return (
                  <a
                    key={el.id}
                    href={el.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={btnStyle}
                    className="flex items-center justify-center px-4 shadow-lg hover:opacity-90 transition-opacity"
                  >
                    <span className="truncate">{el.text || "Open"}</span>
                  </a>
                );
              }
              return (
                <div
                  key={el.id}
                  style={btnStyle}
                  className="flex items-center justify-center px-4 shadow-lg"
                >
                  <span className="truncate">{el.text || "Open"}</span>
                </div>
              );
            }

            const shapeRadius =
              el.shapeType === "circle" || el.shapeType === "pill"
                ? 9999
                : el.shapeType === "rounded"
                ? 20
                : 0;
            return (
              <div
                key={el.id}
                style={{
                  ...commonStyle,
                  backgroundColor: el.fillColor ?? "rgba(255,255,255,0.16)",
                  borderColor: el.borderColor ?? "rgba(255,255,255,0.3)",
                  borderWidth: el.borderWidth ?? 1,
                  borderStyle: "solid",
                  borderRadius: shapeRadius,
                }}
              />
            );
          })}
      </div>
    </div>
  );
}

type LeftTab = "add" | "background" | "templates" | "details";

export function MagazineEditorModal({
  isOpen,
  initialDesign,
  seedValues,
  onClose,
  onDone,
}: {
  isOpen: boolean;
  initialDesign?: MagazineDesign | null;
  seedValues?: MagazineStarterSeed;
  onClose: () => void;
  onDone?: (savedDesign: MagazineDesign) => void;
}) {
  const {
    currentUser,
    magazineDesigns,
    saveMagazineDesign,
    publishMagazineDesign,
    showToast,
  } = useAtlas();

  const [design, setDesign] = useState<MagazineDesign>(() =>
    createStarterDesign(initialDesign, currentUser?.displayName, seedValues)
  );
  const [history, setHistory] = useState<MagazineDesign[]>([]);
  const [future, setFuture] = useState<MagazineDesign[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [leftTab, setLeftTab] = useState<LeftTab>("add");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [draftsOpen, setDraftsOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [canvasScale, setCanvasScale] = useState(1);

  const [previewScale, setPreviewScale] = useState(0.85);

  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const previewStageRef = useRef<HTMLDivElement | null>(null);
  const designRef = useRef(design);
  designRef.current = design;

  useEffect(() => {
    if (isOpen) {
      const next = createStarterDesign(
        initialDesign,
        currentUser?.displayName,
        seedValues
      );
      setDesign(next);
      setHistory([]);
      setFuture([]);
      setSelectedId(null);
      setEditingTextId(null);
      setPreviewOpen(false);
      setDraftsOpen(false);
    }
  }, [isOpen, initialDesign, currentUser?.displayName]);

  useEffect(() => {
    if (!isOpen) return;
    const updateScale = () => {
      const el = stageWrapperRef.current;
      if (!el) return;
      const availW = Math.max(280, el.clientWidth - 48);
      const availH = Math.max(180, el.clientHeight - 48);
      const next = Math.min(availW / CANVAS_W, availH / CANVAS_H, 1);
      setCanvasScale(next);
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, [isOpen, leftTab]);

  useEffect(() => {
    if (!previewOpen) return;
    const el = previewStageRef.current;
    if (!el) return;
    const updatePreviewScale = () => {
      const w = el.clientWidth;
      if (w > 0) setPreviewScale(w / CANVAS_W);
    };
    updatePreviewScale();
    const ro = new ResizeObserver(updatePreviewScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [previewOpen]);

  const commitChange = useCallback(
    (updater: (prev: MagazineDesign) => MagazineDesign, recordHistory = true) => {
      setDesign((prev) => {
        const next = updater(prev);
        if (recordHistory) {
          setHistory((h) => [...h.slice(-39), prev]);
          setFuture([]);
        }
        return next;
      });
    },
    []
  );

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setFuture((f) => [designRef.current, ...f]);
    setDesign(previous);
    setHistory((h) => h.slice(0, -1));
    setSelectedId(null);
  }, [history]);

  const handleRedo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[0];
    setHistory((h) => [...h, designRef.current]);
    setDesign(next);
    setFuture((f) => f.slice(1));
    setSelectedId(null);
  }, [future]);

  const selectedElement =
    design.elements.find((el) => el.id === selectedId) || null;

  const updateSelectedElement = (
    patch: Partial<MagazineCanvasElement>,
    recordHistory = true
  ) => {
    if (!selectedId) return;
    commitChange(
      (prev) => ({
        ...prev,
        elements: prev.elements.map((el) =>
          el.id === selectedId ? { ...el, ...patch } : el
        ),
      }),
      recordHistory
    );
  };

  const deleteSelected = useCallback(() => {
    if (!selectedId) return;
    commitChange((prev) => ({
      ...prev,
      elements: prev.elements.filter((el) => el.id !== selectedId),
    }));
    setSelectedId(null);
    setEditingTextId(null);
  }, [selectedId, commitChange]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        if (isInput) return;
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "y") {
        if (isInput) return;
        e.preventDefault();
        handleRedo();
      } else if (
        (e.key === "Delete" || e.key === "Backspace") &&
        selectedId &&
        !editingTextId &&
        !isInput
      ) {
        e.preventDefault();
        deleteSelected();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, selectedId, editingTextId, handleUndo, handleRedo, deleteSelected]);

  if (!isOpen) return null;

  const maxZ = design.elements.reduce((m, e) => Math.max(m, e.zIndex), 0);

  const addElement = (el: Omit<MagazineCanvasElement, "id" | "zIndex">) => {
    const id = `el-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const nextEl: MagazineCanvasElement = {
      ...el,
      id,
      zIndex: maxZ + 1,
    };
    commitChange((prev) => ({
      ...prev,
      elements: [...prev.elements, nextEl],
    }));
    setSelectedId(id);
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    asBackground = false
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const readAsDataUrl = () =>
      new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.readAsDataURL(file);
      });

    let src = await readAsDataUrl();
    const supabase = createClient();
    if (supabase) {
      try {
        const ext = file.name.split(".").pop() || "png";
        const path = `magazines/${Date.now()}-${Math.random().toString(36).slice(2, 6)}.${ext}`;
        const { error } = await supabase.storage
          .from("theatre-media")
          .upload(path, file, { upsert: true });
        if (!error) {
          const { data: pub } = supabase.storage
            .from("theatre-media")
            .getPublicUrl(path);
          if (pub?.publicUrl) src = pub.publicUrl;
        }
      } catch {
        // fallback to data URL
      }
    }

    if (asBackground) {
      commitChange((prev) => ({
        ...prev,
        background: { type: "image", value: src },
      }));
      showToast("Background image applied");
    } else {
      addElement({
        kind: "image",
        src,
        x: 320,
        y: 120,
        width: 320,
        height: 220,
        rotation: 0,
        borderRadius: 16,
        objectFit: "cover",
      });
    }
  };

  const startPointerInteraction = (
    e: React.PointerEvent,
    el: MagazineCanvasElement,
    mode: "drag" | "resize" | "rotate",
    corner?: "nw" | "ne" | "se" | "sw",
    activeScale = canvasScale,
    containerEl: HTMLElement | null = stageWrapperRef.current
  ) => {
    e.stopPropagation();
    e.preventDefault();
    setSelectedId(el.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const orig = { ...el };
    const snapshot = designRef.current;
    let moved = false;

    const canvasRect = containerEl
      ?.querySelector("[data-magazine-canvas='true']")
      ?.getBoundingClientRect();
    const centerX = canvasRect
      ? canvasRect.left + (orig.x + orig.width / 2) * activeScale
      : startX;
    const centerY = canvasRect
      ? canvasRect.top + (orig.y + orig.height / 2) * activeScale
      : startY;

    const onMove = (ev: PointerEvent) => {
      moved = true;
      const dx = (ev.clientX - startX) / activeScale;
      const dy = (ev.clientY - startY) / activeScale;

      if (mode === "drag") {
        setDesign((prev) => ({
          ...prev,
          elements: prev.elements.map((item) =>
            item.id === el.id
              ? {
                  ...item,
                  x: Math.round(orig.x + dx),
                  y: Math.round(orig.y + dy),
                }
              : item
          ),
        }));
      } else if (mode === "resize" && corner) {
        let nextX = orig.x;
        let nextY = orig.y;
        let nextW = orig.width;
        let nextH = orig.height;
        const minSize = 32;

        if (corner.includes("e")) nextW = Math.max(minSize, orig.width + dx);
        if (corner.includes("s")) nextH = Math.max(minSize, orig.height + dy);
        if (corner.includes("w")) {
          const w = Math.max(minSize, orig.width - dx);
          nextX = orig.x + (orig.width - w);
          nextW = w;
        }
        if (corner.includes("n")) {
          const h = Math.max(minSize, orig.height - dy);
          nextY = orig.y + (orig.height - h);
          nextH = h;
        }

        setDesign((prev) => ({
          ...prev,
          elements: prev.elements.map((item) =>
            item.id === el.id
              ? {
                  ...item,
                  x: Math.round(nextX),
                  y: Math.round(nextY),
                  width: Math.round(nextW),
                  height: Math.round(nextH),
                }
              : item
          ),
        }));
      } else if (mode === "rotate") {
        const angle =
          (Math.atan2(ev.clientY - centerY, ev.clientX - centerX) * 180) /
            Math.PI +
          90;
        const snapped = Math.round(angle);
        setDesign((prev) => ({
          ...prev,
          elements: prev.elements.map((item) =>
            item.id === el.id ? { ...item, rotation: snapped } : item
          ),
        }));
      }
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      if (moved) {
        setHistory((h) => [...h.slice(-39), snapshot]);
        setFuture([]);
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const handleSave = async () => {
    setSaving(true);
    const saved = await saveMagazineDesign(design);
    setDesign(saved);
    setSaving(false);
  };

  const handlePublish = async () => {
    setSaving(true);
    if (onDone) {
      const saved = await saveMagazineDesign(design);
      setDesign(saved);
      setSaving(false);
      onDone(saved);
      onClose();
      return;
    }
    const published = await publishMagazineDesign(design);
    setDesign(published);
    setSaving(false);
    onClose();
  };

  const applyTemplate = (tpl: "blank" | "showcase" | "launch") => {
    if (tpl === "blank") {
      commitChange((prev) => ({
        ...prev,
        background: { type: "solid", value: "#FFFFFF" },
        elements: [],
      }));
    } else if (tpl === "showcase") {
      const starter = createStarterDesign(null, currentUser?.displayName);
      commitChange((prev) => ({
        ...prev,
        background: starter.background,
        elements: starter.elements,
      }));
    } else {
      commitChange((prev) => ({
        ...prev,
        background: {
          type: "gradient",
          value: PRESET_BACKGROUNDS[1].value,
        },
        elements: [
          {
            id: `el-${Date.now()}-1`,
            kind: "text",
            text: prev.title || "Introducing Launch",
            x: 120,
            y: 120,
            width: 720,
            height: 88,
            rotation: 0,
            zIndex: 1,
            fontSize: 56,
            fontWeight: "extrabold",
            color: "#FFFFFF",
            align: "center",
          },
          {
            id: `el-${Date.now()}-2`,
            kind: "text",
            text: "A clean centered launch spread built in PLAZZA Magazine Studio.",
            x: 200,
            y: 224,
            width: 560,
            height: 68,
            rotation: 0,
            zIndex: 2,
            fontSize: 20,
            fontWeight: "semibold",
            color: "#DDD6FE",
            align: "center",
          },
          {
            id: `el-${Date.now()}-3`,
            kind: "button",
            text: "Try It Now",
            href: prev.websiteUrl || "https://plazza.app",
            x: 375,
            y: 330,
            width: 210,
            height: 52,
            rotation: 0,
            zIndex: 3,
            bgColor: "#FFFFFF",
            textColor: "#2E1065",
            borderRadius: 999,
            fontSize: 16,
            fontWeight: "bold",
          },
        ],
      }));
    }
    setSelectedId(null);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#EEF2F7] text-[#0F172A] flex flex-col">
      {/* Top Toolbar */}
      <header className="h-14 bg-white border-b border-[#E2E8F0] px-3 sm:px-5 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-xs font-semibold text-[#0F172A] cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Magazines</span>
          </button>

          <input
            type="text"
            value={design.title}
            onChange={(e) =>
              commitChange((prev) => ({ ...prev, title: e.target.value }), false)
            }
            aria-label="Magazine title"
            className="w-36 sm:w-56 px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-transparent hover:border-[#CBD5E1] focus:border-[#1D4ED8] focus:bg-white text-sm font-bold text-[#0F172A] focus:outline-none truncate"
          />

          <span
            className={`hidden md:inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
              design.status === "published"
                ? "bg-[#E6F4EA] text-[#137333]"
                : "bg-[#FEF7E0] text-[#B06000]"
            }`}
          >
            {design.status === "published" ? "Published" : "Draft"}
          </span>
        </div>

        {/* Undo / Redo */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            title="Undo (Ctrl+Z)"
            className="p-2 rounded-lg hover:bg-[#F1F5F9] text-[#334155] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={future.length === 0}
            title="Redo (Ctrl+Y)"
            className="p-2 rounded-lg hover:bg-[#F1F5F9] text-[#334155] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        {/* Right Actions: Drafts, Save, Preview, Publish */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 relative">
          <button
            type="button"
            onClick={() => setDraftsOpen((v) => !v)}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-xs font-semibold text-[#334155] cursor-pointer"
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>Saved ({magazineDesigns.length})</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-xs font-semibold text-[#0F172A] cursor-pointer disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save</span>
          </button>

          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EEF2FF] hover:bg-[#DBEAFE] text-xs font-semibold text-[#1D4ED8] cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Preview</span>
          </button>

          <button
            type="button"
            onClick={handlePublish}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-xs font-semibold text-white shadow-sm cursor-pointer disabled:opacity-50"
          >
            {onDone ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Rocket className="w-3.5 h-3.5" />
            )}
            <span>{onDone ? "Done" : "Publish"}</span>
          </button>

          {draftsOpen && (
            <div className="absolute right-0 top-11 w-72 rounded-2xl bg-white border border-[#E2E8F0] shadow-xl p-3 z-50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F172A]">
                  Saved Designs
                </span>
                <button
                  type="button"
                  onClick={() => setDraftsOpen(false)}
                  className="text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              {magazineDesigns.length === 0 ? (
                <p className="text-xs text-[#64748B] py-3 text-center">
                  No saved designs yet. Click Save to store your current design.
                </p>
              ) : (
                <div className="max-h-60 overflow-y-auto space-y-1.5">
                  {magazineDesigns.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setDesign(JSON.parse(JSON.stringify(d)));
                        setHistory([]);
                        setFuture([]);
                        setSelectedId(null);
                        setDraftsOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl bg-[#F8FAFC] hover:bg-[#EEF2FF] border border-[#E2E8F0] flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#0F172A] truncate">
                          {d.title}
                        </div>
                        <div className="text-[11px] text-[#64748B]">
                          {d.status === "published" ? "Published" : "Draft"} ·{" "}
                          {d.elements.length} elements
                        </div>
                      </div>
                      {d.id === design.id && (
                        <Check className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Main Editor Body */}
      <div className="flex-1 min-h-0 flex flex-col md:flex-row">
        {/* Left Sidebar */}
        <aside className="w-full md:w-72 bg-white border-b md:border-b-0 md:border-r border-[#E2E8F0] flex flex-col shrink-0">
          {/* Tool Tabs */}
          <div className="grid grid-cols-4 border-b border-[#E2E8F0]">
            {(
              [
                { id: "add", label: "Add", icon: Sparkles },
                { id: "background", label: "Backdrop", icon: Palette },
                { id: "templates", label: "Layouts", icon: LayoutTemplate },
                { id: "details", label: "Info", icon: Settings2 },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              const active = leftTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLeftTab(t.id)}
                  className={`py-2.5 flex flex-col items-center gap-1 text-[11px] font-semibold border-b-2 transition-colors cursor-pointer ${
                    active
                      ? "border-[#1D4ED8] text-[#1D4ED8] bg-[#F8FAFF]"
                      : "border-transparent text-[#64748B] hover:text-[#0F172A]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-4 overflow-y-auto flex-1 space-y-4">
            {leftTab === "add" && (
              <>
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#334155]">Text</div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        addElement({
                          kind: "text",
                          text: "Bold Heading",
                          x: 120,
                          y: 120,
                          width: 380,
                          height: 64,
                          rotation: 0,
                          fontSize: 40,
                          fontWeight: "extrabold",
                          color: "#FFFFFF",
                          align: "left",
                        })
                      }
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#EEF2FF] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] cursor-pointer"
                    >
                      <Type className="w-4 h-4 text-[#1D4ED8]" />
                      <span>Heading</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        addElement({
                          kind: "text",
                          text: "Write a short description here.",
                          x: 120,
                          y: 200,
                          width: 340,
                          height: 54,
                          rotation: 0,
                          fontSize: 18,
                          fontWeight: "semibold",
                          color: "#E2E8F0",
                          align: "left",
                        })
                      }
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#EEF2FF] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] cursor-pointer"
                    >
                      <Type className="w-3.5 h-3.5 text-[#1D4ED8]" />
                      <span>Body Text</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#334155]">
                    Upload Image
                  </div>
                  <label className="flex items-center justify-center gap-2 px-3 py-3 rounded-xl border-2 border-dashed border-[#CBD5E1] hover:border-[#1D4ED8] bg-[#F8FAFC] hover:bg-[#F0F6FF] text-xs font-semibold text-[#1D4ED8] cursor-pointer transition-colors">
                    <ImagePlus className="w-4 h-4" />
                    <span>Upload Image to Canvas</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, false)}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#334155]">Button</div>
                  <button
                    type="button"
                    onClick={() =>
                      addElement({
                        kind: "button",
                        text: "Open App",
                        href: design.websiteUrl || "https://plazza.app",
                        x: 120,
                        y: 300,
                        width: 190,
                        height: 48,
                        rotation: 0,
                        bgColor: "#1D4ED8",
                        textColor: "#FFFFFF",
                        borderRadius: 999,
                        fontSize: 15,
                        fontWeight: "bold",
                      })
                    }
                    className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-xs font-semibold text-white cursor-pointer"
                  >
                    <MousePointerClick className="w-4 h-4 text-[#38BDF8]" />
                    <span>Insert CTA Button</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#334155]">Shapes</div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        addElement({
                          kind: "shape",
                          shapeType: "rounded",
                          x: 240,
                          y: 140,
                          width: 240,
                          height: 160,
                          rotation: 0,
                          fillColor: "rgba(255,255,255,0.16)",
                          borderColor: "rgba(255,255,255,0.35)",
                          borderWidth: 1,
                        })
                      }
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#EEF2FF] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] cursor-pointer"
                    >
                      <Square className="w-4 h-4 text-[#1D4ED8]" />
                      <span>Card</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        addElement({
                          kind: "shape",
                          shapeType: "circle",
                          x: 340,
                          y: 160,
                          width: 140,
                          height: 140,
                          rotation: 0,
                          fillColor: "rgba(56,189,248,0.35)",
                          borderColor: "rgba(255,255,255,0.45)",
                          borderWidth: 2,
                        })
                      }
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#EEF2FF] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] cursor-pointer"
                    >
                      <Circle className="w-4 h-4 text-[#1D4ED8]" />
                      <span>Circle</span>
                    </button>
                  </div>
                </div>
              </>
            )}

            {leftTab === "background" && (
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-bold text-[#334155] mb-2">
                    Preset Backdrops
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {PRESET_BACKGROUNDS.map((bg) => (
                      <button
                        key={bg.id}
                        type="button"
                        onClick={() =>
                          commitChange((prev) => ({
                            ...prev,
                            background: { type: bg.type, value: bg.value },
                          }))
                        }
                        className="text-left rounded-xl overflow-hidden border border-[#E2E8F0] hover:border-[#1D4ED8] transition-colors cursor-pointer"
                      >
                        <div
                          className="h-12 w-full"
                          style={{ background: bg.value }}
                        />
                        <div className="px-2 py-1 text-[11px] font-semibold text-[#334155] bg-white truncate">
                          {bg.label}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1.5">
                    Custom Solid Color
                  </label>
                  <input
                    type="color"
                    value={
                      design.background.type === "solid"
                        ? design.background.value
                        : "#0B1220"
                    }
                    onChange={(e) =>
                      commitChange((prev) => ({
                        ...prev,
                        background: { type: "solid", value: e.target.value },
                      }))
                    }
                    className="w-full h-10 rounded-xl border border-[#E2E8F0] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="text-xs font-bold text-[#334155] mb-1.5">
                    Background Image
                  </div>
                  <label className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-[#CBD5E1] hover:border-[#1D4ED8] bg-[#F8FAFC] text-xs font-semibold text-[#1D4ED8] cursor-pointer">
                    <ImagePlus className="w-4 h-4" />
                    <span>Upload Backdrop</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, true)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            )}

            {leftTab === "templates" && (
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-[#334155]">
                  Starter Layouts
                </div>
                <button
                  type="button"
                  onClick={() => applyTemplate("showcase")}
                  className="w-full text-left p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#EEF2FF] border border-[#E2E8F0] cursor-pointer"
                >
                  <div className="text-xs font-bold text-[#0F172A]">
                    App Showcase Spread
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    Left headline + CTA + right media card
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => applyTemplate("launch")}
                  className="w-full text-left p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#EEF2FF] border border-[#E2E8F0] cursor-pointer"
                >
                  <div className="text-xs font-bold text-[#0F172A]">
                    Centered Hero Launch
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    Bold centered title + button
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => applyTemplate("blank")}
                  className="w-full text-left p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#EEF2FF] border border-[#E2E8F0] cursor-pointer"
                >
                  <div className="text-xs font-bold text-[#0F172A]">
                    Blank Canvas
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    Start completely from scratch
                  </div>
                </button>
              </div>
            )}

            {leftTab === "details" && (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Subtitle / Tagline
                  </label>
                  <input
                    type="text"
                    value={design.subtitle}
                    onChange={(e) =>
                      commitChange(
                        (prev) => ({ ...prev, subtitle: e.target.value }),
                        false
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Category
                  </label>
                  <select
                    value={design.category}
                    onChange={(e) =>
                      commitChange(
                        (prev) => ({
                          ...prev,
                          category: e.target.value as Exclude<Category, "All">,
                        }),
                        false
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                  >
                    {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Type
                  </label>
                  <select
                    value={design.productType}
                    onChange={(e) =>
                      commitChange(
                        (prev) => ({
                          ...prev,
                          productType: e.target.value as ProductType,
                        }),
                        false
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                  >
                    <option value="app">App</option>
                    <option value="website">Website</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Destination URL
                  </label>
                  <input
                    type="url"
                    value={design.websiteUrl || ""}
                    onChange={(e) =>
                      commitChange(
                        (prev) => ({ ...prev, websiteUrl: e.target.value }),
                        false
                      )
                    }
                    placeholder="https://yourapp.com"
                    className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0F172A]"
                  />
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Center Canvas + Contextual Properties Bar */}
        <main className="flex-1 min-w-0 flex flex-col overflow-hidden">
          {/* Contextual Element Toolbar */}
          <div className="min-h-[48px] bg-white border-b border-[#E2E8F0] px-4 py-1.5 flex flex-wrap items-center gap-2 shrink-0">
            {selectedElement ? (
              <>
                {(selectedElement.kind === "text" ||
                  selectedElement.kind === "button") && (
                  <>
                    <input
                      type="text"
                      value={selectedElement.text || ""}
                      onChange={(e) =>
                        updateSelectedElement({ text: e.target.value }, false)
                      }
                      aria-label="Element text"
                      className="w-36 sm:w-44 px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-semibold text-[#0F172A]"
                    />
                    <input
                      type="number"
                      min={10}
                      max={120}
                      value={selectedElement.fontSize ?? 24}
                      onChange={(e) =>
                        updateSelectedElement({
                          fontSize: Number(e.target.value) || 16,
                        })
                      }
                      title="Font size"
                      className="w-16 px-2 py-1 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-semibold text-[#0F172A]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateSelectedElement({
                          fontWeight:
                            selectedElement.fontWeight === "bold" ||
                            selectedElement.fontWeight === "extrabold"
                              ? "normal"
                              : "bold",
                        })
                      }
                      title="Toggle Bold"
                      className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                        selectedElement.fontWeight === "bold" ||
                        selectedElement.fontWeight === "extrabold"
                          ? "bg-[#0F172A] text-white border-[#0F172A]"
                          : "bg-white text-[#334155] border-[#E2E8F0]"
                      }`}
                    >
                      <Bold className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}

                {selectedElement.kind === "text" && (
                  <>
                    <input
                      type="color"
                      value={selectedElement.color || "#FFFFFF"}
                      onChange={(e) =>
                        updateSelectedElement({ color: e.target.value })
                      }
                      title="Text color"
                      className="w-7 h-7 rounded border border-[#E2E8F0] cursor-pointer"
                    />
                    <div className="inline-flex rounded-lg border border-[#E2E8F0] overflow-hidden">
                      {(
                        [
                          { id: "left", icon: AlignLeft },
                          { id: "center", icon: AlignCenter },
                          { id: "right", icon: AlignRight },
                        ] as const
                      ).map((a) => {
                        const Icon = a.icon;
                        return (
                          <button
                            key={a.id}
                            type="button"
                            onClick={() =>
                              updateSelectedElement({ align: a.id })
                            }
                            className={`p-1.5 cursor-pointer ${
                              (selectedElement.align || "left") === a.id
                                ? "bg-[#EEF2FF] text-[#1D4ED8]"
                                : "bg-white text-[#64748B]"
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {selectedElement.kind === "button" && (
                  <>
                    <label className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B]">
                      <span>Bg</span>
                      <input
                        type="color"
                        value={selectedElement.bgColor || "#1D4ED8"}
                        onChange={(e) =>
                          updateSelectedElement({ bgColor: e.target.value })
                        }
                        className="w-6 h-6 rounded border border-[#E2E8F0] cursor-pointer"
                      />
                    </label>
                    <label className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B]">
                      <span>Text</span>
                      <input
                        type="color"
                        value={selectedElement.textColor || "#FFFFFF"}
                        onChange={(e) =>
                          updateSelectedElement({ textColor: e.target.value })
                        }
                        className="w-6 h-6 rounded border border-[#E2E8F0] cursor-pointer"
                      />
                    </label>
                    <input
                      type="url"
                      value={selectedElement.href || ""}
                      onChange={(e) =>
                        updateSelectedElement({ href: e.target.value }, false)
                      }
                      placeholder="https://..."
                      className="w-32 sm:w-40 px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] text-xs text-[#0F172A]"
                    />
                  </>
                )}

                {selectedElement.kind === "shape" && (
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#64748B]">
                    <span>Fill</span>
                    <input
                      type="color"
                      value={
                        selectedElement.fillColor?.startsWith("#")
                          ? selectedElement.fillColor
                          : "#1D4ED8"
                      }
                      onChange={(e) =>
                        updateSelectedElement({ fillColor: e.target.value })
                      }
                      className="w-6 h-6 rounded border border-[#E2E8F0] cursor-pointer"
                    />
                  </label>
                )}

                {selectedElement.kind === "image" && (
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#64748B]">
                    <span>Radius</span>
                    <input
                      type="range"
                      min={0}
                      max={48}
                      value={selectedElement.borderRadius ?? 16}
                      onChange={(e) =>
                        updateSelectedElement({
                          borderRadius: Number(e.target.value),
                        })
                      }
                      className="w-20 accent-[#1D4ED8]"
                    />
                  </label>
                )}

                <div className="ml-auto flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      updateSelectedElement({ zIndex: maxZ + 1 })
                    }
                    title="Bring Forward"
                    className="p-1.5 rounded-lg hover:bg-[#F1F5F9] text-[#334155] cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSelectedElement({
                        zIndex: Math.max(1, selectedElement.zIndex - 1),
                      })
                    }
                    title="Send Backward"
                    className="p-1.5 rounded-lg hover:bg-[#F1F5F9] text-[#334155] cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      addElement({
                        ...selectedElement,
                        x: selectedElement.x + 24,
                        y: selectedElement.y + 24,
                      })
                    }
                    title="Duplicate"
                    className="p-1.5 rounded-lg hover:bg-[#F1F5F9] text-[#334155] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={deleteSelected}
                    title="Delete"
                    className="p-1.5 rounded-lg hover:bg-[#FCE8E6] text-[#C5221F] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            ) : (
              <span className="text-xs text-[#64748B]">
                Click any element to drag, resize, rotate, or edit. Double-click text to type.
              </span>
            )}
          </div>

          {/* Interactive Stage */}
          <div
            ref={stageWrapperRef}
            onPointerDown={() => {
              setSelectedId(null);
              setEditingTextId(null);
            }}
            className="flex-1 min-h-0 flex items-center justify-center p-6 overflow-auto"
          >
            <div
              data-magazine-canvas="true"
              style={{
                width: CANVAS_W * canvasScale,
                height: CANVAS_H * canvasScale,
              }}
              className="relative rounded-2xl shadow-[0_24px_60px_-14px_rgba(15,23,42,0.28)] border border-white/60 overflow-visible shrink-0"
            >
              <div
                style={{
                  width: CANVAS_W,
                  height: CANVAS_H,
                  transform: `scale(${canvasScale})`,
                  transformOrigin: "top left",
                  ...(design.background.type === "image"
                    ? {
                        backgroundImage: `url(${design.background.value})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : { background: design.background.value }),
                }}
                className="relative rounded-2xl overflow-hidden"
              >
                {[...design.elements]
                  .sort((a, b) => a.zIndex - b.zIndex)
                  .map((el) => {
                    const isSelected = el.id === selectedId;
                    const isEditing = el.id === editingTextId;
                    return (
                      <div
                        key={el.id}
                        onPointerDown={(e) => {
                          if (isEditing) {
                            e.stopPropagation();
                            return;
                          }
                          startPointerInteraction(e, el, "drag");
                        }}
                        onDoubleClick={(e) => {
                          e.stopPropagation();
                          if (el.kind === "text" || el.kind === "button") {
                            setSelectedId(el.id);
                            setEditingTextId(el.id);
                          }
                        }}
                        style={{
                          position: "absolute",
                          left: el.x,
                          top: el.y,
                          width: el.width,
                          height: el.height,
                          transform: `rotate(${el.rotation || 0}deg)`,
                          zIndex: el.zIndex,
                        }}
                        className={`group cursor-move select-none ${
                          isSelected
                            ? "ring-2 ring-[#38BDF8] shadow-[0_0_0_1px_#1D4ED8]"
                            : "hover:ring-1 hover:ring-white/60"
                        }`}
                      >
                        {/* Element Content */}
                        {el.kind === "text" &&
                          (isEditing ? (
                            <textarea
                              autoFocus
                              value={el.text || ""}
                              onChange={(e) =>
                                updateSelectedElement(
                                  { text: e.target.value },
                                  false
                                )
                              }
                              onBlur={() => setEditingTextId(null)}
                              style={{
                                fontSize: el.fontSize ?? 28,
                                fontWeight:
                                  el.fontWeight === "extrabold"
                                    ? 800
                                    : el.fontWeight === "bold"
                                    ? 700
                                    : el.fontWeight === "semibold"
                                    ? 600
                                    : 400,
                                color: el.color ?? "#FFFFFF",
                                textAlign: el.align ?? "left",
                                lineHeight: 1.2,
                              }}
                              className="w-full h-full bg-black/20 text-inherit resize-none focus:outline-none p-1"
                            />
                          ) : (
                            <div
                              style={{
                                fontSize: el.fontSize ?? 28,
                                fontWeight:
                                  el.fontWeight === "extrabold"
                                    ? 800
                                    : el.fontWeight === "bold"
                                    ? 700
                                    : el.fontWeight === "semibold"
                                    ? 600
                                    : 400,
                                color: el.color ?? "#FFFFFF",
                                textAlign: el.align ?? "left",
                                lineHeight: 1.2,
                              }}
                              className="w-full h-full flex items-center whitespace-pre-wrap break-words px-1"
                            >
                              <span className="w-full">{el.text}</span>
                            </div>
                          ))}

                        {el.kind === "image" && (
                          <div
                            style={{ borderRadius: el.borderRadius ?? 16 }}
                            className="w-full h-full overflow-hidden bg-black/20"
                          >
                            {el.src && (
                              <img
                                src={el.src}
                                alt=""
                                draggable={false}
                                style={{ objectFit: el.objectFit ?? "cover" }}
                                className="w-full h-full"
                              />
                            )}
                          </div>
                        )}

                        {el.kind === "button" &&
                          (isEditing ? (
                            <input
                              autoFocus
                              type="text"
                              value={el.text || ""}
                              onChange={(e) =>
                                updateSelectedElement(
                                  { text: e.target.value },
                                  false
                                )
                              }
                              onBlur={() => setEditingTextId(null)}
                              style={{
                                backgroundColor: el.bgColor ?? "#1D4ED8",
                                color: el.textColor ?? "#FFFFFF",
                                borderRadius: el.borderRadius ?? 999,
                                fontSize: el.fontSize ?? 15,
                              }}
                              className="w-full h-full text-center font-bold px-3 focus:outline-none"
                            />
                          ) : (
                            <div
                              style={{
                                backgroundColor: el.bgColor ?? "#1D4ED8",
                                color: el.textColor ?? "#FFFFFF",
                                borderRadius: el.borderRadius ?? 999,
                                fontSize: el.fontSize ?? 15,
                              }}
                              className="w-full h-full flex items-center justify-center font-bold px-4 shadow-lg"
                            >
                              <span className="truncate">
                                {el.text || "Open App"}
                              </span>
                            </div>
                          ))}

                        {el.kind === "shape" && (
                          <div
                            style={{
                              backgroundColor:
                                el.fillColor ?? "rgba(255,255,255,0.16)",
                              borderColor:
                                el.borderColor ?? "rgba(255,255,255,0.3)",
                              borderWidth: el.borderWidth ?? 1,
                              borderStyle: "solid",
                              borderRadius:
                                el.shapeType === "circle" ||
                                el.shapeType === "pill"
                                  ? 9999
                                  : el.shapeType === "rounded"
                                  ? 20
                                  : 0,
                            }}
                            className="w-full h-full"
                          />
                        )}

                        {/* Selection Handles: 4 Resize Corners + Top Rotate Handle */}
                        {isSelected && !isEditing && (
                          <>
                            {/* Rotate Handle */}
                            <button
                              type="button"
                              aria-label="Rotate element"
                              onPointerDown={(e) =>
                                startPointerInteraction(e, el, "rotate")
                              }
                              className="absolute -top-8 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-2 border-[#1D4ED8] text-[#1D4ED8] flex items-center justify-center shadow cursor-grab active:cursor-grabbing"
                            >
                              <RotateCw className="w-3 h-3" />
                            </button>

                            {(["nw", "ne", "se", "sw"] as const).map((corner) => (
                              <span
                                key={corner}
                                onPointerDown={(e) =>
                                  startPointerInteraction(e, el, "resize", corner)
                                }
                                className={`absolute w-3.5 h-3.5 rounded-full bg-white border-2 border-[#1D4ED8] shadow ${
                                  corner === "nw"
                                    ? "-top-1.5 -left-1.5 cursor-nwse-resize"
                                    : corner === "ne"
                                    ? "-top-1.5 -right-1.5 cursor-nesw-resize"
                                    : corner === "se"
                                    ? "-bottom-1.5 -right-1.5 cursor-nwse-resize"
                                    : "-bottom-1.5 -left-1.5 cursor-nesw-resize"
                                }`}
                              />
                            ))}
                          </>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Interactive Editable Preview Modal */}
      {previewOpen && (
        <div
          onClick={() => setPreviewOpen(false)}
          className="fixed inset-0 z-[120] bg-[#0B1426]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-3xl bg-white p-4 sm:p-6 shadow-2xl space-y-3 my-auto"
          >
            {/* Header with editable Title & Subtitle + Undo/Redo */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex-1 min-w-[200px] space-y-1">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={design.title}
                    onChange={(e) =>
                      commitChange(
                        (prev) => ({ ...prev, title: e.target.value }),
                        false
                      )
                    }
                    aria-label="Preview magazine title"
                    className="text-base font-extrabold text-[#0F172A] bg-[#F8FAFC] hover:bg-[#F1F5F9] focus:bg-white border border-transparent focus:border-[#1D4ED8] rounded-lg px-2 py-0.5 focus:outline-none"
                  />
                  <span className="text-xs font-semibold text-[#1D4ED8] bg-[#EEF2FF] px-2.5 py-0.5 rounded-full">
                    Editable Preview
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  <span>{design.category}</span>
                  <span>·</span>
                  <span>{design.productType}</span>
                  <span>·</span>
                  <input
                    type="text"
                    value={design.subtitle}
                    onChange={(e) =>
                      commitChange(
                        (prev) => ({ ...prev, subtitle: e.target.value }),
                        false
                      )
                    }
                    aria-label="Preview magazine subtitle"
                    placeholder="Subtitle / tagline"
                    className="flex-1 min-w-[160px] bg-transparent hover:bg-[#F8FAFC] focus:bg-white border border-transparent focus:border-[#1D4ED8] rounded px-1.5 py-0.5 text-xs text-[#475569] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={history.length === 0}
                  title="Undo"
                  className="p-2 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleRedo}
                  disabled={future.length === 0}
                  title="Redo"
                  className="p-2 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Redo2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] flex items-center justify-center text-[#334155] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Contextual Element Edit Bar */}
            <div className="min-h-[44px] rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-1.5 flex flex-wrap items-center gap-2">
              {selectedElement ? (
                <>
                  {(selectedElement.kind === "text" ||
                    selectedElement.kind === "button") && (
                    <>
                      <input
                        type="text"
                        value={selectedElement.text || ""}
                        onChange={(e) =>
                          updateSelectedElement({ text: e.target.value }, false)
                        }
                        aria-label="Preview element text"
                        className="w-36 sm:w-44 px-2.5 py-1 rounded-lg bg-white border border-[#CBD5E1] text-xs font-semibold text-[#0F172A]"
                      />
                      <input
                        type="number"
                        min={10}
                        max={120}
                        value={selectedElement.fontSize ?? 24}
                        onChange={(e) =>
                          updateSelectedElement({
                            fontSize: Number(e.target.value) || 16,
                          })
                        }
                        title="Font size"
                        className="w-16 px-2 py-1 rounded-lg bg-white border border-[#CBD5E1] text-xs font-semibold text-[#0F172A]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateSelectedElement({
                            fontWeight:
                              selectedElement.fontWeight === "bold" ||
                              selectedElement.fontWeight === "extrabold"
                                ? "normal"
                                : "bold",
                          })
                        }
                        title="Toggle Bold"
                        className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                          selectedElement.fontWeight === "bold" ||
                          selectedElement.fontWeight === "extrabold"
                            ? "bg-[#0F172A] text-white border-[#0F172A]"
                            : "bg-white text-[#334155] border-[#E2E8F0]"
                        }`}
                      >
                        <Bold className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}

                  {selectedElement.kind === "text" && (
                    <>
                      <input
                        type="color"
                        value={selectedElement.color || "#FFFFFF"}
                        onChange={(e) =>
                          updateSelectedElement({ color: e.target.value })
                        }
                        title="Text color"
                        className="w-7 h-7 rounded border border-[#E2E8F0] cursor-pointer"
                      />
                      <div className="inline-flex rounded-lg border border-[#E2E8F0] overflow-hidden">
                        {(
                          [
                            { id: "left", icon: AlignLeft },
                            { id: "center", icon: AlignCenter },
                            { id: "right", icon: AlignRight },
                          ] as const
                        ).map((a) => {
                          const Icon = a.icon;
                          return (
                            <button
                              key={a.id}
                              type="button"
                              onClick={() =>
                                updateSelectedElement({ align: a.id })
                              }
                              className={`p-1.5 cursor-pointer ${
                                (selectedElement.align || "left") === a.id
                                  ? "bg-[#EEF2FF] text-[#1D4ED8]"
                                  : "bg-white text-[#64748B]"
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5" />
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {selectedElement.kind === "button" && (
                    <>
                      <label className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B]">
                        <span>Bg</span>
                        <input
                          type="color"
                          value={selectedElement.bgColor || "#1D4ED8"}
                          onChange={(e) =>
                            updateSelectedElement({ bgColor: e.target.value })
                          }
                          className="w-6 h-6 rounded border border-[#E2E8F0] cursor-pointer"
                        />
                      </label>
                      <label className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B]">
                        <span>Text</span>
                        <input
                          type="color"
                          value={selectedElement.textColor || "#FFFFFF"}
                          onChange={(e) =>
                            updateSelectedElement({ textColor: e.target.value })
                          }
                          className="w-6 h-6 rounded border border-[#E2E8F0] cursor-pointer"
                        />
                      </label>
                      <input
                        type="url"
                        value={selectedElement.href || ""}
                        onChange={(e) =>
                          updateSelectedElement(
                            { href: e.target.value },
                            false
                          )
                        }
                        placeholder="https://..."
                        className="w-32 sm:w-40 px-2.5 py-1 rounded-lg bg-white border border-[#CBD5E1] text-xs text-[#0F172A]"
                      />
                    </>
                  )}

                  {selectedElement.kind === "shape" && (
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#64748B]">
                      <span>Fill</span>
                      <input
                        type="color"
                        value={
                          selectedElement.fillColor?.startsWith("#")
                            ? selectedElement.fillColor
                            : "#1D4ED8"
                        }
                        onChange={(e) =>
                          updateSelectedElement({ fillColor: e.target.value })
                        }
                        className="w-6 h-6 rounded border border-[#E2E8F0] cursor-pointer"
                      />
                    </label>
                  )}

                  {selectedElement.kind === "image" && (
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#64748B]">
                      <span>Radius</span>
                      <input
                        type="range"
                        min={0}
                        max={48}
                        value={selectedElement.borderRadius ?? 16}
                        onChange={(e) =>
                          updateSelectedElement({
                            borderRadius: Number(e.target.value),
                          })
                        }
                        className="w-20 accent-[#1D4ED8]"
                      />
                    </label>
                  )}

                  <div className="ml-auto flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        updateSelectedElement({ zIndex: maxZ + 1 })
                      }
                      title="Bring Forward"
                      className="p-1.5 rounded-lg hover:bg-white text-[#334155] cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateSelectedElement({
                          zIndex: Math.max(1, selectedElement.zIndex - 1),
                        })
                      }
                      title="Send Backward"
                      className="p-1.5 rounded-lg hover:bg-white text-[#334155] cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        addElement({
                          ...selectedElement,
                          x: selectedElement.x + 24,
                          y: selectedElement.y + 24,
                        })
                      }
                      title="Duplicate"
                      className="p-1.5 rounded-lg hover:bg-white text-[#334155] cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={deleteSelected}
                      title="Delete"
                      className="p-1.5 rounded-lg hover:bg-[#FCE8E6] text-[#C5221F] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </>
              ) : (
                <span className="text-xs text-[#64748B]">
                  Click any element on the preview below to select, drag, resize, rotate, or edit it directly.
                </span>
              )}
            </div>

            {/* Interactive Selectable & Editable Preview Canvas */}
            <div
              ref={previewStageRef}
              onPointerDown={() => {
                setSelectedId(null);
                setEditingTextId(null);
              }}
              className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-inner select-none"
            >
              <div
                data-magazine-canvas="true"
                style={{
                  width: CANVAS_W,
                  height: CANVAS_H,
                  transform: `scale(${previewScale})`,
                  transformOrigin: "top left",
                  ...(design.background.type === "image"
                    ? {
                        backgroundImage: `url(${design.background.value})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : { background: design.background.value }),
                }}
                className="relative"
              >
                {[...design.elements]
                  .sort((a, b) => a.zIndex - b.zIndex)
                  .map((el) => {
                    const isSelected = el.id === selectedId;
                    const isEditing = el.id === editingTextId;
                    return (
                      <div
                        key={el.id}
                        onPointerDown={(e) => {
                          if (isEditing) {
                            e.stopPropagation();
                            return;
                          }
                          startPointerInteraction(
                            e,
                            el,
                            "drag",
                            undefined,
                            previewScale,
                            previewStageRef.current
                          );
                        }}
                        onDoubleClick={(e) => {
                          e.stopPropagation();
                          if (el.kind === "text" || el.kind === "button") {
                            setSelectedId(el.id);
                            setEditingTextId(el.id);
                          }
                        }}
                        style={{
                          position: "absolute",
                          left: el.x,
                          top: el.y,
                          width: el.width,
                          height: el.height,
                          transform: `rotate(${el.rotation || 0}deg)`,
                          zIndex: el.zIndex,
                        }}
                        className={`cursor-move select-none ${
                          isSelected
                            ? "ring-2 ring-[#38BDF8] shadow-[0_0_0_1px_#1D4ED8]"
                            : "hover:ring-1 hover:ring-white/60"
                        }`}
                      >
                        {el.kind === "text" &&
                          (isEditing ? (
                            <textarea
                              autoFocus
                              value={el.text || ""}
                              onChange={(e) =>
                                updateSelectedElement(
                                  { text: e.target.value },
                                  false
                                )
                              }
                              onBlur={() => setEditingTextId(null)}
                              style={{
                                fontSize: el.fontSize ?? 28,
                                fontWeight:
                                  el.fontWeight === "extrabold"
                                    ? 800
                                    : el.fontWeight === "bold"
                                    ? 700
                                    : el.fontWeight === "semibold"
                                    ? 600
                                    : 400,
                                color: el.color ?? "#FFFFFF",
                                textAlign: el.align ?? "left",
                                lineHeight: 1.2,
                              }}
                              className="w-full h-full bg-black/20 text-inherit resize-none focus:outline-none p-1"
                            />
                          ) : (
                            <div
                              style={{
                                fontSize: el.fontSize ?? 28,
                                fontWeight:
                                  el.fontWeight === "extrabold"
                                    ? 800
                                    : el.fontWeight === "bold"
                                    ? 700
                                    : el.fontWeight === "semibold"
                                    ? 600
                                    : 400,
                                color: el.color ?? "#FFFFFF",
                                textAlign: el.align ?? "left",
                                lineHeight: 1.2,
                              }}
                              className="w-full h-full flex items-center whitespace-pre-wrap break-words px-1"
                            >
                              <span className="w-full">{el.text}</span>
                            </div>
                          ))}

                        {el.kind === "image" && (
                          <div
                            style={{ borderRadius: el.borderRadius ?? 16 }}
                            className="w-full h-full overflow-hidden bg-black/20"
                          >
                            {el.src && (
                              <img
                                src={el.src}
                                alt=""
                                draggable={false}
                                style={{ objectFit: el.objectFit ?? "cover" }}
                                className="w-full h-full"
                              />
                            )}
                          </div>
                        )}

                        {el.kind === "button" &&
                          (isEditing ? (
                            <input
                              autoFocus
                              type="text"
                              value={el.text || ""}
                              onChange={(e) =>
                                updateSelectedElement(
                                  { text: e.target.value },
                                  false
                                )
                              }
                              onBlur={() => setEditingTextId(null)}
                              style={{
                                backgroundColor: el.bgColor ?? "#1D4ED8",
                                color: el.textColor ?? "#FFFFFF",
                                borderRadius: el.borderRadius ?? 999,
                                fontSize: el.fontSize ?? 15,
                              }}
                              className="w-full h-full text-center font-bold px-3 focus:outline-none"
                            />
                          ) : (
                            <div
                              style={{
                                backgroundColor: el.bgColor ?? "#1D4ED8",
                                color: el.textColor ?? "#FFFFFF",
                                borderRadius: el.borderRadius ?? 999,
                                fontSize: el.fontSize ?? 15,
                              }}
                              className="w-full h-full flex items-center justify-center font-bold px-4 shadow-lg"
                            >
                              <span className="truncate">
                                {el.text || "Open App"}
                              </span>
                            </div>
                          ))}

                        {el.kind === "shape" && (
                          <div
                            style={{
                              backgroundColor:
                                el.fillColor ?? "rgba(255,255,255,0.16)",
                              borderColor:
                                el.borderColor ?? "rgba(255,255,255,0.3)",
                              borderWidth: el.borderWidth ?? 1,
                              borderStyle: "solid",
                              borderRadius:
                                el.shapeType === "circle" ||
                                el.shapeType === "pill"
                                  ? 9999
                                  : el.shapeType === "rounded"
                                  ? 20
                                  : 0,
                            }}
                            className="w-full h-full"
                          />
                        )}

                        {isSelected && !isEditing && (
                          <>
                            <button
                              type="button"
                              aria-label="Rotate preview element"
                              onPointerDown={(e) =>
                                startPointerInteraction(
                                  e,
                                  el,
                                  "rotate",
                                  undefined,
                                  previewScale,
                                  previewStageRef.current
                                )
                              }
                              className="absolute -top-8 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-2 border-[#1D4ED8] text-[#1D4ED8] flex items-center justify-center shadow cursor-grab active:cursor-grabbing"
                            >
                              <RotateCw className="w-3 h-3" />
                            </button>

                            {(["nw", "ne", "se", "sw"] as const).map((corner) => (
                              <span
                                key={corner}
                                onPointerDown={(e) =>
                                  startPointerInteraction(
                                    e,
                                    el,
                                    "resize",
                                    corner,
                                    previewScale,
                                    previewStageRef.current
                                  )
                                }
                                className={`absolute w-3.5 h-3.5 rounded-full bg-white border-2 border-[#1D4ED8] shadow ${
                                  corner === "nw"
                                    ? "-top-1.5 -left-1.5 cursor-nwse-resize"
                                    : corner === "ne"
                                    ? "-top-1.5 -right-1.5 cursor-nesw-resize"
                                    : corner === "se"
                                    ? "-bottom-1.5 -right-1.5 cursor-nwse-resize"
                                    : "-bottom-1.5 -left-1.5 cursor-nesw-resize"
                                }`}
                              />
                            ))}
                          </>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="px-4 py-2 rounded-full bg-[#EEF2FF] text-xs font-semibold text-[#1D4ED8] cursor-pointer"
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="px-4 py-2 rounded-full bg-[#F1F5F9] text-xs font-semibold text-[#0F172A] cursor-pointer"
              >
                Back to Editor
              </button>
              <button
                type="button"
                onClick={handlePublish}
                className="px-5 py-2 rounded-full bg-[#1D4ED8] text-xs font-semibold text-white cursor-pointer"
              >
                {onDone ? "Done" : "Publish to Magazines"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
