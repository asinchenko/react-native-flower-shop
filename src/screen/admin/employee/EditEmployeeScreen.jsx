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
const EditEmployeeScreen = ({ route, navigation }) => {
  const { employee, stores, positions } = route.params; // Positions passed as an array of objects

  const [firstName, setFirstName] = useState(employee.first_name || "");
  const [lastName, setLastName] = useState(employee.last_name || "");
  const [position, setPosition] = useState(employee.position_id || ""); // Use position_id for mapping
  const [store, setStore] = useState(employee.store_id || "");
  const [isPositionDropdownVisible, setIsPositionDropdownVisible] =
    useState(false);
  const [isStoreDropdownVisible, setIsStoreDropdownVisible] = useState(false);
  const [userDetails] = useAtom(userDetailsAtom);
  const handleSave = () => {
    if (!firstName || !lastName || !position || !store) {
      Alert.alert("⚠️ Ошибка", "Пожалуйста, заполните все поля.");
      return;
    }

    const updatedEmployeeData = {
      first_name: firstName,
      last_name: lastName,
      position: position, // Use position_id
      store: store, // Use store_id
      start_date: employee.start_date,
    };

    console.log("Updated Employee Data:", updatedEmployeeData);

    fetch(`http://127.0.0.1:8000/api/employees/${employee.employee_id}/`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${userDetails.accessToken}`,
      },
      body: JSON.stringify(updatedEmployeeData),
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
    <LinearGradient colors={["#FEE2E2", "#FFFBFC"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Редактировать сотрудника</Text>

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
            placeholder="Имя сотрудника"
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
            placeholder="Фамилия сотрудника"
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
                ? stores.find((s) => s.store_id === store)?.address
                : "Выберите магазин"}
            </Text>
            <Icon name="chevron-down-outline" size={20} color="#FF6F61" />
          </TouchableOpacity>
        </View>

        {/* Position Dropdown */}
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
                ? positions.find((p) => p.position_id === position)
                    ?.position_name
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
            <Text style={styles.saveButtonText}>Сохранить изменения</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Store Modal */}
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

      {/* Position Modal */}
      <Modal
        visible={isPositionDropdownVisible}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <FlatList
              data={positions}
              keyExtractor={(item) => item.position_id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setPosition(item.position_id);
                    setIsPositionDropdownVisible(false);
                  }}
                >
                  <Text style={styles.modalItemText}>{item.position_name}</Text>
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
    </LinearGradient>
  );
};

export default EditEmployeeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#FFE4E4", // Matches the soft pink background
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: "center", // Centers all elements
  },
  title: {
    fontSize: 20,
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
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    width: "100%", // Ensures consistent width
    borderColor: "#FF6F61",
    borderWidth: 1, // Adds a subtle border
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
    //color: "#aaa", // Subtle text color for placeholder
  },
  saveButton: {
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 15,
    width: "100%", // Full width for the button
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
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Transparent dark background
  },
  modalContent: {
    backgroundColor: "#fff",
    width: "85%", // Adjust modal width
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    maxHeight: "70%", // Prevent overflow on small screens
  },
  modalItem: {
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    width: "100%", // Full width for each item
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
