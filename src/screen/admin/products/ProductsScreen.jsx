import { useNavigation } from "@react-navigation/native";
import { useAtom } from "jotai";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { userDetailsAtom } from "../../../context/authAtoms";

const ProductsScreen = ({ route }) => {
  const [userDetails, setUserDetails] = useAtom(userDetailsAtom);
  const [products, setProducts] = useState([]); // Initialize with empty array
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigation = useNavigation();
  const [stores, setStores] = useState([]);

  const { searchQuery: initialSearchQuery = "" } = route.params || {};

  useEffect(() => {
    // Fetch data from backend
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/products/", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userDetails.accessToken}`, // Ensure this matches Insomnia's token
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        setProducts(data); // Set fetched products
        setFilteredProducts(data); // Initialize filtered products
        const storesResponse = await fetch(
          "http://127.0.0.1:8000/api/stores/",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${userDetails.accessToken}`,
            },
          }
        );

        if (!storesResponse.ok) {
          throw new Error("Failed to fetch stores");
        }

        const storesData = await storesResponse.json();
        setStores(storesData);
        console.log(data);
      } catch (error) {
        console.error("Error fetching products:", error.message);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    handleSearch(initialSearchQuery); // Initialize search on load
  }, [initialSearchQuery]);

  const handleProductDetails = (item) => {
    navigation.navigate("PRODUCT_DETAILS", { item });
  };

  const handleDeleteProduct = async (product_id) => {
    console.log(userDetails.accessToken);
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/products/${product_id}/`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userDetails.accessToken}`, // Ensure this matches Insomnia's token
          },
        }
      );
      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      // Update state after deletion
      setProducts(
        products.filter((product) => product.product_id !== product_id)
      );
      setFilteredProducts(
        filteredProducts.filter((product) => product.product_id !== product_id)
      );
    } catch (error) {
      console.error("Error deleting product:", error.message);
    }
  };

  const handleEditProduct = (item) => {
    navigation.navigate("ProductEditScreen", { product: item, stores: stores });
  };

  const handleAddProduct = () => {
    navigation.navigate("ProductAddScreen", { stores: stores });
  };

  const handleSearch = (query) => {
    setSearchQuery(query);

    if (query === "") {
      setFilteredProducts(products); // Reset to original data
      return;
    }

    const lowerCaseQuery = query.toLowerCase();

    setFilteredProducts(
      products.filter((product) =>
        Object.entries(product).some(
          ([key, value]) =>
            value && value.toString().toLowerCase().includes(lowerCaseQuery)
        )
      )
    );
  };

  const renderProductItem = ({ item }) => {
    return (
      <View style={styles.productRow}>
        <TouchableOpacity onPress={() => handleProductDetails(item)}>
          <Image source={{ uri: item.image }} style={styles.productImage} />
        </TouchableOpacity>
        <View style={styles.productInfo}>
          <Text style={styles.productTitle}>{item.name}</Text>
          <Text style={styles.productStore}>Количество: {item.quantity}</Text>
          <Text style={styles.productDate}>
            Срок годности: {item.expiration_date}
          </Text>
        </View>
        <View style={styles.actionsContainer}>
          {/* Edit Button */}
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleEditProduct(item)}
          >
            <Icon name="options-outline" color="#FFC107" size={20} />
          </TouchableOpacity>
          {/* Delete Button */}
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleDeleteProduct(item.product_id)}
          >
            <Icon name="close-outline" size={24} color="#E96E6E" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <LinearGradient colors={["#FDF0F3", "#FFFBFC"]} style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Товары</Text>
        <TouchableOpacity
          onPress={handleAddProduct}
          style={styles.addIconContainer}
        >
          <Icon name="add-circle-outline" size={30} color="#FF6F61" />
        </TouchableOpacity>
      </View>
      {/* Search Input */}
      <View style={styles.searchContainer}>
        <Icon
          name="search-outline"
          size={20}
          color="#888"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Поиск по названию"
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>
      {/* Product List */}
      <FlatList
        data={products}
        renderItem={renderProductItem ? renderProductItem : <></>}
        keyExtractor={(item) =>
          item.product_id?.toString() || Math.random().toString()
        }
      />
    </LinearGradient>
  );
};

export default ProductsScreen;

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
  productRow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: "center",
  },
  productImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 15,
  },
  productInfo: {
    flex: 1,
  },
  productTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  productStore: {
    fontSize: 14,
    color: "#666",
    marginTop: 5,
  },
  productDate: {
    fontSize: 12,
    color: "#888",
    marginTop: 5,
  },
  actionsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionButton: {
    marginLeft: 10,
  },
});
