import { otpVerify } from "@/api-call";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Toast from "react-native-toast-message";

export default function Otp() {
  const [otp, setOtp] = useState(["", "", "", "" , "", ""]);
  const [loading, setLoading] = useState(false);
  const inputs = useRef<TextInput[]>([]);

  const { userid } = useLocalSearchParams();

  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && otp[index] === "" && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const validate = () => {
    if (otp.some((digit) => digit === "")) {
      Toast.show({
        type: "error",
        text1: "Please enter complete OTP",
      });
      return false;
    }
    return true;
  };

  const handleVerify = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      const userIdSafe: string = (userid as string | number) + "";
      const otpSafe: string = Array.isArray(otp)
        ? otp.join("")
        : (otp as string | number) + "";

      const response = await otpVerify(userIdSafe, otpSafe);

      if (response?.status === true) {
        Toast.show({
          type: "success",
          text1: response?.msg || "OTP Verified",
        });
console.log(response,"responseresponse");

        await AsyncStorage.setItem("token",response?.token);
      router?.dismissAll();
      router.replace("/(tabs)")
      } else {
        Toast.show({
          type: "error",
          text1: response?.msg || "Invalid OTP",
        });
      }
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Verification Failed",
        text2: error.response?.data?.message || error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#EAF4FF" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            padding: 24,
          }}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <View style={styles.card}>
              <Image
                source={require("../../assets/images/Logo.png")}
                style={styles.logo}
                resizeMode="contain"
              />

              <Text style={styles.title}>Verify OTP</Text>
              <Text style={styles.subtitle}>
                Enter the 6-digit code sent to your email
              </Text>

              <View style={styles.otpContainer}>
                {otp?.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={(ref) => (inputs.current[index] = ref!)}
                    style={styles.otpInput}
                    keyboardType="number-pad"
                    maxLength={1}
                    value={digit}
                    onChangeText={(value) => handleChange(value, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    editable={!loading}
                  />
                ))}
              </View>

              <Pressable
                style={[styles.button, loading && { opacity: 0.7 }]}
                onPress={handleVerify}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Verify</Text>
                )}
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#EAF4FF",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  logo: {
    width: 150,
    height: 80,
    marginBottom: 16,
  },

  card: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    elevation: 5,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#222",
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 24,
  },

  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 20,
  },

  otpInput: {
    width: 42,
    height: 42,
    borderWidth: 1,
    borderColor: "#D0E2FF",
    borderRadius: 10,
    textAlign: "center",
    fontSize: 18,
    backgroundColor: "#F9FBFF",
  },

  button: {
    backgroundColor: "#3B82F6",
    width: "100%",
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },

  resendText: {
    marginTop: 16,
    fontSize: 14,
    color: "#555",
  },

  resendLink: {
    color: "#3B82F6",
    fontWeight: "600",
  },
};
