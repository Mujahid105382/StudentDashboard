import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#00bcd4",
        tabBarInactiveTintColor: "#8e8e93",
        tabBarActiveBackgroundColor: "#111",
        tabBarStyle: {
          backgroundColor: "#000",
          borderTopColor: "#222",
          height: 60,
          paddingHorizontal: 0, // remove extra padding
        },
        tabBarLabelStyle: { fontSize: 12, marginBottom: 4 },
        tabBarItemStyle: {
          borderRadius: 12,   // keep smooth corners
          marginHorizontal: 2, // reduce horizontal spacing
          marginVertical: 6,   // vertical spacing inside bar
        },
      }}
    >
      {/* Hide index tab */}
      <Tabs.Screen
        name="index"
        options={{
          tabBarButton: () => null,
          headerShown: false,
        }}
      />

      {/* 👤 PROFILE */}
      <Tabs.Screen
        name="1_profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" color={color} size={size} />
          ),
        }}
      />

      {/* 👨‍🎓 STUDENTS */}
      <Tabs.Screen
        name="2_students"
        options={{
          title: "Students",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" color={color} size={size} />
          ),
        }}
      />

      {/* 📊 ATTENDANCE */}
      <Tabs.Screen
        name="3_attendance"
        options={{
          title: "Attendance",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bar-chart" color={color} size={size} />
          ),
        }}
      />

      {/* 📘 COURSES */}
      <Tabs.Screen
        name="4_courses"
        options={{
          title: "Courses",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
