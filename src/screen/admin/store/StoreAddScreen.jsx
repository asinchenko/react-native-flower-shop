import { useAtom } from "jotai";
import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { userDetailsAtom } from "../../../context/authAtoms";

const StoreAddScreen = ({ navigation }) => {
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [userDetails] = useAtom(userDetailsAtom);

  const handleSave = async () => {
    if (!address || !phone) {
      Alert.alert("⚠️ Ошибка", "Пожалуйста, заполните все поля.");
      return;
    }

    try {
      const storeData = {
        address,
        phone_number: phone,
      };

      const response = await fetch("http://127.0.0.1:8000/api/stores/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userDetails.accessToken}`,
        },
        body: JSON.stringify(storeData),
      });

      if (!response.ok) {
        throw new Error("Failed to add store");
      }

      const data = await response.json();
      Alert.alert(
        "✅ Новый магазин",
        `Магазин "${data.name}" успешно добавлен.`
      );
      navigation.goBack();
    } catch (error) {
      console.error("Error adding store:", error.message);
      Alert.alert("Ошибка", "Не удалось добавить магазин. Повторите попытку.");
    }
  };

  return (
    <LinearGradient colors={["#FDF0F3", "#FFFBFC"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Добавить новый магазин</Text>

        {/* Address Input */}
        <View style={styles.inputContainer}>
          <Icon
            name="location-outline"
            size={20}
            color="#FF6F61"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            value={address}
            onChangeText={setAddress}
            placeholder="Адрес магазина"
            placeholderTextColor="#aaa"
          />
        </View>

        {/* Phone Input */}
        <View style={styles.inputContainer}>
          <Icon
            name="call-outline"
            size={20}
            color="#FF6F61"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="Телефон магазина"
            keyboardType="phone-pad"
            placeholderTextColor="#aaa"
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <LinearGradient
            colors={["#FF6F61", "#FF3E3E"]}
            style={styles.saveButtonGradient}
          >
            <Icon name="checkmark-circle-outline" size={20} color="#fff" />
            <Text style={styles.saveButtonText}>Добавить магазин</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default StoreAddScreen;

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
});
