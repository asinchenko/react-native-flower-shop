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

const EmployeeAddScreen = ({ navigation, route }) => {
  const { stores } = route.params; // Магазины из параметров
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [store, setStore] = useState("");
  const [phone, setPhone] = useState("");
  const [position, setPosition] = useState("");
  const [isPositionDropdownVisible, setIsPositionDropdownVisible] =
    useState(false); // Для модального окна должностей
  const [isStoreDropdownVisible, setIsStoreDropdownVisible] = useState(false); // Для модального окна магазинов
  const [userDetails] = useAtom(userDetailsAtom);

  const positions = [
    { label: "Администратор", value: "admin" },
    { label: "Менеджер", value: "manager" },
    { label: "Продавец", value: "seller" },
  ];

  const handleSave = () => {
    if (!firstName || !lastName || !store || !phone || !position) {
      Alert.alert("⚠️ Ошибка", "Пожалуйста, заполните все поля.");
      return;
    }

    const positionIdMapping = {
      admin: 1,
      manager: 2,
      seller: 3,
    };

    const positionId = positionIdMapping[position];

    Alert.alert(
      "✅ Сотрудник добавлен",
      `Сотрудник ${firstName} ${lastName} (${position}) успешно добавлен.`
    );

    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    const today = new Date();
    const formattedDate = formatDate(today);

    const employeeData = {
      first_name: firstName,
      last_name: lastName,
      store: store?.toString(),
      phone_number: phone,
      position: positionId?.toString(),
      start_date: formattedDate,
    };

    console.log("Employee Data:", employeeData);

    fetch("http://127.0.0.1:8000/api/employees/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${userDetails.accessToken}`,
      },
      body: JSON.stringify(employeeData),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Success:", data);
        navigation.goBack();
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  return (
    <LinearGradient colors={["#FDF0F3", "#FFFBFC"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Добавить сотрудника</Text>

        {/* First Name */}
        <View style={styles.inputContainer}>
          <Icon
            name="person-outline"
            size={20}
            color="#FF6F61"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            value={firstName}
            onChangeText={setFirstName}
            placeholder="Имя"
            placeholderTextColor="#aaa"
          />
        </View>

        {/* Last Name */}
        <View style={styles.inputContainer}>
          <Icon
            name="people-outline"
            size={20}
            color="#FF6F61"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            value={lastName}
            onChangeText={setLastName}
            placeholder="Фамилия"
            placeholderTextColor="#aaa"
          />
        </View>

        {/* Store */}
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
                ? stores.find((s) => s.store_id === store)?.address
                : "Выберите магазин"}
            </Text>
            <Icon name="chevron-down-outline" size={20} color="#FF6F61" />
          </TouchableOpacity>
        </View>

        {/* Phone */}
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
            placeholder="Телефон"
            placeholderTextColor="#aaa"
            keyboardType="phone-pad"
          />
        </View>

        {/* Position */}
        <View style={styles.inputContainer}>
          <Icon
            name="briefcase-outline"
            size={20}
            color="#FF6F61"
            style={styles.inputIcon}
          />
          <TouchableOpacity
            onPress={() => setIsPositionDropdownVisible(true)}
            style={styles.dropdownTrigger}
          >
            <Text style={styles.dropdownText}>
              {position
                ? positions.find((p) => p.value === position)?.label
                : "Выберите должность"}
            </Text>
            <Icon name="chevron-down-outline" size={20} color="#FF6F61" />
          </TouchableOpacity>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <LinearGradient
            colors={["#FF6F61", "#FF3E3E"]}
            style={styles.saveButtonGradient}
          >
            <Icon name="checkmark-circle-outline" size={20} color="#fff" />
            <Text style={styles.saveButtonText}>Добавить</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Position Dropdown Modal */}
      <Modal
        visible={isPositionDropdownVisible}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <FlatList
              data={positions}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setPosition(item.value);
                    setIsPositionDropdownVisible(false);
                  }}
                >
                  <Text style={styles.modalItemText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={styles.modalCancelButton}
              onPress={() => setIsPositionDropdownVisible(false)}
            >
              <Text style={styles.modalCancelText}>Отмена</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Store Dropdown Modal */}
      <Modal
        visible={isStoreDropdownVisible}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <FlatList
              data={stores}
              keyExtractor={(item) => item.store_id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setStore(item.store_id);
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
    </LinearGradient>
  );
};

export default EmployeeAddScreen;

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
  dropdownTrigger: {
    flexDirection: "row",
    justifyContent: "space-between",
    flex: 1,
  },
  dropdownText: {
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
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 12,
  },
  modalItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  modalItemText: {
    fontSize: 16,
    color: "#333",
  },
  modalCancelButton: {
    marginTop: 10,
    alignItems: "center",
  },
  modalCancelText: {
    fontSize: 16,
    color: "#FF6F61",
  },
});
