// app/CourseDetails.tsx
import React from "react";
import { SafeAreaView, View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

const COURSES = [
  { id: "c1", title: "Data Structures", credits: 3, avg: 85 },
  { id: "c2", title: "Web Technologies", credits: 3, avg: 90 },
  { id: "c3", title: "Mobile Apps", credits: 2, avg: 87 },
];

export default function CourseDetails() {
  const { id } = useLocalSearchParams();
  const course = COURSES.find((c) => c.id === id);

  if (!course) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Course not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.subtext}>Credits: {course.credits}</Text>
      <Text style={styles.subtext}>Average Grade: {course.avg}%</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 8 },
  subtext: { fontSize: 14, color: "#555", marginBottom: 4 },
});
