export interface FruitfyPixCharge {
  orderId: string;
  status: string;
  amount: number;
  qrcode: string;
  qrcode_text: string;
  expiresAt?: string;
}

export interface FruitfyOrderStatus {
  orderId: string;
  status: string;
  paid: boolean;
}

type ApiEnvelope<T> = {
  success?: boolean;
  message?: string;
  data?: T;
  errors?: unknown;
};

function pickPixPayload(data: Record<string, unknown> | undefined) {
  if (!data) return null;

  const pix = (data.pix || {}) as Record<string, unknown>;
  const orderId = String(data.order_id || data.uuid || data.id || '');
  const code = String(pix.code || pix.copy_paste || pix.qrcode_text || data.qrcode_text || '');
  const qrcode = String(
    pix.qr_code_base64 ||
      pix.qr_code ||
      pix.qrcode ||
      (code
        ? `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(code)}`
        : '')
  );

  if (!orderId || !code || !qrcode) return null;

  return {
    orderId,
    status: String(data.status || 'waiting_payment'),
    amount: Number(data.amount || 0),
    qrcode,
    qrcode_text: code,
    expiresAt: pix.expires_at ? String(pix.expires_at) : undefined,
  } satisfies FruitfyPixCharge;
}

export async function createPixCharge(input: {
  name: string;
  email: string;
  phone: string;
  cpf: string;
  amountCents: number;
  utm?: Record<string, string>;
}): Promise<FruitfyPixCharge> {
  const response = await fetch('/api/fruitfy/pix/charge', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(input),
  });

  const json = (await response.json().catch(() => null)) as ApiEnvelope<Record<string, unknown>> | null;

  if (!response.ok || !json?.success) {
    throw new Error(json?.message || 'Não foi possível gerar o PIX. Tente novamente.');
  }

  const mapped = pickPixPayload(json.data);
  if (!mapped) {
    throw new Error('Cobrança criada, mas a resposta do PIX veio incompleta.');
  }

  return mapped;
}

export async function getOrderStatus(orderId: string): Promise<FruitfyOrderStatus> {
  const response = await fetch(`/api/fruitfy/order/${encodeURIComponent(orderId)}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  const json = (await response.json().catch(() => null)) as ApiEnvelope<Record<string, unknown>> | null;

  if (!response.ok) {
    throw new Error(json?.message || 'Não foi possível consultar o pedido.');
  }

  const data = json?.data || {};
  const status = String(data.status || '').toLowerCase();

  return {
    orderId: String(data.uuid || data.id || orderId),
    status,
    paid: status === 'paid',
  };
}
