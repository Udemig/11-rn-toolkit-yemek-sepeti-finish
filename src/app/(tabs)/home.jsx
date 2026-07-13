import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import CategoryChip from "../../components/CategoryChip";
import Shortcut from "../../components/Shortcut";
import {
  fetchCategories,
  fetchRestaurants,
  setSelectedCategory,
} from "../../store/slices/restaurantSlice";

const Home = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { categories, categoriesLoading, selectedCategory, loading, error, restaurants } =
    useSelector((store) => store.restaurant);

  // bileşen ekrana basılınca api'dan verileri al
  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchRestaurants());
  }, []);

  // arama inputuna tıklanınca çalışır
  const handleSearchFocus = () => {
    router.push("/(tabs)/search");
  };

  // yeni kategoriye tıkalnınca çalışır
  const handleCategoryPress = (categoryName) => {
    const newCategory = categoryName === selectedCategory ? "Tümü" : categoryName;
    dispatch(setSelectedCategory(newCategory));
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="bg-primary px-4 pb-8 pt-14">
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center flex-1">
            <MaterialCommunityIcons name="map-marker-outline" size={26} color="#FFFFFF" />

            <View className="ml-2">
              <Text className="text-white">Mustafa Kemal Sokak 68</Text>
              <Text className="text-white/90 text-xs">İzmir İzmir 35510</Text>
            </View>
          </View>

          <TouchableOpacity>
            <MaterialCommunityIcons name="heart-outline" size={26} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Serach Input */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handleSearchFocus}
          className="bg-white rounded-full flex-row items-center px-4 py-3 mb-6 shadow-sm"
        >
          <MaterialCommunityIcons name="magnify" size={22} color="#6B6B6B" />
          <Text className="text-text-secondary ml-2 flex-1 font-medium">
            Restoran veya işletme arayın
          </Text>
        </TouchableOpacity>

        {/* Banner */}
        <View className="flex-row items-center justify-center">
          <View className="flex-1">
            <Text className="text-white font-extrabold text-2xl leading-tight">
              SEPET kuponuyla 200 TL indirimlisin!
            </Text>
            <TouchableOpacity className="flex-row items-center mt-2">
              <Text className="text-white font-medium mr-1">Sipariş Ver</Text>
              <MaterialCommunityIcons name="chevron-right-circle" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <Image
            source={require("../../../assets/images/hamburger.png")}
            style={{ width: 150, height: 100 }}
          />
        </View>
      </View>

      {/* Ana İçerik */}
      <View className="flex-1 bg-white rounded-t-[32px] -mt-6 overflow-hidden">
        <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
          {/* Kısayollar */}
          <View className="flex-row justify-between px-4 py-6 pb-4 border-b border-gray-100">
            <Shortcut icon="percent-circle" label="Fırsatlar" color="#EA004B" />
            <Shortcut icon="basket" label="Y-Maket" color="#EA004B" />
            <Shortcut icon="lipstick" label="Bakım ve Kozmetik" color="#EA004B" />
            <Shortcut icon="storefront" label="BİM" color="#EA004B" />
          </View>

          {/* Kategoriler */}
          <View className="py-4">
            <ScrollView
              showsHorizontalScrollIndicator={false}
              horizontal
              className="px-2"
              contentContainerStyle={{ paddingRight: 16 }}
            >
              {categoriesLoading ? (
                <View className="px-4 h-[77px]">
                  <Text className="text-text-secondary">Kategoriler yükleniyor...</Text>
                </View>
              ) : (
                categories.map((cat) => (
                  <CategoryChip
                    key={cat.id}
                    category={cat}
                    isSelected={selectedCategory === cat.name}
                    onPress={() => handleCategoryPress(cat.name)}
                  />
                ))
              )}
            </ScrollView>
          </View>

          {/* Yakınızdaki Restoranlar */}
          <View className="px-4 mt-2 mb-3 flex-row justify-between items-center">
            <Text className="text-xl font-bold text-text-primary">Yakınınızdaki Restoranlar</Text>
            <TouchableOpacity className="border border-gray-200 rounded-full p-1">
              <MaterialCommunityIcons name="chevron-right" size={20} color="#333" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default Home;
