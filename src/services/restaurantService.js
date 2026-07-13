import Constants from "expo-constants";
import { Platform } from "react-native";

// api url'i
let BASE_URL = "http://localhost:3001";

// kullanıcının local ip adresine eriş
const debuggerHost = Constants.expoConfig?.hostUri; // "192.168.1.105:8081"

if (debuggerHost) {
  // ip adresinden port harici kısmı al
  const localIp = debuggerHost.split(":")[0];
  BASE_URL = `http://${localIp}:3001`;
} else if ((Platform.OS = "android")) {
  // android için varsayılan
  BASE_URL = "http://10.0.2.2:3001";
} else if ((Platform.OS = "web")) {
  // fiziksel cihazlar için
  BASE_URL = "http://192.168.1.105:3001";
}

export const getRestaurants = async () => {
  // api'a istek at
  const res = await fetch(`${BASE_URL}/restaurants`);

  // olumsuz yanıt gelirse hata fırlat
  if (!res.ok) throw new Error("Restoran verileri alınamadı");

  // olumlu yanıt gelirse json formatından js formatına çevir
  return await res.json();
};

export const getCategories = async () => {
  const res = await fetch(`${BASE_URL}/categories`);

  if (!res.ok) throw new Error("Kategori verileri alınamadı");

  return await res.json();
};
