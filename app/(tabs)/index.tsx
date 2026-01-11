import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Button,
  RefreshControl,
  ScrollView,
  View,
} from "react-native";

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [bgColor, setBgColor] = useState("#000");

  const colors = ["#000", "#1e90ff", "#32cd32", "#ff6347", "#8a2be2"];

  const onRefresh = () => {
    setRefreshing(true);

    // change background color randomly
    const randomColor =
      colors[Math.floor(Math.random() * colors.length)];
    setBgColor(randomColor);

    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("token");
      router?.dismissAll();
      router.replace("/(auth)/login")
      console.log("Logged out successfully");
      
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: bgColor }}
      contentContainerStyle={{ flex: 1, justifyContent: "center" }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={{ padding: 20 ,position:"absolute",bottom:"5", width:"100%" }}>
        <Button style={{   backgroundColor: "#3B82F6",
  
  borderRadius: "50px",}} title="Logout" onPress={handleLogout} />
      </View>
    </ScrollView>
  );
}
