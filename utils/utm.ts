const STORAGE_KEY = 'medicube_tracking_params';

/** Parâmetros de atribuição capturados da URL e enviados à Fruitfy. */
export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

const EXTRA_KEYS = [
  'utm_id',
  'src',
  'sck',
  'xcod',
  'gclid',
  'fbclid',
  'ttclid',
  'msclkid',
  'click_id',
  'campaign_id',
  'adset_id',
  'ad_id',
] as const;

const ALL_KEYS = [...UTM_KEYS, ...EXTRA_KEYS] as const;

function readParamsFromSearch(search: string): Record<string, string> {
  const out: Record<string, string> = {};
  const qs = search.startsWith('?') ? search.slice(1) : search;
  if (!qs) return out;

  const params = new URLSearchParams(qs);
  for (const key of ALL_KEYS) {
    const value = params.get(key)?.trim();
    if (value) out[key] = value;
  }
  return out;
}

function readParamsFromLocation(): Record<string, string> {
  const fromSearch = readParamsFromSearch(window.location.search);
  const hash = window.location.hash || '';
  const qIndex = hash.indexOf('?');
  const fromHash = qIndex >= 0 ? readParamsFromSearch(hash.slice(qIndex + 1)) : {};
  return { ...fromSearch, ...fromHash };
}

export function getStoredTrackingParams(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, string>;
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<string, string> = {};
    for (const key of ALL_KEYS) {
      const value = parsed[key];
      if (typeof value === 'string' && value.trim()) out[key] = value.trim();
    }
    return out;
  } catch {
    return {};
  }
}

function saveTrackingParams(params: Record<string, string>) {
  if (!Object.keys(params).length) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(params));
  } catch {
    // storage cheio / privado — ignora
  }
}

/** Captura parâmetros da URL atual e mescla com o que já estava salvo. */
export function captureAndPersistTrackingParams(): Record<string, string> {
  const fromUrl = readParamsFromLocation();
  const stored = getStoredTrackingParams();
  const merged = { ...stored, ...fromUrl };
  saveTrackingParams(merged);
  return merged;
}

/** Objeto `utm` no formato esperado pela Fruitfy. */
export function getFruitfyUtmParams(): Record<string, string> | undefined {
  const all = captureAndPersistTrackingParams();
  const utm: Record<string, string> = {};

  for (const key of UTM_KEYS) {
    if (all[key]) utm[key] = all[key];
  }

  // Fallbacks comuns de afiliados/UTMify quando os utm_* clássicos não vieram
  if (!utm.utm_source && all.src) utm.utm_source = all.src;
  if (!utm.utm_campaign && all.sck) utm.utm_campaign = all.sck;
  if (!utm.utm_content && all.xcod) utm.utm_content = all.xcod;

  return Object.keys(utm).length ? utm : undefined;
}

/** Monta a query string com os parâmetros persistidos (para manter na URL). */
export function buildTrackingSearch(currentSearch = ''): string {
  const stored = getStoredTrackingParams();
  if (!Object.keys(stored).length) return currentSearch;

  const params = new URLSearchParams(
    currentSearch.startsWith('?') ? currentSearch.slice(1) : currentSearch
  );

  let changed = false;
  for (const [key, value] of Object.entries(stored)) {
    if (!params.get(key)) {
      params.set(key, value);
      changed = true;
    }
  }

  if (!changed && currentSearch) return currentSearch.startsWith('?') ? currentSearch : `?${currentSearch}`;
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}
