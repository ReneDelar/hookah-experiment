"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle, Phone } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cart-store";
import { districts } from "@/data/districts";
import { siteConfig } from "@/data/site-config";
import { orderFormSchema, OrderFormSchema, eventTypeLabels } from "@/lib/validators";
import { sendOrderToTelegram } from "@/lib/telegram";
import { generateOrderNumber } from "@/lib/utils";
import type { Order, CartItem } from "@/types";

interface OrderFormProps {
  onDistrictChange: (district: string) => void;
}

export function OrderForm({ onDistrictChange }: OrderFormProps) {
  const items = useCartStore((s) => s.items);
  const getTotalPrice = useCartStore((s) => s.getTotalPrice);
  const clearCart = useCartStore((s) => s.clearCart);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<OrderFormSchema>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      comment: "",
    },
  });

  const watchDistrict = watch("district");
  if (watchDistrict) {
    onDistrictChange(watchDistrict);
  }

  const districtOptions = districts
    .filter((d) => d.available)
    .map((d) => ({
      value: d.id,
      label: `${d.name}${d.deliveryFee > 0 ? ` (+${d.deliveryFee} ₽)` : " (бесплатно)"}`,
    }));

  const eventTypeOptions = Object.entries(eventTypeLabels).map(
    ([value, label]) => ({ value, label })
  );

  const onSubmit = async (data: OrderFormSchema) => {
    setIsSubmitting(true);
    setError(null);

    const district = districts.find((d) => d.id === data.district);
    const deliveryFee = district?.deliveryFee || 0;

    try {
      const newOrderNumber = generateOrderNumber();
      const order: Order = {
        name: data.name,
        phone: data.phone,
        address: data.address,
        district: district?.name || data.district,
        eventDate: data.eventDate,
        eventTime: data.eventTime,
        guestCount: data.guestCount,
        eventType: data.eventType,
        comment: data.comment || "",
        items: items as CartItem[],
        totalPrice: getTotalPrice(),
        deliveryFee,
        orderNumber: newOrderNumber,
        createdAt: new Date().toISOString(),
      };

      await sendOrderToTelegram(order);
      setOrderNumber(newOrderNumber);
      clearCart();
    } catch {
      setError("Не удалось отправить заказ. Попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderNumber) {
    return (
      <div className="p-8 rounded-2xl bg-bg-secondary border border-accent/30 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center mb-4">
          <CheckCircle className="h-8 w-8 text-success" />
        </div>
        <h2 className="text-2xl font-bold text-text-primary">
          Заказ оформлен!
        </h2>
        <p className="mt-2 text-text-secondary">
          Номер вашего заказа:
        </p>
        <p className="text-xl font-bold text-accent mt-1">{orderNumber}</p>
        <p className="mt-4 text-sm text-text-muted">
          Мы свяжемся с вами для подтверждения заказа. Оплата наличными при
          получении.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 p-6 rounded-2xl bg-bg-secondary border border-border"
    >
      <h2 className="text-xl font-bold text-text-primary">
        Оформление заказа
      </h2>

      {/* Contact info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Ваше имя"
          placeholder="Иван"
          id="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="Телефон"
          placeholder="+7 (999) 123-45-67"
          id="phone"
          type="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />
      </div>

      {/* Delivery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Район доставки"
          id="district"
          options={districtOptions}
          placeholder="Выберите район"
          error={errors.district?.message}
          {...register("district")}
        />
        <Input
          label="Адрес доставки"
          placeholder="ул. Примерная, д. 1, кв. 10"
          id="address"
          error={errors.address?.message}
          {...register("address")}
        />
      </div>

      {/* Event info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Дата мероприятия"
          id="eventDate"
          type="date"
          error={errors.eventDate?.message}
          {...register("eventDate")}
        />
        <Input
          label="Время мероприятия"
          id="eventTime"
          type="time"
          error={errors.eventTime?.message}
          {...register("eventTime")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Тип мероприятия"
          id="eventType"
          options={eventTypeOptions}
          placeholder="Выберите тип"
          error={errors.eventType?.message}
          {...register("eventType")}
        />
        <Input
          label="Количество гостей"
          id="guestCount"
          type="number"
          placeholder="10"
          min={1}
          max={200}
          error={errors.guestCount?.message}
          {...register("guestCount", { valueAsNumber: true })}
        />
      </div>

      <Textarea
        label="Комментарий (необязательно)"
        id="comment"
        placeholder="Пожелания к заказу..."
        error={errors.comment?.message}
        {...register("comment")}
      />

      {error && (
        <div className="p-4 rounded-lg bg-error/10 border border-error/30">
          <p className="text-sm text-error">{error}</p>
          <p className="mt-1 text-xs text-text-muted">
            Или позвоните нам:{" "}
            <a href={`tel:${siteConfig.phone.replace(/[\s\(\)\-]/g, "")}`} className="text-accent">
              {siteConfig.phone}
            </a>
          </p>
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
            Оформляем заказ...
          </>
        ) : (
          <>
            <Phone className="h-5 w-5 mr-2" />
            Оформить заказ
          </>
        )}
      </Button>

      <p className="text-xs text-text-muted text-center">
        Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
      </p>
    </form>
  );
}
