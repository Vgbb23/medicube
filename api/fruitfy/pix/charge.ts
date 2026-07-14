type PixChargeBody = {
  name?: string;
  email?: string;
  phone?: string;
  cpf?: string;
  amountCents?: number;
  utm?: Record<string, string>;
};

function onlyDigits(value: string): string {
  return String(value || '').replace(/\D/g, '');
}

function normalizePhone(phone: string): string {
  let digits = onlyDigits(phone);
  if (digits.length >= 10 && digits.length <= 11) {
    digits = `55${digits}`;
  }
  return digits;
}

function fruitfyHeaders() {
  return {
    Authorization: `Bearer ${process.env.FRUITFY_API_TOKEN}`,
    'Store-Id': process.env.FRUITFY_STORE_ID || '',
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'Accept-Language': 'pt_BR',
  };
}

function apiBase() {
  return (process.env.FRUITFY_API_BASE || 'https://api.fruitfy.io').replace(/\/$/, '');
}

export default async function handler(req: { method?: string; body?: PixChargeBody }, res: {
  status: (code: number) => { json: (data: unknown) => void };
}) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const token = process.env.FRUITFY_API_TOKEN;
  const storeId = process.env.FRUITFY_STORE_ID;
  const productId = process.env.FRUITFY_PRODUCT_ID;

  if (!token || !storeId || !productId) {
    return res.status(500).json({
      success: false,
      message: 'Fruitfy não configurada. Defina FRUITFY_API_TOKEN, FRUITFY_STORE_ID e FRUITFY_PRODUCT_ID',
    });
  }

  try {
    const body = (req.body || {}) as PixChargeBody;
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const phone = normalizePhone(body.phone || '');
    const cpf = onlyDigits(body.cpf || '');
    const amountCents = Math.round(Number(body.amountCents));

    if (!name || !email || phone.length < 12 || cpf.length !== 11 || !Number.isFinite(amountCents) || amountCents < 1) {
      return res.status(422).json({
        success: false,
        message: 'Dados inválidos para gerar o PIX. Confira nome, e-mail, telefone, CPF e valor.',
      });
    }

    const payload: Record<string, unknown> = {
      name,
      email,
      phone,
      cpf,
      items: [{ id: productId, value: amountCents, quantity: 1 }],
    };

    if (body.utm && typeof body.utm === 'object') {
      const utm: Record<string, string> = {};
      for (const [key, value] of Object.entries(body.utm)) {
        if (typeof value === 'string' && value.trim()) {
          utm[key.trim()] = value.trim();
        }
      }
      if (Object.keys(utm).length) {
        payload.utm = utm;
      }
    }

    const response = await fetch(`${apiBase()}/api/pix/charge`, {
      method: 'POST',
      headers: fruitfyHeaders(),
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({
      success: false,
      message: 'Resposta inválida da Fruitfy',
    }));

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Erro interno ao falar com a Fruitfy',
    });
  }
}
