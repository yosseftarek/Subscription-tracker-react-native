import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <View className="flex-row gap-2">
        <Link
          href={"/(auth)/Sign-in"}
          className="bg-primary p-4 mt-4 text-white rounded-2xl"
        >
          Signin
        </Link>
        <Link
          href={"/(auth)/Sign-up"}
          className="bg-primary p-4 mt-4 text-white rounded-2xl"
        >
          Signup
        </Link>
        <Link
          href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }}
          className="bg-primary p-4 mt-4 text-white rounded-2xl"
        >
          subscriptions
        </Link>
      </View>
    </View>
  );
}
