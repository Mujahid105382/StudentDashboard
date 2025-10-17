import React from "react";
import {
  SafeAreaView,
  FlatList,
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient"; // ✅ for dark gradient background
import { useRouter } from "expo-router";

const STUDENTS = [
  { id: "1", name: "Mujahid", rollNo: "FA21-BCS-001" },
  { id: "2", name: "Sara ", rollNo: "FA21-BCS-002" },
  { id: "3", name: "Ali Raza", rollNo: "FA21-BCS-003" },
];

export default function StudentsScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={["#0a0a0a", "#111", "#0d1a1a"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>Students</Text>

        <FlatList
          data={STUDENTS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                router.push({
                  pathname: "/StudentDetails",
                  params: { id: item.id },
                })
              }
            >
              <View style={styles.cardContent}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.subtext}>{item.rollNo}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 60, // ✅ same spacing as Courses & Attendance
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    color: "#00bcd4",
    marginBottom: 16,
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
  cardContent: {
    flexDirection: "column",
  },
  name: {
    fontSize: 17,
    fontWeight: "600",
    color: "#fff",
  },
  subtext: {
    fontSize: 13,
    color: "#aaa",
    marginTop: 4,
  },
});
