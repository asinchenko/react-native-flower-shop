import React from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";

const StoreDetailsScreen = ({ navigation, route }) => {
  const { storeData } = route.params;
  console.log(storeData);
  const handleContact = () => {
    Alert.alert(
      "Связаться",
      `Вы хотите связаться с сотрудниками магазина ${storeData.address}?`
    );
  };

  const handleDelete = () => {
    Alert.alert(
      "Удалить магазин",
      `Вы уверены, что хотите удалить магазин ${storeData.address}?`,
      [
        { text: "Отмена", style: "cancel" },
        {
          text: "Удалить",
          style: "destructive",
          onPress: () => console.log("Deleted"),
        },
      ]
    );
  };

  const handleEdit = () => {
    navigation.navigate("EditStoreScreen", { store: storeData });
  };

  return (
    <LinearGradient colors={["#FEE2E2", "#FFFBFC"]} style={styles.container}>
      {/* Store Info Card */}
      <View style={styles.card}>
        <Text style={styles.title}>{storeData.address}</Text>

        <View style={styles.infoRow}>
          <Icon
            name="location-outline"
            size={20}
            color="#888"
            style={styles.infoIcon}
          />
          <Text style={styles.infoText}>{storeData.address}</Text>
        </View>
        <View style={styles.infoRow}>
          <Icon
            name="call-outline"
            size={20}
            color="#888"
            style={styles.infoIcon}
          />
          <Text style={styles.infoText}>{storeData.phone_number}</Text>
        </View>
      </View>

      {/* Category Buttons */}
      <View style={styles.categoryContainer}>
        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() =>
            navigation.navigate("EMPLOYEES", { searchQuery: storeData.name })
          }
        >
          <Icon name="people-outline" size={20} color="#fff" />
          <Text style={styles.categoryButtonText}>Сотрудники</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() =>
            navigation.navigate("ProductsScreen", {
              searchQuery: storeData.name,
            })
          }
        >
          <Icon name="cube-outline" size={20} color="#fff" />
          <Text style={styles.categoryButtonText}>Товары</Text>
        </TouchableOpacity>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={handleContact}>
          <Icon name="chatbox-ellipses-outline" size={20} color="#4CAF50" />
          <Text style={styles.actionButtonText}>Связаться</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={handleEdit}>
          <Icon name="pencil-outline" size={20} color="#FFC107" />
          <Text style={styles.actionButtonText}>Изменить</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={handleDelete}>
          <Icon name="trash-outline" size={20} color="#E96E6E" />
          <Text style={styles.actionButtonText}>Удалить</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#FF6F61",
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  infoIcon: {
    marginRight: 10,
  },
  infoText: {
    fontSize: 16,
    color: "#555",
  },
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#6EC1E4",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    flex: 1,
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  categoryButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginLeft: 8,
  },
  actionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    flex: 1,
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginLeft: 8,
  },
});

export default StoreDetailsScreen;
