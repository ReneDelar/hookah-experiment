import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  companyName: "HOOKAH CATERING",
  phone: "+7 (999) 123-45-67",
  email: "info@hookah-catering.ru",
  telegram: "https://t.me/hookah_catering",
  instagram: "https://instagram.com/hookah_catering",
  whatsapp: "https://wa.me/79991234567",
  address: "Москва",
  workingHours: "Ежедневно с 10:00 до 02:00",
};

export const navigation = [
  { name: "Главная", href: "/" },
  { name: "Каталог", href: "/catalog" },
  { name: "О нас", href: "/#about" },
  { name: "Галерея", href: "/#gallery" },
  { name: "Контакты", href: "/#contacts" },
];
