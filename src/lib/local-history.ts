export interface LocalCareerMatch {
  position: number;
  name: string;
  matchPercent: number;
}

export interface LocalHistoryEntry {
  id: string;
  nama: string;
  karakter: string;
  mbtiCode: string;
  topCareers: LocalCareerMatch[];
  createdAt: string;
}

const STORAGE_KEY = "eduCornerHistory";
const MAX_ENTRIES = 50;

export function getLocalHistory(): LocalHistoryEntry[] {
  if (typeof window === "undefined" || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is LocalHistoryEntry =>
        item &&
        typeof item.id === "string" &&
        typeof item.nama === "string" &&
        typeof item.createdAt === "string" &&
        Array.isArray(item.topCareers)
    );
  } catch {
    return [];
  }
}

export function saveLocalHistory(
  entry: Omit<LocalHistoryEntry, "id">
): LocalHistoryEntry[] {
  if (typeof window === "undefined" || !window.localStorage) return [];
  try {
    const existing = getLocalHistory();
    const nextEntry: LocalHistoryEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    };
    const updated = [nextEntry, ...existing].slice(0, MAX_ENTRIES);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function clearLocalHistory(): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors (e.g. private browsing)
  }
}
