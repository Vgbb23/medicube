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

export default async function handler(
  req: { method?: string; query?: { orderId?: string } },
  res: { status: (code: number) => { json: (data: unknown) => void } }
) {
  if (req.method !== 'GET') {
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
    const orderId = decodeURIComponent(String(req.query?.orderId || ''));
    if (!orderId) {
      return res.status(400).json({ success: false, message: 'orderId obrigatório' });
    }

    const response = await fetch(`${apiBase()}/api/order/${orderId}`, {
      method: 'GET',
      headers: fruitfyHeaders(),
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
