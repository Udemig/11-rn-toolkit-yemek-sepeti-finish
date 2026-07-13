import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

const Shortcut = ({ icon, label, color }) => {
  return (
    <TouchableOpacity className="items-center w-[22%]">
      <View className="bg-white rounded-full p-2 mb-1">
        <MaterialCommunityIcons name={icon} size={32} color={color} />
      </View>
      <Text className="text-[10px] text-center font-medium text-text-primary" numberOfLines={2}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default Shortcut;
