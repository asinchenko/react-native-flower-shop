import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const AdminScreen = ({ navigation }) => {
  const tiles = [
    { id: 1, title: "Сотрудники", navigateTo: "EMPLOYEES" },
    { id: 2, title: "Цветы и букеты", navigateTo: "HomeScreen" },
    { id: 3, title: "Покупатели", navigateTo: "CustomersList" },
    { id: 4, title: "Магазины", navigateTo: "StoresList" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Административная панель</Text>

      <View style={styles.grid}>
        {tiles.map((tile) => (
          <TouchableOpacity
            key={tile.id}
            style={styles.tile}
            onPress={() => navigation.navigate(tile.navigateTo)}
          >
            <Text style={styles.tileText}>{tile.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
    paddingTop: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#444",
    textAlign: "center",
    marginBottom: 40,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  tile: {
    backgroundColor: "#E96E6E",
    width: "48%", // Две плитки в ряд с отступами
    aspectRatio: 1, // Квадрат
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
    marginBottom: 15,
    elevation: 5, // Тень для Android
    shadowColor: "#000", // Тень для iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  tileText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
});

export default AdminScreen;
