import { Text, TouchableOpacity, View } from "react-native";
import { SymbolView } from "expo-symbols";

interface SocialAuthButtonsProps {
  onPressProvider?: (provider: "google" | "facebook" | "apple") => void;
}

export function SocialAuthButtons({ onPressProvider }: SocialAuthButtonsProps) {
  return (
    <View>
      {/* Divider */}
      <View className="my-5 flex-row items-center gap-3">
        <View className="h-[1px] flex-1 bg-border" />
        <Text className="font-poppins text-[13px] text-text-secondary">
          or continue with
        </Text>
        <View className="h-[1px] flex-1 bg-border" />
      </View>

      {/* Social Buttons */}
      <View className="gap-3">
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onPressProvider?.("google")}
          className="h-[52px] w-full flex-row items-center justify-center gap-3 rounded-2xl border border-border bg-white"
        >
          <View className="h-6 w-6 items-center justify-center rounded-full bg-surface">
            <Text className="font-poppins-bold text-[15px] text-[#4285F4]">
              G
            </Text>
          </View>
          <Text className="font-poppins-medium text-[15px] text-text-primary">
            Continue with Google
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onPressProvider?.("facebook")}
          className="h-[52px] w-full flex-row items-center justify-center gap-3 rounded-2xl border border-border bg-white"
        >
          <View className="h-6 w-6 items-center justify-center rounded-full bg-[#1877F2]">
            <Text className="font-poppins-bold text-[15px] leading-[18px] text-white">
              f
            </Text>
          </View>
          <Text className="font-poppins-medium text-[15px] text-text-primary">
            Continue with Facebook
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onPressProvider?.("apple")}
          className="h-[52px] w-full flex-row items-center justify-center gap-3 rounded-2xl border border-border bg-white"
        >
          <SymbolView
            name="apple.logo"
            size={20}
            tintColor="#001328"
            fallback={
              <Text className="font-poppins-bold text-[18px] text-text-primary">
                
              </Text>
            }
          />
          <Text className="font-poppins-medium text-[15px] text-text-primary">
            Continue with Apple
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
