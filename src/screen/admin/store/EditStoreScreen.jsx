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

const EditStoreScreen = ({ route, navigation }) => {
  const { store } = route.params;

  const [name, setName] = useState(store.name || "");
  const [address, setAddress] = useState(store.address || "");
  const [phone, setPhone] = useState(store.phone || "");

  const handleSave = () => {
    if (!name || !address || !phone) {
      Alert.alert("⚠️ Ошибка", "Пожалуйста, заполните все поля.");
      return;
    }
    Alert.alert("✅ Изменения сохранены", `Магазин ${name} успешно обновлен`);
    navigation.goBack();
  };

  return (
    <LinearGradient colors={["#FEE2E2", "#FFFBFC"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Редактировать магазин</Text>

        {/* Name Input */}
        <View style={styles.inputContainer}>
          <Icon
            name="storefront-outline"
            size={20}
            color="#FF6F61"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Название магазина"
            placeholderTextColor="#aaa"
          />
        </View>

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
            <Text style={styles.saveButtonText}>Сохранить изменения</Text>
          </LinearGradient>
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

export default EditStoreScreen;
