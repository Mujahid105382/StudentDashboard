// app/(tabs)/courses.tsx
import React from "react";
import {
  SafeAreaView,
  FlatList,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";

const COURSES = [
  { id: "c1", title: "Data Structures", credits: 3 },
  { id: "c2", title: "Web Technologies", credits: 3 },
  { id: "c3", title: "Mobile Apps", credits: 2 },
];

export default function CoursesScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.header}>Courses</Text>

        <FlatList
          data={COURSES}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.8}
              onPress={() =>
                router.push({ pathname: "/CourseDetails", params: { id: item.id } })
              }
            >
              <Text style={styles.name}>{item.title}</Text>
              <Text style={styles.subtext}>{item.credits} credits</Text>
            </TouchableOpacity>
          )}
        />
      </View>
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
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "#38bdf8", // Light blue header for contrast
    marginVertical: 16,
  },
  card: {
    backgroundColor: "#334155", // Darker card for dark theme
    borderRadius: 14,
    padding: 18,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#f1f5f9", // Light text on dark card
  },
  subtext: {
    fontSize: 14,
    color: "#94a3b8", // Slightly muted light text
    marginTop: 4,
  },
});
