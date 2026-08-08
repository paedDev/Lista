import { Image } from "expo-image";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-red-200">
      <Text className="text-2xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
    </View>
  );
}
