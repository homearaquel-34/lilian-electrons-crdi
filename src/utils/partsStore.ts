import {
  PARTS_FOR_SALE,
  SHOP_SYNC_CONFIG,
  type PartItem,
} from '../data/siteData';

const LOCAL_STORAGE_KEY = 'lilian_crdi_parts_inventory_v1';

export type SyncMode = 'cloud' | 'local';

export interface SaveResult {
  ok: boolean;
  mode: SyncMode;
  error?: string;
}

export function isCloudSyncConfigured(): boolean {
  return Boolean(SHOP_SYNC_CONFIG.appsScriptUrl.trim());
}

export function readLocalParts(): PartItem[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return PARTS_FOR_SALE;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed as PartItem[];
  } catch {
    // Fallback to default seed parts
  }
  return PARTS_FOR_SALE;
}

export function writeLocalParts(parts: PartItem[]): void {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(parts));
  } catch {
    // Storage quota exceeded — caller handles gracefully
  }
}

export async function loadPartsInventory(): Promise<{
  parts: PartItem[];
  mode: SyncMode;
  error?: string;
}> {
  if (!isCloudSyncConfigured()) {
    return { parts: readLocalParts(), mode: 'local' };
  }

  try {
    const res = await fetch(SHOP_SYNC_CONFIG.appsScriptUrl, {
      method: 'GET',
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data.parts)) {
      const normalized = (data.parts as PartItem[]).map((item) => ({
        ...item,
        image: item.image || null,
        photoSlotLabel: item.photoSlotLabel || `PART PHOTO — ${item.name.toUpperCase()}`,
        recommendedFile: item.recommendedFile || `public/images/parts/${item.id}.jpg`,
      }));
      writeLocalParts(normalized);
      return { parts: normalized, mode: 'cloud' };
    }
    throw new Error('Unexpected response format from Google Sheets');
  } catch (err) {
    return {
      parts: readLocalParts(),
      mode: 'local',
      error: err instanceof Error ? err.message : 'Unable to reach Google Sheets',
    };
  }
}

export async function verifyOwnerPin(
  pin: string
): Promise<{ ok: boolean; error?: string }> {
  if (!isCloudSyncConfigured()) {
    return pin === SHOP_SYNC_CONFIG.ownerPin
      ? { ok: true }
      : { ok: false, error: 'Incorrect PIN. Please try again.' };
  }

  try {
    const res = await fetch(SHOP_SYNC_CONFIG.appsScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'verify', pin }),
    });
    const data = await res.json();
    if (!data.ok) {
      return { ok: false, error: data.error || 'Incorrect PIN. Please try again.' };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to verify PIN with Google Sheets.',
    };
  }
}

export async function upsertPartCloud(
  part: PartItem,
  pin: string,
  newPhotoBase64?: string | null
): Promise<{ ok: boolean; imageUrl?: string | null; error?: string }> {
  if (!isCloudSyncConfigured()) {
    return { ok: true, imageUrl: part.image };
  }

  try {
    const res = await fetch(SHOP_SYNC_CONFIG.appsScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'upsert',
        pin,
        part,
        photoBase64: newPhotoBase64 || null,
      }),
    });
    const data = await res.json();
    if (!data.ok) {
      return { ok: false, error: data.error || 'Failed to save part to Google Sheets' };
    }
    return { ok: true, imageUrl: data.imageUrl ?? part.image };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error saving to Google Sheets',
    };
  }
}

export async function deletePartCloud(
  partId: string,
  pin: string
): Promise<{ ok: boolean; error?: string }> {
  if (!isCloudSyncConfigured()) {
    return { ok: true };
  }

  try {
    const res = await fetch(SHOP_SYNC_CONFIG.appsScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'delete',
        pin,
        id: partId,
      }),
    });
    const data = await res.json();
    if (!data.ok) {
      return { ok: false, error: data.error || 'Failed to delete part from Google Sheets' };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error deleting from Google Sheets',
    };
  }
}

/**
 * Compresses an uploaded image file in-browser via Canvas so it loads fast on mobile
 * and fits comfortably in localStorage or Google Drive uploads.
 */
export function compressImageFile(
  file: File,
  maxWidth = 900,
  quality = 0.78
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Selected file is not a valid image.'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas compression unavailable in this browser.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
