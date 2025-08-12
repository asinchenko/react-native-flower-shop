import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useAtom } from "jotai";
import React, { useCallback, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import Tags from "../components/Tags";
import { userDetailsAtom } from "../context/authAtoms";

const HomeScreen = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigation = useNavigation();
  const [userDetails] = useAtom(userDetailsAtom);

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/products/", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();
      const productsWithFavorites = data.map((product) => ({
        ...product,
        isFavorite: false, // Default value for local state
      }));

      setProducts(productsWithFavorites);
      setFilteredProducts(productsWithFavorites);
      console.log("Fetched products:", data);
    } catch (error) {
      console.error("Error fetching products:", error.message);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchProducts(); // Fetch data every time the screen is focused
    }, [])
  );

  const handleProductDetails = (item) => {
    navigation.navigate("PRODUCT_DETAILS", { item });
  };

  const toggleFavorite = (item) => {
    const updatedProducts = products.map((prod) =>
      prod.product_id === item.product_id
        ? { ...prod, isFavorite: !prod.isFavorite }
        : prod
    );

    setProducts(updatedProducts);
    setFilteredProducts(updatedProducts);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);

    if (query === "") {
      setFilteredProducts(products); // Reset filtered products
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

  return (
    <LinearGradient colors={["#FDF0F3", "#FFFBFC"]} style={styles.container}>
      <FlatList
        ListHeaderComponent={
          <>
            <Header />
            <View>
              <Text style={styles.headingText}>Match Your Style</Text>
              <View style={styles.inputContainer}>
                <Image
                  source={require("../assets/search.png")}
                  style={styles.searchIcon}
                />
                <TextInput
                  placeholder="Search"
                  style={styles.textInput}
                  value={searchQuery}
                  onChangeText={handleSearch}
                />
              </View>
            </View>
            <Tags />
          </>
        }
        data={filteredProducts}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            handleProductClick={handleProductDetails}
            toggleFavorite={() => toggleFavorite(item)}
          />
        )}
        keyExtractor={(item) => item.product_id}
        showsVerticalScrollIndicator={false}
      />
    </LinearGradient>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  headingText: {
    fontSize: 28,
    color: "#000000",
    marginVertical: 20,
    fontFamily: "Poppins-Regular",
  },
  inputContainer: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
  },
  searchIcon: {
    height: 26,
    width: 26,
    marginHorizontal: 12,
  },
  textInput: {
    fontSize: 18,
    fontFamily: "Poppins-Regular",
  },
});
