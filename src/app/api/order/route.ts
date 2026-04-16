import { NextResponse } from "next/server";
import { z } from "zod";
import { sendOrderToTelegram } from "@/lib/telegram";
import { generateOrderNumber } from "@/lib/utils";
import { Order, CartItem } from "@/types";

const orderApiSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(11),
  address: z.string().min(5),
  district: z.string().min(1),
  eventDate: z.string().min(1),
  eventTime: z.string().min(1),
  guestCount: z.number().min(1).max(200),
  eventType: z.enum(["birthday", "corporate", "wedding", "party", "other"]),
  comment: z.string().optional(),
  items: z
    .array(
      z.object({
        id: z.string(),
        type: z.enum(["product", "package"]),
        name: z.string(),
        price: z.number(),
        quantity: z.number().min(1),
        image: z.string(),
      })
    )
    .min(1, "Корзина пуста"),
  totalPrice: z.number().min(0),
  deliveryFee: z.number().min(0),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = orderApiSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Некорректные данные заказа" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const orderNumber = generateOrderNumber();

    const order: Order = {
      name: data.name,
      phone: data.phone,
      address: data.address,
      district: data.district,
      eventDate: data.eventDate,
      eventTime: data.eventTime,
      guestCount: data.guestCount,
      eventType: data.eventType,
      comment: data.comment || "",
      items: data.items as CartItem[],
      totalPrice: data.totalPrice,
      deliveryFee: data.deliveryFee,
      orderNumber,
      createdAt: new Date().toISOString(),
    };

    const telegramSent = await sendOrderToTelegram(order);

    if (!telegramSent) {
      console.error("Failed to send order to Telegram, but order is accepted");
    }

    return NextResponse.json({
      success: true,
      orderNumber,
    });
  } catch (error) {
    console.error("Order API error:", error);
    return NextResponse.json(
      { success: false, error: "Внутренняя ошибка сервера" },
      { status: 500 }
    );
  }
}
