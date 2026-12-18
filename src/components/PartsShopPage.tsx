import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Cloud,
  Copy,
  Edit3,
  ExternalLink,
  HardDrive,
  Lock,
  MessageCircle,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import {
  SHOP_INFO,
  type PartItem,
} from '../data/siteData';
import {
  compressImageFile,
  deletePartCloud,
  isCloudSyncConfigured,
  upsertPartCloud,
  verifyOwnerPin,
  type SyncMode,
} from '../utils/partsStore';
import { PhotoFrame } from './PhotoFrame';
import { resolveAssetUrl } from '../utils/asset';

const PART_CATEGORIES = [
  'All',
  'CRDI Injectors',
  'Injection Pumps',
  'Sensors & Valves',
  'Rebuild Kits',
] as const;

const EDITABLE_CATEGORIES: PartItem['category'][] = [
  'CRDI Injectors',
  'Injection Pumps',
  'Sensors & Valves',
  'Rebuild Kits',
];

const CONDITIONS: PartItem['condition'][] = [
  'Brand New',
  'Calibrated Ready',
  'Surplus / Tested',
];

const AVAILABILITY_OPTIONS: PartItem['availability'][] = [
  'In Stock',
  'Limited',
  'Message for Stock',
  'Sold Out',
];

interface BasketEntry {
  part: PartItem;
  qty: number;
}

interface PartsShopPageProps {
  parts: PartItem[];
  syncMode: SyncMode;
  syncLoading: boolean;
  showOwnerEntry: boolean;
  onPartsChange: (updated: PartItem[]) => void;
  onBackHome: () => void;
  onSellPartInquiry: () => void;
}

function emptyDraft(): PartItem {
  return {
    id: `part-${Date.now()}`,
    code: '',
    name: '',
    category: 'CRDI Injectors',
    compatibility: '',
    condition: 'Brand New',
    availability: 'In Stock',
    priceLabel: 'Message for Price',
    notes: '',
    image: null,
    photoSlotLabel: 'PART PHOTO',
    recommendedFile: '',
  };
}

