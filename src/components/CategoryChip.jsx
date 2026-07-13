import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

const CategoryChip = ({ category, isSelected, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`items-center justify-center w-[72px] mx-1.5 ${isSelected ? "opacity-100" : "opacity-80"}`}
    >
      <View
        className={`w-16 h-16 rounded-2xl items-center justify-center shadow-sm border ${isSelected ? "bg-primary border-primary" : "bg-white border-gray-100"}`}
      >
        <MaterialCommunityIcons
          name={category.icon}
          size={32}
          color={isSelected ? "#FFFFFF" : "#333333"}
        />
      </View>

      <Text
        className={`mt-2 text-xs text-center ${isSelected ? "font-bold text-primary" : "font-medium text-text-secondary"}`}
        numberOfLines={2}
      >
        {category.name}
      </Text>
    </TouchableOpacity>
  );
};

export default CategoryChip;
