type AccessibilityBlock = {
  enabled: boolean;
  voiceOver: boolean;
  zoom: boolean;
  dynamicType: boolean;
  subtitlesCaptioning: boolean;
};

type InformationBlock = {
  enabled: boolean;
  rows: Array<{ uid: number; key: string; value: string }>;
};

type WhatsNewBlock = {
  enabled: boolean;
  version: string;
  releaseDate: string;
  text: string;
};

export type NormalizableAppStore = {
  categoryPosition: string;
  size: string;
  currentVersion: string;
  whatsNew: WhatsNewBlock;
  accessibility: AccessibilityBlock;
  information: InformationBlock;
};

const DEFAULT_ACCESSIBILITY: AccessibilityBlock = {
  enabled: true,
  voiceOver: true,
  zoom: true,
  dynamicType: true,
  subtitlesCaptioning: true,
};

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value);

function readAccessibilityBlock(source: unknown): AccessibilityBlock | null {
  if (!isPlainObject(source)) return null;

  return {
    enabled: Boolean(source.enabled ?? DEFAULT_ACCESSIBILITY.enabled),
    voiceOver: Boolean(source.voiceOver ?? DEFAULT_ACCESSIBILITY.voiceOver),
    zoom: Boolean(source.zoom ?? DEFAULT_ACCESSIBILITY.zoom),
    dynamicType: Boolean(
      source.dynamicType ?? DEFAULT_ACCESSIBILITY.dynamicType,
    ),
    subtitlesCaptioning: Boolean(
      source.subtitlesCaptioning ?? DEFAULT_ACCESSIBILITY.subtitlesCaptioning,
    ),
  };
}

function normalizeAccessibility(
  raw: unknown,
  fallback: unknown,
): AccessibilityBlock {
  return (
    readAccessibilityBlock(raw) ??
    readAccessibilityBlock(fallback) ??
    DEFAULT_ACCESSIBILITY
  );
}

function normalizeInformation(
  raw: unknown,
  fallback: InformationBlock,
): InformationBlock {
  if (!isPlainObject(raw)) return fallback;

  const rows = Array.isArray(raw.rows)
    ? raw.rows.filter(isPlainObject).map((row, index) => ({
        uid: typeof row.uid === "number" ? row.uid : index,
        key: String(row.key ?? ""),
        value: String(row.value ?? ""),
      }))
    : fallback.rows;

  return {
    enabled: Boolean(raw.enabled ?? fallback.enabled),
    rows,
  };
}

function normalizeWhatsNew(
  raw: unknown,
  fallback: WhatsNewBlock,
): WhatsNewBlock {
  if (!isPlainObject(raw)) return fallback;

  return {
    enabled: Boolean(raw.enabled ?? fallback.enabled),
    version: String(raw.version ?? fallback.version),
    releaseDate: String(raw.releaseDate ?? fallback.releaseDate),
    text: String(raw.text ?? fallback.text),
  };
}

/** Backend expects `accessibility` as an object, not an array (legacy data may be wrong). */
export function normalizeAppStore<T extends NormalizableAppStore>(
  raw: unknown,
  fallback: T,
): T {
  if (!isPlainObject(raw)) {
    return {
      ...fallback,
      accessibility: normalizeAccessibility(fallback.accessibility, null),
    };
  }

  return {
    ...fallback,
    ...raw,
    categoryPosition: String(raw.categoryPosition ?? fallback.categoryPosition),
    size: String(raw.size ?? fallback.size),
    currentVersion: String(raw.currentVersion ?? fallback.currentVersion),
    whatsNew: normalizeWhatsNew(raw.whatsNew, fallback.whatsNew),
    accessibility: normalizeAccessibility(
      raw.accessibility,
      fallback.accessibility,
    ),
    information: normalizeInformation(raw.information, fallback.information),
  };
}
