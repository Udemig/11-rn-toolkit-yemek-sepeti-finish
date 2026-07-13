import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router/js-tabs";

export default function TabLayout() {

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#EA004B",
        tabBarInactiveTintColor: "#6B6B6B",
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth:1,
          borderTopColor:"#E8E8E8",
          height:80,
          paddingTop:10
        },
        tabBarLabelStyle:{
          fontSize:12,
          fontWeight:500
        }
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Yemek",
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="silverware-fork-knife" size={24} color={color}/>
          ),
        }}
      />

      <Tabs.Screen
        name="stores"
        options={{
          title: "Marketler",
          tabBarIcon: ({ color }) => (
          <MaterialCommunityIcons name="magnify" size={24} color={color}/>
          ),
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          title: "Ara",
          tabBarIcon: ({ color }) => (
          <MaterialCommunityIcons name="magnify" size={24} color={color}/>
          ),
        }}
      />

      <Tabs.Screen
        name="carts"
        options={{
          title: "Sepetler",
          tabBarIcon: ({ color }) => (
          <MaterialCommunityIcons name="basket-outline" size={24} color={color}/>
          ),
        }}
      />

      <Tabs.Screen
        name="account"
        options={{
          title: "Hesabım",
          tabBarIcon: ({ color }) => (
          <MaterialCommunityIcons name="account-outline" size={24} color={color}/>
          ),
        }}
      />
    </Tabs>
  );
}
