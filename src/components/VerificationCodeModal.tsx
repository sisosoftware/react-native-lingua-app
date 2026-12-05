import { type ComponentRef, useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface VerificationCodeModalProps {
  visible: boolean;
  email: string;
  onClose: () => void;
  onComplete: (code: string) => void;
}

const CODE_LENGTH = 6;

export function VerificationCodeModal({
  visible,
  email,
  onClose,
  onComplete,
}: VerificationCodeModalProps) {
  const [code, setCode] = useState("");
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  useEffect(() => {
    if (!visible) {
      setCode("");
      return;
    }

    const t1 = setTimeout(focusInput, 100);
    const t2 = setTimeout(focusInput, 350);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  const handleChangeText = (text: string) => {
    const digitsOnly = text.replace(/[^0-9]/g, "").slice(0, CODE_LENGTH);
    setCode(digitsOnly);

    if (digitsOnly.length === CODE_LENGTH) {
      onComplete(digitsOnly);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onShow={focusInput}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoiding}
      >
        <View className="flex-1 justify-end bg-black/45 px-5 pb-6">
          <View className="w-full rounded-3xl bg-white p-6 shadow-[0_8px_24px_rgba(13,19,43,0.16)]">
            <Text className="text-center font-poppins-bold text-[22px] text-text-primary">
              Check your email
            </Text>
            <Text className="mt-2 text-center font-poppins text-[14px] leading-[21px] text-text-secondary">
              You have received an email{email ? ` at ${email}` : ""}. Enter the
              6-digit verification code below.
            </Text>

            {/* 6 visual digit boxes overlaid with full-area numeric TextInput */}
            <Pressable
              onPress={focusInput}
              className="relative mt-6 flex-row justify-between gap-2"
            >
              {Array.from({ length: CODE_LENGTH }).map((_, index) => {
                const digit = code[index] ?? "";
                const isActive =
                  index === Math.min(code.length, CODE_LENGTH - 1);

                return (
                  <View
                    key={index}
                    className={`h-[54px] flex-1 items-center justify-center rounded-xl border-2 ${
                      isActive
                        ? "border-lingua-purple bg-[#F5F3FF]"
                        : digit
                          ? "border-lingua-purple/50 bg-white"
                          : "border-border bg-surface"
                    }`}
                  >
                    <Text className="font-poppins-bold text-[22px] text-text-primary">
                      {digit}
                    </Text>
                  </View>
                );
              })}

              <TextInput
                ref={inputRef}
                value={code}
                onChangeText={handleChangeText}
                keyboardType="number-pad"
                inputMode="numeric"
                textContentType="oneTimeCode"
                maxLength={CODE_LENGTH}
                autoFocus
                caretHidden
                style={styles.overlayInput}
              />
            </Pressable>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onClose}
              className="mt-5 items-center py-2"
            >
              <Text className="font-poppins-medium text-[14px] text-text-secondary">
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  keyboardAvoiding: {
    flex: 1,
  },
  overlayInput: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    opacity: 0,
  },
});
