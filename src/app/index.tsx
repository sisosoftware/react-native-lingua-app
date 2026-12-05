import { Link } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <Text className="h1 text-center text-lingua-purple">Lingua</Text>
      <Link href="/onboarding" asChild>
        <TouchableOpacity
          activeOpacity={0.85}
          className="mt-6 rounded-2xl bg-lingua-deep-purple px-6 py-3.5"
        >
          <Text className="font-poppins-semibold text-[16px] text-white">
            Go to Onboarding
          </Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}