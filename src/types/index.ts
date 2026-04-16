export type CategorySlug =
  | "hookahs"
  | "tobaccos"
  | "accessories"
  | "packages";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: CategorySlug;
  image: string;
  images: string[];
  inStock: boolean;
  tags: string[];
}

export interface PackageItem {
  name: string;
  quantity: number;
  unit: string;
}

export interface CateringPackage {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  pricePerGuest: number;
  minGuests: number;
  maxGuests: number;
  category: "packages";
  image: string;
  images: string[];
  inStock: boolean;
  tags: string[];
  includes: PackageItem[];
  features: string[];
}

export type CatalogItem = Product | CateringPackage;

export interface CartItem {
  id: string;
  type: "product" | "package";
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export type EventType =
  | "birthday"
  | "corporate"
  | "wedding"
  | "party"
  | "other";

export interface DeliveryDistrict {
  id: string;
  name: string;
  deliveryFee: number;
  available: boolean;
}

export interface OrderFormData {
  name: string;
  phone: string;
  address: string;
  district: string;
  eventDate: string;
  eventTime: string;
  guestCount: number;
  eventType: EventType;
  comment: string;
}

export interface Order extends OrderFormData {
  items: CartItem[];
  totalPrice: number;
  deliveryFee: number;
  orderNumber: string;
  createdAt: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  eventType?: string;
}

export interface SiteConfig {
  companyName: string;
  phone: string;
  email: string;
  telegram: string;
  instagram: string;
  whatsapp: string;
  address: string;
  workingHours: string;
}
