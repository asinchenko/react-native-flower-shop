import { useAtom } from "jotai";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { userDetailsAtom } from "../../../context/authAtoms";

const StoreScreen = ({ navigation, route }) => {
  const { searchQuery: initialSearchQuery = "" } = route.params || {};
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [stores, setStores] = useState([]); // All stores fetched from backend
  const [filteredStores, setFilteredStores] = useState([]); // Filtered stores for search
  const [userDetails] = useAtom(userDetailsAtom);

  // Fetch data from backend
  useEffect(() => {
    fetchStores();
  }, []);

  useEffect(() => {
    handleSearch(initialSearchQuery); // Initialize search if there's a query
  }, [initialSearchQuery]);

  const fetchStores = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/stores/", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userDetails.accessToken}`,
        },
      });
      if (!response.ok) {
        throw new Error("Failed to fetch stores");
      }
      const data = await response.json();
      setStores(data); // Update state with stores data
      setFilteredStores(data); // Initialize filtered stores
    } catch (error) {
      console.error("Error fetching stores:", error);
      Alert.alert("Ошибка", "Не удалось загрузить список магазинов.");
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);

    if (query === "") {
      setFilteredStores(stores); // Show all stores when search is empty
      return;
    }

    const lowerCaseQuery = query.toLowerCase();

    setFilteredStores(
      stores.filter((store) =>
        Object.entries(store).some(
          ([key, value]) =>
            value && value.toString().toLowerCase().includes(lowerCaseQuery)
        )
      )
    );
  };

  const handleEdit = (storeData) => {
    navigation.navigate("EditStoreScreen", { store: storeData });
  };

  const handleAddStore = () => {
    navigation.navigate("StoreAddScreen"); // Navigate to AddStoreScreen
  };

  const handleDelete = async (storeId) => {
    Alert.alert(
      "Подтверждение",
      "Вы уверены, что хотите удалить этот магазин?",
      [
        {
          text: "Отмена",
          style: "cancel",
        },
        {
          text: "Удалить",
          onPress: async () => {
            try {
              const response = await fetch(
                `http://127.0.0.1:8000/api/stores/${storeId}/`,
                {
                  method: "DELETE",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${userDetails.accessToken}`,
                  },
                }
              );

              if (!response.ok) {
                throw new Error("Failed to delete store");
              }

              setStores(stores.filter((store) => store.store_id !== storeId));
              setFilteredStores(
                filteredStores.filter((store) => store.store_id !== storeId)
              );

              Alert.alert("Удалено", "Магазин успешно удален.");
            } catch (error) {
              console.error("Error deleting store:", error);
              Alert.alert("Ошибка", "Не удалось удалить магазин.");
            }
          },
        },
      ]
    );
  };

  const renderStore = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("StoreDetailsScreen", { storeData: item })
      }
    >
      <View style={styles.cardContent}>
        <Icon name="storefront-outline" size={24} color="#FF6F61" />
        <View style={styles.textContainer}>
          <Text style={styles.name}>Магазин</Text>
          <Text style={styles.address}>{item.address}</Text>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleEdit(item)}
          >
            <Icon name="options-outline" color="#FFC107" size={20} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleDelete(item.store_id)}
          >
            <Icon name="close-outline" size={24} color="#E96E6E" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={["#FDF0F3", "#FFFBFC"]} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Магазины</Text>
        <TouchableOpacity
          onPress={handleAddStore}
          style={styles.addIconContainer}
        >
          <Icon name="add-circle-outline" size={30} color="#FF6F61" />
        </TouchableOpacity>
      </View>
      <View style={styles.searchContainer}>
        <Icon
          name="search-outline"
          size={20}
          color="#888"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Поиск магазина"
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>
      <FlatList
        data={filteredStores}
        renderItem={renderStore}
        keyExtractor={(item) => item.store_id.toString()}
      />
    </LinearGradient>
  );
};

export default StoreScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F9F9F9",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF6F61",
  },
  addIconContainer: {
    padding: 5,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 10,
    paddingLeft: 10,
    fontSize: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    padding: 15,
  },
  actionsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  address: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
  },
});
