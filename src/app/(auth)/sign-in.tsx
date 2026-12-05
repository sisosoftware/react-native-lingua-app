import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { SocialAuthButtons } from "@/components/SocialAuthButtons";
import { VerificationCodeModal } from "@/components/VerificationCodeModal";
import { images } from "@/constants/images";

export default function SignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [verificationVisible, setVerificationVisible] = useState(false);

  const handleVerificationComplete = () => {
    setVerificationVisible(false);
    if (router.canDismiss()) {
      router.dismissAll();
    }
    router.replace("/");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 justify-between bg-background px-6 pt-2 pb-6">
          <View>
            {/* Back Button */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.back()}
              className="-ml-2 h-10 w-10 items-center justify-center"
            >
              <SymbolView
                name="chevron.left"
                size={22}
                tintColor="#001328"
                fallback={
                  <Text className="font-poppins-medium text-[28px] leading-[30px] text-text-primary">
                    ‹
                  </Text>
                }
              />
            </TouchableOpacity>

            {/* Title & Subtitle */}
            <View className="mt-3">
              <Text className="font-poppins-bold text-[28px] leading-[35px] text-text-primary">
                Welcome back
              </Text>
              <Text className="mt-1.5 font-poppins text-[15px] text-text-secondary">
                Continue your language journey ✨
              </Text>
            </View>

            {/* Peeking Mascot */}
            <View className="z-10 mt-3 items-center -mb-2.5">
              <Image
                source={images.mascotAuth}
                className="h-[104px] w-[130px]"
                resizeMode="contain"
              />
            </View>

            {/* Email Input */}
            <View className="rounded-2xl border border-border bg-white px-4 py-3">
              <Text className="font-poppins text-[12px] text-text-secondary">
                Email
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="alex@gmail.com"
                placeholderTextColor="#9CA3AF"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                className="mt-0.5 font-poppins-medium text-[15px] text-text-primary"
              />
            </View>

            {/* Primary CTA */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setVerificationVisible(true)}
              className="mt-5 h-[56px] w-full items-center justify-center rounded-2xl bg-lingua-deep-purple shadow-[0_6px_18px_rgba(91,59,246,0.28)]"
            >
              <Text className="font-poppins-semibold text-[16px] text-white">
                Sign In
              </Text>
            </TouchableOpacity>

            {/* Social Auth */}
            <SocialAuthButtons />
          </View>

          {/* Footer Link */}
          <View className="mt-6 flex-row items-center justify-center">
            <Text className="font-poppins text-[14px] text-text-secondary">
              Don't have an account?{" "}
            </Text>
            <Link href="/sign-up" asChild>
              <TouchableOpacity activeOpacity={0.7}>
                <Text className="font-poppins-semibold text-[14px] text-lingua-deep-purple">
                  Sign up
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </ScrollView>

      <VerificationCodeModal
        visible={verificationVisible}
        email={email.trim()}
        onClose={() => setVerificationVisible(false)}
        onComplete={handleVerificationComplete}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  scrollContent: {
    flexGrow: 1,
  },
});
