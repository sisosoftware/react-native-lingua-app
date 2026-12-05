import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { images } from "@/constants/images";

interface SpeechBubbleProps {
  text: string;
  containerClassName: string;
  textClassName: string;
  tailClassName: string;
}

function SpeechBubble({
  text,
  containerClassName,
  textClassName,
  tailClassName,
}: SpeechBubbleProps) {
  return (
    <View
      className={`absolute z-10 rounded-2xl px-[18px] py-[10px] shadow-[0_4px_12px_rgba(13,19,43,0.08)] ${containerClassName}`}
    >
      <Text className={`font-poppins-medium text-[16px] ${textClassName}`}>
        {text}
      </Text>
      <View
        className={`absolute -bottom-[5px] h-3 w-3 rotate-45 rounded-[2px] ${tailClassName}`}
      />
    </View>
  );
}

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View className="flex-1 justify-between bg-background px-7 pt-4 pb-6">
        {/* Top Brand Header */}
        <View className="flex-row items-center justify-center gap-2.5 pt-2">
          <Image
            source={images.mascotLogo}
            className="h-11 w-11"
            resizeMode="contain"
          />
          <Text className="font-poppins-bold text-[26px] tracking-tight text-text-primary">
            muolingo
          </Text>
        </View>

        {/* Hero Copy */}
        <View className="mt-6">
          <Text className="font-poppins-bold text-[34px] leading-[42px] text-text-primary">
            Your AI language{"\n"}
            <Text className="text-lingua-purple">teacher</Text>.
          </Text>
          <Text className="mt-3 font-poppins text-[15px] leading-[23px] text-text-secondary">
            Real conversations, personalized{"\n"}lessons, anytime, anywhere.
          </Text>
        </View>

        {/* Center Mascot & Floating Speech Bubbles */}
        <View className="flex-1 items-center justify-center">
          <View className="relative h-[340px] w-full max-w-[340px] items-center justify-end">
            <SpeechBubble
              text="Hello!"
              containerClassName="top-[22px] left-[10px] -rotate-[8deg] bg-[#EEF3FF]"
              textClassName="text-[#001328]"
              tailClassName="right-5 bg-[#EEF3FF]"
            />
            <SpeechBubble
              text="¡Hola!"
              containerClassName="top-[4px] right-[16px] rotate-[8deg] bg-[#F3F0FF]"
              textClassName="text-[#5B3BF6]"
              tailClassName="left-5 bg-[#F3F0FF]"
            />
            <SpeechBubble
              text="你好!"
              containerClassName="top-[78px] right-[8px] rotate-[4deg] bg-[#FFF3EE]"
              textClassName="text-[#E5483B]"
              tailClassName="left-5 bg-[#FFF3EE]"
            />

            <Image
              source={images.mascotWelcome}
              className="h-[265px] w-[265px]"
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Primary CTA Button */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push("/sign-up")}
          className="relative h-[58px] w-full flex-row items-center justify-center rounded-2xl bg-lingua-deep-purple shadow-[0_6px_18px_rgba(91,59,246,0.28)]"
        >
          <Text className="font-poppins-semibold text-[17px] text-white">
            Get Started
          </Text>
          <View className="absolute right-5">
            <SymbolView
              name="chevron.right"
              size={18}
              tintColor="#FFFFFF"
              fallback={
                <Text className="font-poppins-medium text-[22px] leading-[24px] text-white">
                  ›
                </Text>
              }
            />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
});
