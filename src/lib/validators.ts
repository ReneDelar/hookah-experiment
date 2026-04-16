import { z } from "zod";

export const orderFormSchema = z.object({
  name: z
    .string()
    .min(2, "Имя должно содержать минимум 2 символа")
    .max(50, "Имя слишком длинное"),
  phone: z
    .string()
    .min(11, "Введите корректный номер телефона")
    .regex(/^[\d\s\+\-\(\)]+$/, "Некорректный формат телефона"),
  address: z
    .string()
    .min(5, "Укажите адрес доставки")
    .max(200, "Адрес слишком длинный"),
  district: z.string().min(1, "Выберите район доставки"),
  eventDate: z.string().min(1, "Укажите дату мероприятия"),
  eventTime: z.string().min(1, "Укажите время мероприятия"),
  guestCount: z
    .number({ error: "Укажите количество гостей" })
    .min(1, "Минимум 1 гость")
    .max(200, "Максимум 200 гостей"),
  eventType: z.enum(["birthday", "corporate", "wedding", "party", "other"], {
    error: "Выберите тип мероприятия",
  }),
  comment: z.string().max(500, "Комментарий слишком длинный").optional(),
});

export type OrderFormSchema = z.infer<typeof orderFormSchema>;

export const eventTypeLabels: Record<string, string> = {
  birthday: "День рождения",
  corporate: "Корпоратив",
  wedding: "Свадьба",
  party: "Вечеринка",
  other: "Другое",
};
