import { useAtom } from "jotai";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { userDetailsAtom } from "../../../context/authAtoms";

const ProductAddScreen = ({ route, navigation }) => {
  const { stores } = route.params; // Fetch stores from route params

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [expirationDate, setExpirationDate] = useState("");
  const [store, setStore] = useState("");
  const [image, setImage] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isStoreDropdownVisible, setIsStoreDropdownVisible] = useState(false);
  const [tempImageUrl, setTempImageUrl] = useState("");
  const [userDetails] = useAtom(userDetailsAtom);

  const handleSave = async () => {
    if (!name || !quantity || !price || !expirationDate || !store || !image) {
      Alert.alert("⚠️ Ошибка", "Пожалуйста, заполните все поля.");
      return;
    }

    try {
      const productData = {
        name,
        quantity: parseInt(quantity, 10),
        price: parseFloat(price).toFixed(2),
        expiration_date: expirationDate,
        store: parseInt(store, 10),
        image,
      };

      const response = await fetch("http://127.0.0.1:8000/api/products/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userDetails.accessToken}`,
        },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        throw new Error("Failed to add product");
      }

      Alert.alert("✅ Новый товар", `Товар "${name}" успешно добавлен.`);
      navigation.goBack();
    } catch (error) {
      console.error("Error adding product:", error.message);
      Alert.alert("Ошибка", "Не удалось добавить товар. Повторите попытку.");
    }
  };

  const handleAddImageUrl = () => {
    setImage(tempImageUrl);
    setIsModalVisible(false);
  };

  return (
    <LinearGradient colors={["#FDF0F3", "#FFFBFC"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Добавить новый товар</Text>

        {/* Name */}
        <View style={styles.inputContainer}>
          <Icon
            name="pricetag-outline"
            size={20}
            color="#FF6F61"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Название товара"
            placeholderTextColor="#aaa"
          />
        </View>

        {/* Quantity */}
        <View style={styles.inputContainer}>
          <Icon
            name="cube-outline"
            size={20}
            color="#FF6F61"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            value={quantity}
            onChangeText={setQuantity}
            placeholder="Количество"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
          />
        </View>

        {/* Price */}
        <View style={styles.inputContainer}>
          <Icon
            name="cash-outline"
            size={20}
            color="#FF6F61"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            value={price}
            onChangeText={setPrice}
            placeholder="Цена"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
          />
        </View>

        {/* Expiration Date */}
        <View style={styles.inputContainer}>
          <Icon
            name="calendar-outline"
            size={20}
            color="#FF6F61"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            value={expirationDate}
            onChangeText={setExpirationDate}
            placeholder="Срок годности (YYYY-MM-DD)"
            placeholderTextColor="#aaa"
          />
        </View>

        {/* Store Dropdown */}
        <View style={styles.inputContainer}>
          <Icon
            name="storefront-outline"
            size={20}
            color="#FF6F61"
            style={styles.inputIcon}
          />
          <TouchableOpacity
            onPress={() => setIsStoreDropdownVisible(true)}
            style={styles.dropdownTrigger}
          >
            <Text style={styles.dropdownText}>
              {store
                ? stores.find((s) => s.store_id === parseInt(store))?.address
                : "Выберите магазин"}
            </Text>
            <Icon name="chevron-down-outline" size={20} color="#FF6F61" />
          </TouchableOpacity>
        </View>

        {/* Image URL */}
        <View style={styles.inputContainer}>
          <Icon
            name="image-outline"
            size={20}
            color="#FF6F61"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            value={image}
            placeholder="Ссылка на изображение"
            placeholderTextColor="#aaa"
            editable={false}
          />
          <TouchableOpacity onPress={() => setIsModalVisible(true)}>
            <Icon name="add-outline" size={24} color="#FF6F61" />
          </TouchableOpacity>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <LinearGradient
            colors={["#FF6F61", "#FF3E3E"]}
            style={styles.saveButtonGradient}
          >
            <Icon name="checkmark-circle-outline" size={20} color="#fff" />
            <Text style={styles.saveButtonText}>Добавить товар</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Store Modal */}
      <Modal visible={isStoreDropdownVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <FlatList
              data={stores}
              keyExtractor={(item) => item.store_id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setStore(item.store_id.toString());
                    setIsStoreDropdownVisible(false);
                  }}
                >
                  <Text style={styles.modalItemText}>
                    {item.address} ({item.phone_number})
                  </Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={styles.modalCancelButton}
              onPress={() => setIsStoreDropdownVisible(false)}
            >
              <Text style={styles.modalCancelText}>Отмена</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal for Image URL */}
      <Modal visible={isModalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Введите ссылку на изображение</Text>
            <TextInput
              style={styles.modalInput}
              value={tempImageUrl}
              onChangeText={setTempImageUrl}
              placeholder="https://example.com/image.jpg"
              placeholderTextColor="#aaa"
            />
            <TouchableOpacity
              style={styles.modalButton}
              onPress={handleAddImageUrl}
            >
              <Text style={styles.modalButtonText}>Добавить</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, styles.modalCancelButton]}
              onPress={() => setIsModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>Отмена</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
};

export default ProductAddScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#FDF0F3", // Background gradient color
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#FF6F61",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9F9F9",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  dropdownTrigger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flex: 1,
  },
  dropdownText: {
    fontSize: 16,
    //color: "#aaa", // Placeholder color
  },
  saveButton: {
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 10,
  },
  saveButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    borderRadius: 12,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginLeft: 8,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Transparent dark overlay
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    width: "85%",
    alignItems: "center",
    maxHeight: "70%", // Prevents overflowing on smaller screens
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  modalInput: {
    width: "100%",
    padding: 10,
    backgroundColor: "#F9F9F9",
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 15,
    //color: "#333",
  },
  modalButton: {
    backgroundColor: "#FF6F61",
    padding: 10,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
  },
  modalCancelButton: {
    backgroundColor: "#aaa", // Lighter color for cancel button
  },
  modalButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  modalItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    width: "100%",
    alignItems: "center",
  },
  modalItemText: {
    fontSize: 16,
    color: "#333",
  },
  modalCancelButton: {
    marginTop: 15,
    alignItems: "center",
    width: "100%",
  },
  modalCancelText: {
    fontSize: 16,
    color: "#FF6F61",
  },
});
