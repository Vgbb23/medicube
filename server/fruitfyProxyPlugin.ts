import type { Plugin } from 'vite';
import type { IncomingMessage, ServerResponse } from 'http';

type Next = () => void;

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, data: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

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

async function handleFruitfy(
  req: IncomingMessage,
  res: ServerResponse,
  next: Next
) {
  if (!req.url?.startsWith('/api/fruitfy')) {
    next();
    return;
  }

  const token = process.env.FRUITFY_API_TOKEN;
  const storeId = process.env.FRUITFY_STORE_ID;
  const productId = process.env.FRUITFY_PRODUCT_ID;

  if (!token || !storeId || !productId) {
    sendJson(res, 500, {
      success: false,
      message: 'Fruitfy não configurada. Defina FRUITFY_API_TOKEN, FRUITFY_STORE_ID e FRUITFY_PRODUCT_ID no .env',
    });
    return;
  }

  try {
    const url = new URL(req.url, 'http://localhost');

    if (req.method === 'POST' && url.pathname === '/api/fruitfy/pix/charge') {
      const raw = await readBody(req);
      const body = JSON.parse(raw || '{}') as {
        name?: string;
        email?: string;
        phone?: string;
        cpf?: string;
        amountCents?: number;
        utm?: Record<string, string>;
      };

      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim();
      const phone = normalizePhone(body.phone || '');
      const cpf = onlyDigits(body.cpf || '');
      const amountCents = Math.round(Number(body.amountCents));

      if (!name || !email || phone.length < 12 || cpf.length !== 11 || !Number.isFinite(amountCents) || amountCents < 1) {
        sendJson(res, 422, {
          success: false,
          message: 'Dados inválidos para gerar o PIX. Confira nome, e-mail, telefone, CPF e valor.',
        });
        return;
      }

      const payload: Record<string, unknown> = {
        name,
        email,
        phone,
        cpf,
        items: [
          {
            id: productId,
            value: amountCents,
            quantity: 1,
          },
        ],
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

      sendJson(res, response.status, data);
      return;
    }

    const orderMatch = url.pathname.match(/^\/api\/fruitfy\/order\/([^/]+)$/);
    if (req.method === 'GET' && orderMatch) {
      const orderId = decodeURIComponent(orderMatch[1]);
      const response = await fetch(`${apiBase()}/api/order/${orderId}`, {
        method: 'GET',
        headers: fruitfyHeaders(),
      });

      const data = await response.json().catch(() => ({
        success: false,
        message: 'Resposta inválida da Fruitfy',
      }));

      sendJson(res, response.status, data);
      return;
    }

    sendJson(res, 404, { success: false, message: 'Rota não encontrada' });
  } catch (error) {
    sendJson(res, 500, {
      success: false,
      message: error instanceof Error ? error.message : 'Erro interno ao falar com a Fruitfy',
    });
  }
}

export function fruitfyProxyPlugin(): Plugin {
  return {
    name: 'fruitfy-proxy',
    configureServer(server) {
      server.middlewares.use(handleFruitfy);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleFruitfy);
    },
  };
}
