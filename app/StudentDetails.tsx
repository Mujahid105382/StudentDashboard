// app/StudentDetails.tsx
import React from "react";
import { SafeAreaView, View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

const STUDENTS = [
  {
    id: "1",
    name: "Mujahid",
    roll: "BSCS-001",
    major: "Computer Science",
    age: 20,
    bio: "UI/UX enthusiast who loves coding and coffee.",
  },
  {
    id: "2",
    name: "Sarah",
    roll: "BSCS-002",
    major: "Computer Science",
    age: 21,
    bio: "Backend specialist focusing on APIs and databases.",
  },
  {
    id: "3",
    name: "Ali Raza",
    roll: "BSCS-003",
    major: "Computer Science",
    age: 19,
    bio: "Front-end designer with passion for React Native.",
  },
];

export default function StudentDetails() {
  const { id } = useLocalSearchParams();
  const student = STUDENTS.find((s) => s.id === id);

  if (!student) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Student not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{student.name}</Text>
      <Text style={styles.subtext}>{student.roll}</Text>
      <Text style={styles.subtext}>{student.major}</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Age:</Text>
        <Text>{student.age}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Bio:</Text>
        <Text>{student.bio}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 8 },
  subtext: { fontSize: 14, color: "#555", marginBottom: 4 },
  section: { marginTop: 12 },
  label: { fontWeight: "600", marginBottom: 4 },
});
