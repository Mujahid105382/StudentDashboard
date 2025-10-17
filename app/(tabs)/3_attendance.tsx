import React from "react";
import { SafeAreaView, View, Text, StyleSheet } from "react-native";
import { ProgressBar } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient"; // ✅ for background

export default function AttendanceScreen() {
  return (
    <LinearGradient
      colors={["#0a0a0a", "#111", "#0d1a1a"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>Attendance Overview</Text>

        {/* Web Technologies */}
        <View style={styles.card}>
          <Text style={styles.courseTitle}>Web Technologies</Text>
          <ProgressBar progress={0.85} color="#00bcd4" style={styles.progress} />
          <Text style={styles.percent}>85%</Text>
        </View>

        {/* Data Structures */}
        <View style={styles.card}>
          <Text style={styles.courseTitle}>Data Structures</Text>
          <ProgressBar progress={0.92} color="#9c27b0" style={styles.progress} />
          <Text style={styles.percent}>92%</Text>
        </View>

        {/* Mobile App Development */}
        <View style={styles.card}>
          <Text style={styles.courseTitle}>Mobile App Development</Text>
          <ProgressBar progress={0.78} color="#26a69a" style={styles.progress} />
          <Text style={styles.percent}>78%</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 60, // ✅ same top spacing as Courses
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    color: "#00bcd4",
    marginBottom: 18,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: "rgba(28,28,28,0.9)",
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#2e2e2e",
    shadowColor: "#00bcd4",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 5,
  },
  courseTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 8,
  },
  progress: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "#333",
  },
  percent: {
    color: "#bbb",
    fontSize: 13,
    marginTop: 6,
    textAlign: "right",
    letterSpacing: 0.3,
  },
});
