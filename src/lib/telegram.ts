import { Order } from "@/types";
import { eventTypeLabels } from "./validators";

function formatOrderMessage(order: Order): string {
  const itemsList = order.items
    .map(
      (item) =>
        `  • ${item.name} × ${item.quantity} — ${new Intl.NumberFormat("ru-RU").format(item.price * item.quantity)} ₽`
    )
    .join("\n");

  const eventLabel = eventTypeLabels[order.eventType] || order.eventType;

  return `🆕 *Новый заказ ${order.orderNumber}*

👤 *Клиент:* ${order.name}
📞 *Телефон:* ${order.phone}

📍 *Доставка:*
  Район: ${order.district}
  Адрес: ${order.address}

📅 *Мероприятие:*
  Дата: ${order.eventDate}
  Время: ${order.eventTime}
  Тип: ${eventLabel}
  Гостей: ${order.guestCount}

🛒 *Заказ:*
${itemsList}

💰 *Товары:* ${new Intl.NumberFormat("ru-RU").format(order.totalPrice)} ₽
🚚 *Доставка:* ${order.deliveryFee === 0 ? "Бесплатно" : new Intl.NumberFormat("ru-RU").format(order.deliveryFee) + " ₽"}
💵 *Итого:* ${new Intl.NumberFormat("ru-RU").format(order.totalPrice + order.deliveryFee)} ₽
💳 *Оплата:* Наличными при получении

${order.comment ? `💬 *Комментарий:* ${order.comment}` : ""}

🕐 ${new Date(order.createdAt).toLocaleString("ru-RU")}`;
}

export async function sendOrderToTelegram(order: Order): Promise<boolean> {
  const botToken = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN;
  const chatId = process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.warn("Telegram credentials not configured — order accepted without notification");
    return true;
  }

  const message = formatOrderMessage(order);

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "Markdown",
        }),
      }
    );

    if (!response.ok) {
      console.error("Telegram API error:", await response.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("Telegram fetch failed:", err);
    return false;
  }
}
