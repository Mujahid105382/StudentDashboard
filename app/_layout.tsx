// app/_layout.tsx
import { Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import React from "react";

export default function RootLayout() {
  return (
    <Stack>
      {/* Main bottom tabs */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      
      {/* Stack detail screens */}
      <Stack.Screen name="StudentDetails" options={{ title: "Student Details" }} />
      <Stack.Screen name="CourseDetails" options={{ title: "Course Details" }} />
    </Stack>
  );
}
