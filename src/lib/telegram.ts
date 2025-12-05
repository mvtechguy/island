const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_ADMIN_CHAT_ID = process.env.TELEGRAM_ADMIN_CHAT_ID;

interface TelegramResponse {
  ok: boolean;
  result?: unknown;
  description?: string;
}

async function sendTelegramRequest(
  method: string,
  params: Record<string, unknown>
): Promise<TelegramResponse> {
  if (!TELEGRAM_BOT_TOKEN) {
    console.warn('Telegram bot token not configured');
    return { ok: false, description: 'Bot token not configured' };
  }

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/${method}`;
  
  let retries = 3;
  while (retries > 0) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      
      const data = await response.json();
      if (data.ok) return data;
      
      console.error('Telegram API error:', data.description);
      retries--;
      
      if (retries > 0) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    } catch (error) {
      console.error('Telegram request failed:', error);
      retries--;
      
      if (retries > 0) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }
  }
  
  return { ok: false, description: 'Failed after retries' };
}

export async function sendMessage(
  chatId: string,
  text: string,
  parseMode: 'HTML' | 'Markdown' = 'HTML'
): Promise<boolean> {
  const result = await sendTelegramRequest('sendMessage', {
    chat_id: chatId,
    text,
    parse_mode: parseMode,
  });
  return result.ok;
}

export async function sendPhoto(
  chatId: string,
  photoUrl: string,
  caption?: string
): Promise<boolean> {
  const result = await sendTelegramRequest('sendPhoto', {
    chat_id: chatId,
    photo: photoUrl,
    caption,
    parse_mode: 'HTML',
  });
  return result.ok;
}

export async function sendAdminNotification(text: string): Promise<boolean> {
  if (!TELEGRAM_ADMIN_CHAT_ID) {
    console.warn('Admin chat ID not configured');
    return false;
  }
  return sendMessage(TELEGRAM_ADMIN_CHAT_ID, text);
}

export async function sendNewOrderNotification(order: {
  id: string;
  orderNumber: string;
  customerName: string;
  itemCount: number;
  total: number | string;
  island: string;
  atoll: string;
}): Promise<boolean> {
  const message = `
📦 <b>New Order Received</b>

Order ID: <code>${order.orderNumber}</code>
Customer: ${order.customerName}
Items: ${order.itemCount}
Total: ${order.total} MVR
Location: ${order.island}, ${order.atoll}
Status: <b>Pending Review</b>

<a href="${process.env.NEXT_PUBLIC_APP_URL}/admin/orders/${order.id}">View Order</a>
`.trim();

  return sendAdminNotification(message);
}

export async function sendOrderStatusNotification(order: {
  orderNumber: string;
  customerName: string;
  status: string;
  statusLabel: string;
}): Promise<boolean> {
  const message = `
🔄 <b>Order Status Updated</b>

Order ID: <code>${order.orderNumber}</code>
Customer: ${order.customerName}
New Status: <b>${order.statusLabel}</b>
`.trim();

  return sendAdminNotification(message);
}

export async function testTelegramConnection(): Promise<{
  success: boolean;
  message: string;
}> {
  if (!TELEGRAM_BOT_TOKEN) {
    return { success: false, message: 'Bot token not configured' };
  }

  const result = await sendTelegramRequest('getMe', {});
  
  if (result.ok) {
    return { success: true, message: 'Connection successful' };
  }
  
  return { success: false, message: result.description || 'Connection failed' };
}
