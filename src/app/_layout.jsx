import { Stack } from "expo-router";
import "react-native-reanimated";
import { Provider } from "react-redux";
import "../global.css";
import store from "../store/store";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </Provider>
  );
}
