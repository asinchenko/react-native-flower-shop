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

const EmployeesScreen = ({ navigation, route }) => {
  const { searchQuery: initialSearchQuery = "" } = route.params || {};
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [stores, setStores] = useState([]);
  const [positions, setPositions] = useState([]);
  const [userDetails] = useAtom(userDetailsAtom);

  useEffect(() => {
    const fetchEmployeesAndStores = async () => {
      try {
        const employeesResponse = await fetch(
          "http://127.0.0.1:8000/api/employees/",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${userDetails.accessToken}`,
            },
          }
        );

        if (!employeesResponse.ok) {
          throw new Error("Failed to fetch employees");
        }

        const employeesData = await employeesResponse.json();
        setEmployees(employeesData);
        setFilteredEmployees(employeesData);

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

        const positionsResponse = await fetch(
          "http://127.0.0.1:8000/api/positions/",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${userDetails.accessToken}`,
            },
          }
        );

        if (!positionsResponse.ok) {
          throw new Error("Failed to fetch positions");
        }

        const positionsData = await positionsResponse.json();
        setPositions(positionsData);
      } catch (error) {
        console.error("Error fetching data:", error.message);
      }
    };

    fetchEmployeesAndStores();
  }, []);

  useEffect(() => {
    handleSearch(initialSearchQuery);
  }, [initialSearchQuery]);

  const getStoreName = (storeId) => {
    const store = stores.find((s) => s.store_id === storeId);
    return store ? store.address : "Неизвестный магазин";
  };

  const handleSearch = (query) => {
    setSearchQuery(query);

    if (query === "") {
      setFilteredEmployees(employees);
      return;
    }

    const lowerCaseQuery = query.toLowerCase();

    setFilteredEmployees(
      employees.filter((emp) =>
        Object.entries(emp).some(
          ([key, value]) =>
            value && value.toString().toLowerCase().includes(lowerCaseQuery)
        )
      )
    );
  };

  const renderEmployeeItem = ({ item }) => (
    <View style={styles.employeeRow}>
      <TouchableOpacity
        onPress={() =>
          navigation.navigate("EmployeeDetailsScreen", {
            employee: item,
            stores: stores,
            positions: positions,
          })
        }
      >
        <Image
          source={{
            uri: "https://winaero.com/blog/wp-content/uploads/2018/08/Windows-10-user-icon-big.png",
          }}
          style={styles.avatar}
        />
      </TouchableOpacity>
      <View style={styles.info}>
        <Text style={styles.name}>
          {item.first_name} {item.last_name}
        </Text>
        <Text style={styles.store}>Магазин: {getStoreName(item.store)}</Text>
        <Text style={styles.date}>Дата найма: {item.start_date}</Text>
      </View>
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() =>
            navigation.navigate("EditEmployeeScreen", {
              employee: item,
              stores: stores,
              positions: positions,
            })
          }
        >
          <Icon name="options-outline" color="#FFC107" size={20} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={async () => {
            try {
              const response = await fetch(
                `http://127.0.0.1:8000/api/employees/${item.employee_id}/`,
                {
                  method: "DELETE",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${userDetails.accessToken}`,
                  },
                }
              );

              if (!response.ok) {
                throw new Error("Failed to delete employee");
              }

              setFilteredEmployees(
                filteredEmployees.filter(
                  (emp) => emp.employee_id !== item.employee_id
                )
              );
              setEmployees(
                employees.filter((emp) => emp.employee_id !== item.employee_id)
              );
            } catch (error) {
              console.error("Error deleting employee:", error.message);
            }
          }}
        >
          <Icon name="close-outline" size={24} color="#E96E6E" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <LinearGradient colors={["#FDF0F3", "#FFFBFC"]} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back-outline" size={30} color="#FF6F61" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Сотрудники</Text>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("EmployeeAddScreen", {
              stores: stores,
            })
          }
          style={styles.addIconContainer}
        >
          <Icon name="person-add-outline" size={30} color="#FF6F61" />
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
          placeholder="Поиск по имени"
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>
      <FlatList
        data={filteredEmployees}
        renderItem={renderEmployeeItem}
        keyExtractor={(item) => item.employee_id.toString()}
      />
    </LinearGradient>
  );
};

export default EmployeesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F9F9F9",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", // Align items to the sides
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
  employeeRow: {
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
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  store: {
    fontSize: 14,
    color: "#666",
    marginTop: 5,
  },
  date: {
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
