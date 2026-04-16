import { DeliveryDistrict } from "@/types";

export const districts: DeliveryDistrict[] = [
  { id: "center", name: "Центральный", deliveryFee: 0, available: true },
  { id: "north", name: "Северный", deliveryFee: 500, available: true },
  { id: "south", name: "Южный", deliveryFee: 500, available: true },
  { id: "east", name: "Восточный", deliveryFee: 500, available: true },
  { id: "west", name: "Западный", deliveryFee: 500, available: true },
  { id: "northeast", name: "Северо-Восточный", deliveryFee: 700, available: true },
  { id: "northwest", name: "Северо-Западный", deliveryFee: 700, available: true },
  { id: "southeast", name: "Юго-Восточный", deliveryFee: 700, available: true },
  { id: "southwest", name: "Юго-Западный", deliveryFee: 700, available: true },
  { id: "suburb", name: "За МКАД (до 20 км)", deliveryFee: 1500, available: true },
];
