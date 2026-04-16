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
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.error("Telegram credentials not configured");
    return false;
  }

  const message = formatOrderMessage(order);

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
    const error = await response.text();
    console.error("Telegram API error:", error);
    return false;
  }

  return true;
}