export function PartsShopPage({
  parts,
  syncMode,
  syncLoading,
  showOwnerEntry,
  onPartsChange,
  onBackHome,
  onSellPartInquiry,
}: PartsShopPageProps) {
  // Storefront filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof PART_CATEGORIES)[number]>('All');
  const [hideSoldOut, setHideSoldOut] = useState(false);

  // Customer Inquiry Basket state
  const [basket, setBasket] = useState<BasketEntry[]>([]);
  const [basketOpen, setBasketOpen] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [buyerVehicle, setBuyerVehicle] = useState('');
  const [basketCopied, setBasketCopied] = useState(false);

  // Owner Mode state
  const [ownerUnlocked, setOwnerUnlocked] = useState(false);
  const [activePin, setActivePin] = useState('');
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [verifyingPin, setVerifyingPin] = useState(false);

  // Auto-open PIN modal when visiting private #/shop?owner=1 bookmark
  useEffect(() => {
    if (showOwnerEntry && !ownerUnlocked) {
      setPinError(null);
      setPinModalOpen(true);
    }
  }, [showOwnerEntry, ownerUnlocked]);

  // Owner Add/Edit Part drawer state
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<PartItem>(emptyDraft());
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [editorError, setEditorError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  function showToast(msg: string) {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3500);
  }

  // Filtering
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredParts = parts.filter((part) => {
    if (hideSoldOut && part.availability === 'Sold Out') return false;
    if (selectedCategory !== 'All' && part.category !== selectedCategory) return false;
    if (!normalizedQuery) return true;
    return (
      part.name.toLowerCase().includes(normalizedQuery) ||
      part.code.toLowerCase().includes(normalizedQuery) ||
      part.compatibility.toLowerCase().includes(normalizedQuery) ||
      part.category.toLowerCase().includes(normalizedQuery) ||
      (part.notes ?? '').toLowerCase().includes(normalizedQuery)
    );
  });

  // Basket helpers
  const totalBasketQty = basket.reduce((sum, item) => sum + item.qty, 0);

  function getBasketQty(partId: string): number {
    return basket.find((b) => b.part.id === partId)?.qty ?? 0;
  }

  function addToBasket(part: PartItem) {
    setBasketCopied(false);
    setBasket((prev) => {
      const existing = prev.find((b) => b.part.id === part.id);
      if (existing) {
        return prev.map((b) =>
          b.part.id === part.id ? { ...b, qty: b.qty + 1 } : b
        );
      }
      return [...prev, { part, qty: 1 }];
    });
  }

  function updateBasketQty(partId: string, delta: number) {
    setBasketCopied(false);
    setBasket((prev) =>
      prev
        .map((b) => (b.part.id === partId ? { ...b, qty: b.qty + delta } : b))
        .filter((b) => b.qty > 0)
    );
  }

  function handleQuickInquire(part: PartItem) {
    if (getBasketQty(part.id) === 0) {
      addToBasket(part);
    }
    setBasketOpen(true);
  }

  function buildBasketMessage(): string {
    const itemLines = basket.map(
      (entry, i) =>
        `${i + 1}. ${entry.part.name}${entry.part.code ? ` (${entry.part.code})` : ''} — Qty: ${entry.qty} [${entry.part.priceLabel}]`
    );
    const lines = [
      `Hi Lilian Electron's CRDI Calibration Services! I'd like to inquire about these diesel parts:`,
      '',
      ...itemLines,
      '',
      buyerVehicle.trim() ? `Vehicle: ${buyerVehicle.trim()}` : null,
      buyerName.trim() ? `Name: ${buyerName.trim()}` : null,
      'Are these currently available? Thank you!',
    ].filter((line) => line !== null);
    return lines.join('\n');
  }

  async function handleCopyBasketMessage() {
    const msg = buildBasketMessage();
    try {
      await navigator.clipboard.writeText(msg);
      setBasketCopied(true);
    } catch {
      setBasketCopied(true);
    }
  }

  // Owner PIN unlock (verifies server-side via Apps Script when cloud sync is enabled)
  async function handleUnlockSubmit(e: FormEvent) {
    e.preventDefault();
    const candidate = pinInput.trim();
    if (!candidate) {
      setPinError('Please enter your Owner PIN.');
      return;
    }

    setVerifyingPin(true);
    setPinError(null);
    const res = await verifyOwnerPin(candidate);
    setVerifyingPin(false);

    if (!res.ok) {
      setPinError(res.error || 'Incorrect PIN. Please try again.');
      return;
    }

    setActivePin(candidate);
    setOwnerUnlocked(true);
    setPinModalOpen(false);
    setPinInput('');
    setPinError(null);
    showToast('Owner Mode unlocked — you can now add, edit, or remove parts.');
  }

  // Owner Editor handlers
  function openNewPartEditor() {
    setEditingId(null);
    setDraft(emptyDraft());
    setUploadedBase64(null);
    setEditorError(null);
    setEditorOpen(true);
  }

  function openEditPartEditor(part: PartItem) {
    setEditingId(part.id);
    setDraft({ ...part });
    setUploadedBase64(null);
    setEditorError(null);
    setEditorOpen(true);
  }

  async function handlePhotoUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setEditorError(null);
    try {
      const compressed = await compressImageFile(file, 900, 0.78);
      setUploadedBase64(compressed);
      setDraft((prev) => ({ ...prev, image: compressed }));
    } catch (err) {
      setEditorError(err instanceof Error ? err.message : 'Failed to process photo.');
    }
  }

  async function handleSavePart(e: FormEvent) {
    e.preventDefault();
    if (!draft.name.trim() || !draft.compatibility.trim()) {
      setEditorError('Please enter both the Part Name and Vehicle Compatibility (Fits).');
      return;
    }

    setSaving(true);
    setEditorError(null);

    const normalizedPart: PartItem = {
      ...draft,
      id: editingId || draft.id || `part-${Date.now()}`,
      name: draft.name.trim(),
      code:
        draft.code.trim() ||
        `PART-${String(parts.length + 1).padStart(2, '0')}`,
      compatibility: draft.compatibility.trim(),
      priceLabel: draft.priceLabel.trim() || 'Message for Price',
      notes: draft.notes?.trim() || '',
      photoSlotLabel: `PART PHOTO — ${draft.name.trim().toUpperCase()}`,
      recommendedFile:
        draft.recommendedFile || `public/images/parts/${draft.id}.jpg`,
    };

    const cloudRes = await upsertPartCloud(
      normalizedPart,
      activePin,
      uploadedBase64
    );

    setSaving(false);

    if (!cloudRes.ok) {
      setEditorError(cloudRes.error || 'Could not save part.');
      return;
    }

    const finalPart: PartItem = {
      ...normalizedPart,
      image: cloudRes.imageUrl ?? normalizedPart.image,
    };

    const nextParts = editingId
      ? parts.map((p) => (p.id === editingId ? finalPart : p))
      : [finalPart, ...parts];

    onPartsChange(nextParts);
    setEditorOpen(false);
    showToast(editingId ? `Updated "${finalPart.name}"` : `Added "${finalPart.name}" to the shop`);
  }

  async function handleQuickStatusChange(
    part: PartItem,
    nextStatus: PartItem['availability']
  ) {
    const updatedPart: PartItem = { ...part, availability: nextStatus };
    const cloudRes = await upsertPartCloud(updatedPart, activePin, null);
    if (!cloudRes.ok) {
      showToast(cloudRes.error || 'Failed to update status.');
      return;
    }
    onPartsChange(parts.map((p) => (p.id === part.id ? updatedPart : p)));
    showToast(`Marked "${part.name}" as ${nextStatus}`);
  }

  async function handleDeletePart(part: PartItem) {
    const cloudRes = await deletePartCloud(part.id, activePin);
    if (!cloudRes.ok) {
      showToast(cloudRes.error || 'Failed to delete part.');
      return;
    }
    onPartsChange(parts.filter((p) => p.id !== part.id));
    setBasket((prev) => prev.filter((b) => b.part.id !== part.id));
    setConfirmDeleteId(null);
    showToast(`Removed "${part.name}" from the shop`);
  }

  const basketMsg = buildBasketMessage();
  const smsHrefWithBody = `${SHOP_INFO.smsHref}?body=${encodeURIComponent(basketMsg)}`;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#EFF4F5] pb-20">
      {/* Storefront Header Banner */}
      <section className="border-b border-[#D6E2E5] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-10">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold tracking-[0.07em] text-[#48545A] uppercase transition-colors hover:text-[#007A7A]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Shop Overview</span>
          </button>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3.5 h-[3px] w-14 bg-[#00C8C8]" aria-hidden="true" />
              <h1 className="font-display-auto text-2xl leading-[1.2] text-[#111517] sm:text-3xl">
                DIESEL PARTS SHOP
              </h1>
              <p className="mt-3 max-w-[62ch] text-base text-[#48545A]">
                Quality-checked CRDI injectors, diesel injection pumps, sensors, valves, and rebuild kits available directly from our Antipolo shop.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Customer Inquiry Basket Button */}
              <button
                type="button"
                onClick={() => setBasketOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2.5 bg-[#00C8C8] px-5 py-3 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase transition-colors hover:bg-[#00AEAE]"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={2.2} />
                <span>Inquiry Basket ({totalBasketQty})</span>
              </button>

              {/* Hidden from regular customers — only visible via #/shop?owner=1 or when unlocked */}
              {!ownerUnlocked ? (
                showOwnerEntry && (
                  <button
                    type="button"
                    onClick={() => {
                      setPinError(null);
                      setPinModalOpen(true);
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 border border-[#C6D5D9] bg-[#F8FAFB] px-4 py-3 text-xs font-bold tracking-[0.07em] text-[#48545A] uppercase transition-colors hover:border-[#111517] hover:text-[#111517]"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Owner Manage</span>
                  </button>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setOwnerUnlocked(false);
                    setActivePin('');
                    setConfirmDeleteId(null);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 border border-[#111517] bg-[#111517] px-4 py-3 text-xs font-bold tracking-[0.07em] text-white uppercase transition-colors hover:bg-[#273035]"
                >
                  <Unlock className="h-3.5 w-3.5 text-[#00C8C8]" />
                  <span>Exit Owner Mode</span>
                </button>
              )}
            </div>
          </div>

          {/* Owner Mode Command Bar (only visible when unlocked) */}
          {ownerUnlocked && (
            <div className="mt-6 flex flex-col justify-between gap-4 border border-[#007A7A] bg-[#161616] p-4 text-white sm:flex-row sm:items-center sm:p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 bg-[#00C8C8] px-2.5 py-1 text-[11px] font-bold tracking-[0.07em] text-[#0B1214] uppercase">
                  Owner Mode Active
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#C6D1D4]">
                  {isCloudSyncConfigured() && syncMode === 'cloud' ? (
                    <>
                      <Cloud className="h-4 w-4 text-[#00C8C8]" />
                      <span>Connected to Google Sheets — edits sync live to all visitors</span>
                    </>
                  ) : (
                    <>
                      <HardDrive className="h-4 w-4 text-[#00C8C8]" />
                      <span>
                        Local Preview Mode (saves in this browser · connect Google Sheets in{' '}
                        <code className="font-mono text-[#00C8C8]">siteData.ts</code> to sync live)
                      </span>
                    </>
                  )}
                </span>
              </div>

              <button
                type="button"
                onClick={openNewPartEditor}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 bg-[#00C8C8] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase transition-colors hover:bg-[#00AEAE]"
              >
                <Plus className="h-4 w-4" strokeWidth={2.5} />
                <span>Add New Part</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Inline Toast Feedback */}
      {toastMessage && (
        <div className="mx-auto max-w-7xl px-5 pt-5 lg:px-8">
          <div
            role="status"
            className="flex items-center gap-2.5 border border-[#007A7A] bg-white px-4 py-3 text-sm font-semibold text-[#111517]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#007A7A]" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Search & Filter Controls */}
      <section className="mx-auto max-w-7xl px-5 pt-7 lg:px-8">
        <div className="border border-[#CFDCE0] bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Box */}
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#48545A]"
                strokeWidth={2}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search part name, vehicle brand (Hilux, Montero, Isuzu), or code..."
                aria-label="Search parts shop"
                className="w-full border border-[#C6D5D9] bg-[#F8FAFB] py-2.5 pr-9 pl-10 text-sm text-[#111517] placeholder:text-[#6B7A80] focus:border-[#00C8C8] focus:bg-white"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer p-1 text-[#48545A] hover:text-[#111517]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Hide Sold Out Toggle */}
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-bold tracking-[0.05em] text-[#48545A] uppercase select-none">
              <input
                type="checkbox"
                checked={hideSoldOut}
                onChange={(e) => setHideSoldOut(e.target.checked)}
                className="h-4 w-4 accent-[#007A7A]"
              />
              <span>Hide Sold Out</span>
            </label>
          </div>

          {/* Category Filter Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF3F4] pt-4">
            <div className="flex flex-wrap gap-2">
              {PART_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer border px-3 py-1.5 text-xs font-bold tracking-[0.05em] uppercase transition-colors ${
                      active
                        ? 'border-[#00C8C8] bg-[#00C8C8] text-[#0B1214]'
                        : 'border-[#C6D5D9] bg-[#F8FAFB] text-[#48545A] hover:border-[#111517] hover:text-[#111517]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-xs text-[#48545A]">
              {syncLoading
                ? 'Refreshing inventory...'
                : `Showing ${filteredParts.length} of ${parts.length} parts`}
            </p>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-7xl px-5 pt-7 lg:px-8">
        {filteredParts.length === 0 ? (
          <div className="border border-[#CFDCE0] bg-white p-10 text-center">
            <p className="font-display-auto text-sm text-[#111517]">
              NO MATCHING PARTS FOUND
            </p>
            <p className="mt-2 text-sm text-[#48545A]">
              Try another keyword or clear your filters—we can also source specific CRDI parts via Messenger.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                  setHideSoldOut(false);
                }}
                className="cursor-pointer border border-[#111517] bg-white px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-[#111517] uppercase hover:bg-[#111517] hover:text-white"
              >
                Reset Filters
              </button>
              <a
                href={SHOP_INFO.messengerUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#00C8C8] px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-[#0B1214] uppercase hover:bg-[#00AEAE]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Ask Lilian Abanto</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredParts.map((part) => {
              const inBasketQty = getBasketQty(part.id);
              const isSoldOut = part.availability === 'Sold Out';

              return (
                <article
                  key={part.id}
                  className={`flex flex-col border bg-white transition-shadow ${
                    isSoldOut
                      ? 'border-[#D6E2E5] opacity-85'
                      : 'border-[#CFDCE0] hover:shadow-[0_14px_30px_-18px_rgba(17,21,23,0.28)]'
                  }`}
                >
                  <div className="relative">
                    <PhotoFrame
                      image={part.image}
                      alt={part.name}
                      label={part.photoSlotLabel}
                      recommendedFile={part.recommendedFile}
                      aspectClass="aspect-[4/3] w-full"
                      theme="light"
                      className="border-0 border-b border-[#CFDCE0]"
                    />
                    {isSoldOut && (
                      <span className="absolute top-3 left-3 bg-[#111517] px-2.5 py-1 text-[11px] font-bold tracking-[0.08em] text-white uppercase">
                        Sold Out
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-[#48545A]">
                          {part.code}
                        </span>
                        <span
                          className={`border px-2 py-0.5 text-[11px] font-bold tracking-[0.05em] uppercase ${
                            part.availability === 'In Stock'
                              ? 'border-[#007A7A]/30 bg-[#00C8C8]/15 text-[#006666]'
                              : part.availability === 'Sold Out'
                                ? 'border-[#C93B2B]/35 bg-[#FDF2F2] text-[#8F1D14]'
                                : 'border-[#C6D5D9] bg-[#EFF4F5] text-[#48545A]'
                          }`}
                        >
                          {part.availability}
                        </span>
                      </div>

                      <h2 className="mt-3 text-lg font-bold leading-snug text-[#111517]">
                        {part.name}
                      </h2>

                      <p className="mt-1.5 text-sm text-[#48545A]">
                        Fits:{' '}
                        <span className="font-medium text-[#111517]">
                          {part.compatibility}
                        </span>
                      </p>

                      {part.notes && (
                        <p className="mt-2 text-xs leading-relaxed text-[#48545A]">
                          {part.notes}
                        </p>
                      )}

                      <div className="mt-4 flex items-center justify-between border-t border-[#EDF3F4] pt-3 text-sm">
                        <span className="text-xs font-semibold tracking-[0.04em] text-[#48545A] uppercase">
                          {part.condition}
                        </span>
                        <span className="tabular-spec font-bold text-[#007A7A]">
                          {part.priceLabel}
                        </span>
                      </div>
                    </div>

                    {/* Customer Actions */}
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        disabled={isSoldOut}
                        onClick={() => addToBasket(part)}
                        className={`inline-flex items-center justify-center gap-1.5 border px-3 py-2.5 text-xs font-bold tracking-[0.06em] uppercase transition-colors ${
                          isSoldOut
                            ? 'cursor-not-allowed border-[#D6E2E5] bg-[#F5F8F9] text-[#8A989E]'
                            : inBasketQty > 0
                              ? 'cursor-pointer border-[#007A7A] bg-[#00C8C8]/15 text-[#006666] hover:bg-[#00C8C8]/25'
                              : 'cursor-pointer border-[#111517] bg-white text-[#111517] hover:border-[#007A7A] hover:text-[#007A7A]'
                        }`}
                      >
                        {inBasketQty > 0 ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>In Basket ({inBasketQty})</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add to List</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleQuickInquire(part)}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 bg-[#111517] px-3 py-2.5 text-xs font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#00C8C8] hover:text-[#0B1214]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{isSoldOut ? 'Ask Restock' : 'Inquire Now'}</span>
                      </button>
                    </div>

                    {/* Owner Management Controls (Only in Owner Mode) */}
                    {ownerUnlocked && (
                      <div className="mt-4 border-t border-dashed border-[#B7C9CE] pt-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap gap-1">
                            {(['In Stock', 'Limited', 'Sold Out'] as const).map(
                              (status) => (
                                <button
                                  key={status}
                                  type="button"
                                  onClick={() =>
                                    handleQuickStatusChange(part, status)
                                  }
                                  className={`cursor-pointer border px-2 py-1 text-[10px] font-bold tracking-[0.04em] uppercase ${
                                    part.availability === status
                                      ? 'border-[#111517] bg-[#111517] text-white'
                                      : 'border-[#C6D5D9] bg-[#F8FAFB] text-[#48545A] hover:border-[#111517]'
                                  }`}
                                >
                                  {status}
                                </button>
                              )
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditPartEditor(part)}
                              className="inline-flex cursor-pointer items-center gap-1 border border-[#C6D5D9] bg-white px-2.5 py-1 text-[11px] font-bold text-[#111517] uppercase hover:border-[#007A7A] hover:text-[#007A7A]"
                            >
                              <Edit3 className="h-3 w-3" />
                              <span>Edit</span>
                            </button>

                            {confirmDeleteId === part.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleDeletePart(part)}
                                  className="cursor-pointer bg-[#C93B2B] px-2 py-1 text-[10px] font-bold text-white uppercase"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="cursor-pointer border border-[#C6D5D9] bg-white px-2 py-1 text-[10px] font-bold text-[#48545A] uppercase"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(part.id)}
                                aria-label={`Remove ${part.name}`}
                                className="inline-flex cursor-pointer items-center gap-1 border border-[#E5C5C1] bg-[#FDF2F2] px-2 py-1 text-[11px] font-bold text-[#8F1D14] uppercase hover:border-[#C93B2B]"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Buy & Sell Callout Strip */}
        <div className="mt-10 flex flex-col justify-between gap-4 border border-[#111517] bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display-auto text-sm text-[#111517] sm:text-base">
              WE ALSO BUY SURPLUS &amp; USABLE DIESEL PARTS
            </h2>
            <p className="mt-1 text-sm text-[#48545A]">
              Have spare CRDI injectors, injection pumps, or diesel fuel components to sell? Send photos to Lilian Abanto for a fast quote.
            </p>
          </div>
          <button
            type="button"
            onClick={onSellPartInquiry}
            className="shrink-0 cursor-pointer bg-[#00C8C8] px-5 py-3 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase transition-colors hover:bg-[#00AEAE]"
          >
            Offer Parts to Sell
          </button>
        </div>
      </section>

      {/* ================================================================= */}
      {/* CUSTOMER INQUIRY BASKET SLIDE-OVER DRAWER                         */}
      {/* ================================================================= */}
      {basketOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Parts Inquiry Basket"
        >
          <div
            aria-hidden="true"
            onClick={() => setBasketOpen(false)}
            className="fixed inset-0 bg-[#0B1012]/65 backdrop-blur-[2px]"
          />

          <aside className="relative z-10 flex h-full w-full max-w-[500px] flex-col border-l border-[#CFDCE0] bg-[#EFF4F5] text-[#111517] shadow-[-16px_0_48px_-12px_rgba(11,18,20,0.45)]">
            <div className="flex items-center justify-between border-b border-[#2A3033] bg-[#161616] px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-4 w-4 text-[#00C8C8]" />
                <h2 className="font-display-auto text-sm text-white">
                  INQUIRY BASKET ({totalBasketQty})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setBasketOpen(false)}
                aria-label="Close inquiry basket"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#333C40] bg-[#1F2224] text-[#D8E2E5] hover:border-[#00C8C8] hover:text-[#00C8C8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {basket.length === 0 ? (
                <div className="border border-[#CFDCE0] bg-white p-8 text-center">
                  <p className="text-sm font-bold text-[#111517]">
                    Your inquiry basket is empty
                  </p>
                  <p className="mt-1.5 text-sm text-[#48545A]">
                    Add one or more diesel parts from the shop to send an itemized order inquiry to Lilian Abanto.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Selected Items */}
                  <div className="space-y-2.5">
                    {basket.map(({ part, qty }) => (
                      <div
                        key={part.id}
                        className="flex items-start justify-between gap-3 border border-[#CFDCE0] bg-white p-3.5"
                      >
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] text-[#48545A]">
                            {part.code}
                          </p>
                          <p className="mt-0.5 text-sm font-bold text-[#111517]">
                            {part.name}
                          </p>
                          <p className="mt-0.5 text-xs font-semibold text-[#007A7A]">
                            {part.priceLabel}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateBasketQty(part.id, -1)}
                            aria-label={`Decrease quantity of ${part.name}`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center border border-[#C6D5D9] bg-[#F8FAFB] text-[#111517] hover:border-[#111517]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-spec w-6 text-center text-xs font-bold">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateBasketQty(part.id, 1)}
                            aria-label={`Increase quantity of ${part.name}`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center border border-[#C6D5D9] bg-[#F8FAFB] text-[#111517] hover:border-[#111517]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Optional Vehicle & Name */}
                  <div className="space-y-3 border border-[#CFDCE0] bg-white p-4">
                    <div>
                      <label
                        htmlFor="basket-vehicle"
                        className="block text-[11px] font-bold tracking-[0.06em] text-[#111517] uppercase"
                      >
                        Your Vehicle (Optional)
                      </label>
                      <input
                        id="basket-vehicle"
                        type="text"
                        value={buyerVehicle}
                        onChange={(e) => {
                          setBuyerVehicle(e.target.value);
                          setBasketCopied(false);
                        }}
                        placeholder="e.g., 2018 Toyota Hilux 2.4"
                        className="mt-1 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3 py-2 text-sm text-[#111517] focus:border-[#00C8C8] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="basket-name"
                        className="block text-[11px] font-bold tracking-[0.06em] text-[#111517] uppercase"
                      >
                        Your Name (Optional)
                      </label>
                      <input
                        id="basket-name"
                        type="text"
                        value={buyerName}
                        onChange={(e) => {
                          setBuyerName(e.target.value);
                          setBasketCopied(false);
                        }}
                        placeholder="Full name"
                        className="mt-1 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3 py-2 text-sm text-[#111517] focus:border-[#00C8C8] focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Message Preview */}
                  <div className="border border-[#CFDCE0] bg-white p-4">
                    <p className="text-[11px] font-bold tracking-[0.06em] text-[#48545A] uppercase">
                      Ready-to-Send Inquiry Message
                    </p>
                    <pre className="mt-2 overflow-x-auto border border-[#E4ECEE] bg-[#F8FAFB] p-3 font-mono text-xs whitespace-pre-wrap text-[#111517]">
                      {basketMsg}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {basket.length > 0 && (
              <div className="space-y-2.5 border-t border-[#CFDCE0] bg-white p-5">
                {basketCopied && (
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#007A7A]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Message copied! Paste it directly into Messenger below.</span>
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleCopyBasketMessage}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#00C8C8] px-4 py-3 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase hover:bg-[#00AEAE]"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy Itemized Inquiry</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={SHOP_INFO.messengerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#111517] px-3 py-2.5 text-xs font-bold tracking-[0.06em] text-white uppercase hover:bg-[#007A7A]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Open Messenger</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>

                  <a
                    href={smsHrefWithBody}
                    className="inline-flex items-center justify-center gap-1.5 border border-[#111517] bg-white px-3 py-2.5 text-xs font-bold tracking-[0.06em] text-[#111517] uppercase hover:border-[#007A7A] hover:text-[#007A7A]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Send via SMS</span>
                  </a>
                </div>

                <a
                  href={SHOP_INFO.phoneHref}
                  className="tabular-spec flex items-center justify-center gap-1.5 pt-1 text-xs font-bold text-[#007A7A] hover:text-[#111517]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Or Call {SHOP_INFO.phoneDisplay}</span>
                </a>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* ================================================================= */}
      {/* OWNER PIN MODAL                                                   */}
      {/* ================================================================= */}
      {pinModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Unlock Owner Mode"
        >
          <div
            aria-hidden="true"
            onClick={() => setPinModalOpen(false)}
            className="fixed inset-0 bg-[#0B1012]/65 backdrop-blur-[2px]"
          />
          <form
            onSubmit={handleUnlockSubmit}
            className="relative z-10 w-full max-w-sm border border-[#2A3033] bg-white p-6 shadow-[0_24px_48px_-16px_rgba(11,18,20,0.45)]"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display-auto text-sm text-[#111517]">
                UNLOCK OWNER MODE
              </h2>
              <button
                type="button"
                onClick={() => setPinModalOpen(false)}
                aria-label="Close PIN dialog"
                className="cursor-pointer p-1 text-[#48545A] hover:text-[#111517]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[#48545A]">
              Enter your shop owner PIN to add, edit, mark sold out, or remove parts from the shop.
            </p>

            <div className="mt-4">
              <label
                htmlFor="owner-pin-input"
                className="block text-[11px] font-bold tracking-[0.07em] text-[#111517] uppercase"
              >
                Owner PIN
              </label>
              <input
                id="owner-pin-input"
                type="password"
                inputMode="numeric"
                autoFocus
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError(null);
                }}
                placeholder="Enter your Owner PIN"
                className="tabular-spec mt-1.5 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3.5 py-2.5 text-sm text-[#111517] focus:border-[#00C8C8] focus:bg-white"
              />
            </div>

            {pinError && (
              <p
                role="alert"
                className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#8F1D14]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#C93B2B]" />
                <span>{pinError}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={verifyingPin}
              className="mt-5 w-full cursor-pointer bg-[#00C8C8] px-4 py-3 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase hover:bg-[#00AEAE] disabled:opacity-60"
            >
              {verifyingPin ? 'Verifying...' : 'Unlock Inventory Controls'}
            </button>
          </form>
        </div>
      )}

      {/* ================================================================= */}
      {/* OWNER ADD / EDIT PART SLIDE-OVER DRAWER                           */}
      {/* ================================================================= */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Edit Part' : 'Add New Part'}
        >
          <div
            aria-hidden="true"
            onClick={() => !saving && setEditorOpen(false)}
            className="fixed inset-0 bg-[#0B1012]/65 backdrop-blur-[2px]"
          />

          <form
            onSubmit={handleSavePart}
            className="relative z-10 flex h-full w-full max-w-[520px] flex-col border-l border-[#CFDCE0] bg-white text-[#111517] shadow-[-16px_0_48px_-12px_rgba(11,18,20,0.45)]"
          >
            <div className="flex items-center justify-between border-b border-[#2A3033] bg-[#161616] px-5 py-4 text-white">
              <h2 className="font-display-auto text-sm text-white">
                {editingId ? 'EDIT PART ITEM' : 'ADD NEW PART'}
              </h2>
              <button
                type="button"
                disabled={saving}
                onClick={() => setEditorOpen(false)}
                aria-label="Close part editor"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#333C40] bg-[#1F2224] text-[#D8E2E5] hover:border-[#00C8C8] hover:text-[#00C8C8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {/* Photo Upload + URL */}
              <div>
                <span className="block text-[11px] font-bold tracking-[0.07em] text-[#111517] uppercase">
                  Part Photo (Optional)
                </span>
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-20 w-28 shrink-0 overflow-hidden border border-[#CFDCE0] bg-[#EFF4F5]">
                    {draft.image ? (
                      <img
                        src={resolveAssetUrl(draft.image) ?? undefined}
                        alt="Preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[10px] font-semibold text-[#48545A] uppercase">
                        No Photo
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-2">
                    <label className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[#111517] bg-white px-3 py-2 text-xs font-bold tracking-[0.05em] text-[#111517] uppercase hover:border-[#007A7A] hover:text-[#007A7A]">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Upload from Phone / PC</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </label>

                    {draft.image && (
                      <button
                        type="button"
                        onClick={() => {
                          setUploadedBase64(null);
                          setDraft((prev) => ({ ...prev, image: null }));
                        }}
                        className="cursor-pointer text-left text-xs font-semibold text-[#8F1D14] hover:underline"
                      >
                        Remove photo
                      </button>
                    )}
                  </div>
                </div>

                <input
                  type="url"
                  value={
                    draft.image && !draft.image.startsWith('data:')
                      ? draft.image
                      : ''
                  }
                  onChange={(e) => {
                    setUploadedBase64(null);
                    setDraft((prev) => ({
                      ...prev,
                      image: e.target.value.trim() || null,
                    }));
                  }}
                  placeholder="Or paste an image URL (https://...)"
                  className="mt-2.5 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3 py-2 text-xs text-[#111517] placeholder:text-[#6B7A80] focus:border-[#00C8C8] focus:bg-white"
                />
              </div>

              {/* Part Name */}
              <div>
                <label
                  htmlFor="part-name-input"
                  className="block text-[11px] font-bold tracking-[0.07em] text-[#111517] uppercase"
                >
                  Part Name <span className="text-[#007A7A]">*</span>
                </label>
                <input
                  id="part-name-input"
                  type="text"
                  value={draft.name}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="e.g., Denso CRDI Fuel Injector Set (4pcs)"
                  className="mt-1.5 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3.5 py-2.5 text-sm text-[#111517] focus:border-[#00C8C8] focus:bg-white"
                />
              </div>

              {/* Part Code & Category */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="part-code-input"
                    className="block text-[11px] font-bold tracking-[0.07em] text-[#111517] uppercase"
                  >
                    Part Code
                  </label>
                  <input
                    id="part-code-input"
                    type="text"
                    value={draft.code}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, code: e.target.value }))
                    }
                    placeholder="e.g., CRDI-INJ-07"
                    className="mt-1.5 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3.5 py-2.5 font-mono text-sm text-[#111517] focus:border-[#00C8C8] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="part-category-select"
                    className="block text-[11px] font-bold tracking-[0.07em] text-[#111517] uppercase"
                  >
                    Category
                  </label>
                  <select
                    id="part-category-select"
                    value={draft.category}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        category: e.target.value as PartItem['category'],
                      }))
                    }
                    className="mt-1.5 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3.5 py-2.5 text-sm text-[#111517] focus:border-[#00C8C8] focus:bg-white"
                  >
                    {EDITABLE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Fits / Compatibility */}
              <div>
                <label
                  htmlFor="part-fits-input"
                  className="block text-[11px] font-bold tracking-[0.07em] text-[#111517] uppercase"
                >
                  Fits / Vehicle Compatibility <span className="text-[#007A7A]">*</span>
                </label>
                <input
                  id="part-fits-input"
                  type="text"
                  value={draft.compatibility}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      compatibility: e.target.value,
                    }))
                  }
                  placeholder="e.g., Toyota Hilux / Fortuner / Hiace (1KD / 2KD)"
                  className="mt-1.5 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3.5 py-2.5 text-sm text-[#111517] focus:border-[#00C8C8] focus:bg-white"
                />
              </div>

              {/* Price & Condition */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="part-price-input"
                    className="block text-[11px] font-bold tracking-[0.07em] text-[#111517] uppercase"
                  >
                    Price (₱ or Text)
                  </label>
                  <input
                    id="part-price-input"
                    type="text"
                    value={draft.priceLabel}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        priceLabel: e.target.value,
                      }))
                    }
                    placeholder="e.g., ₱8,500 or Message for Price"
                    className="tabular-spec mt-1.5 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3.5 py-2.5 text-sm text-[#111517] focus:border-[#00C8C8] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="part-condition-select"
                    className="block text-[11px] font-bold tracking-[0.07em] text-[#111517] uppercase"
                  >
                    Condition
                  </label>
                  <select
                    id="part-condition-select"
                    value={draft.condition}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        condition: e.target.value as PartItem['condition'],
                      }))
                    }
                    className="mt-1.5 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3.5 py-2.5 text-sm text-[#111517] focus:border-[#00C8C8] focus:bg-white"
                  >
                    {CONDITIONS.map((cond) => (
                      <option key={cond} value={cond}>
                        {cond}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Stock Status */}
              <div>
                <label
                  htmlFor="part-status-select"
                  className="block text-[11px] font-bold tracking-[0.07em] text-[#111517] uppercase"
                >
                  Stock Status
                </label>
                <select
                  id="part-status-select"
                  value={draft.availability}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      availability: e.target.value as PartItem['availability'],
                    }))
                  }
                  className="mt-1.5 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3.5 py-2.5 text-sm text-[#111517] focus:border-[#00C8C8] focus:bg-white"
                >
                  {AVAILABILITY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Optional Notes */}
              <div>
                <label
                  htmlFor="part-notes-input"
                  className="block text-[11px] font-bold tracking-[0.07em] text-[#111517] uppercase"
                >
                  Short Notes (Optional)
                </label>
                <textarea
                  id="part-notes-input"
                  rows={2}
                  value={draft.notes ?? ''}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  placeholder="e.g., Bench-tested with warranty, includes copper washers"
                  className="mt-1.5 w-full resize-y border border-[#C6D5D9] bg-[#F8FAFB] px-3.5 py-2.5 text-sm text-[#111517] focus:border-[#00C8C8] focus:bg-white"
                />
              </div>

              {editorError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 border border-[#C93B2B] bg-[#FDF2F2] p-3 text-xs font-semibold text-[#8F1D14]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C93B2B]" />
                  <span>{editorError}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 border-t border-[#CFDCE0] bg-[#F8FAFB] p-5">
              <button
                type="button"
                disabled={saving}
                onClick={() => setEditorOpen(false)}
                className="flex-1 cursor-pointer border border-[#C6D5D9] bg-white px-4 py-3 text-xs font-bold tracking-[0.07em] text-[#48545A] uppercase hover:border-[#111517] hover:text-[#111517]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 cursor-pointer bg-[#00C8C8] px-4 py-3 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase hover:bg-[#00AEAE] disabled:opacity-60"
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Save Changes'
                    : 'Add Part to Shop'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
