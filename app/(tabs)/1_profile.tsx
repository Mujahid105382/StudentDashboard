// app/(tabs)/profile.tsx
import React from "react";
import { SafeAreaView, View, Text, StyleSheet, Image, StatusBar, ScrollView } from "react-native";

export default function ProfileScreen() {
  const student = {
    name: "Mujahid",
    email: "Mujahid105382gc@gmail.com",
    courses: 5,
    attendance: 92, // in %
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Profile Header */}
        <View style={styles.header}>
          <Image
            source={{ uri: "https://via.placeholder.com/100" }}
            style={styles.avatar}
          />
          <Text style={styles.name}>{student.name}</Text>
          <Text style={styles.email}>{student.email}</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.cardsContainer}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Courses Enrolled</Text>
            <Text style={styles.cardValue}>{student.courses}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Attendance</Text>
            <Text style={styles.cardValue}>{student.attendance}%</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#1e293b", // Dark background
    paddingTop: StatusBar.currentHeight || 0,
  },
  container: {
    padding: 16,
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#00bcd4", // Accent color
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#f1f5f9",
  },
  email: {
    fontSize: 14,
    color: "#94a3b8",
    marginTop: 4,
  },
  cardsContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  card: {
    flex: 1,
    backgroundColor: "#334155",
    borderRadius: 14,
    padding: 20,
    marginHorizontal: 8,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardTitle: {
    fontSize: 14,
    color: "#94a3b8",
    marginBottom: 8,
  },
  cardValue: {
    fontSize: 18,
    fontWeight: "600",
    color: "#00bcd4",
  },
});
