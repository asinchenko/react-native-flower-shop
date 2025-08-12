import React from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";

const EmployeeDetailsScreen = ({ route, navigation }) => {
  const { employee, stores, positions } = route.params; // Передаем getStoreName из предыдущего экрана

  const handleContact = () => {
    Alert.alert(
      "Связаться",
      `Вы хотите связаться с ${employee.first_name} ${employee.last_name}?`
    );
  };

  const getStoreName = (storeId) => {
    const store = stores.find((s) => s.store_id === storeId);
    return store ? store.address : "Неизвестный магазин";
  };
  const getPositionName = (posId) => {
    const position = positions.find((s) => s.position_id === posId);
    return position ? position.position_name : "Неизвестная позиция";
  };

  const handleDelete = () => {
    Alert.alert(
      "Удалить сотрудника",
      `Вы уверены, что хотите удалить ${employee.first_name} ${employee.last_name}?`,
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
    navigation.navigate("EditEmployeeScreen", { employee });
  };

  return (
    <LinearGradient colors={["#FEE2E2", "#FFFBFC"]} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back-outline" size={30} color="#FF6F61" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Информация о сотруднике</Text>
      </View>

      {/* Employee Info Card */}
      <View style={styles.card}>
        <Image
          source={{
            uri: "https://winaero.com/blog/wp-content/uploads/2018/08/Windows-10-user-icon-big.png",
          }}
          style={styles.avatar}
        />
        <Text style={styles.name}>
          {employee.first_name} {employee.last_name}
        </Text>
        <Text style={styles.position}>
          {getPositionName(employee.position)}
        </Text>
        <View style={styles.infoRow}>
          <Icon name="storefront-outline" size={18} color="#888" />
          <Text style={styles.infoText}>
            Магазин: {getStoreName(employee.store)}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Icon name="calendar-outline" size={18} color="#888" />
          <Text style={styles.infoText}>
            Дата начала работы: {employee.start_date}
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={handleContact}>
          <Icon name="chatbox-ellipses-outline" size={34} color="#4CAF50" />
          <Text style={styles.actionButtonText}>Связаться</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={handleEdit}>
          <Icon name="pencil-outline" size={34} color="#FFC107" />
          <Text style={styles.actionButtonText}>Редактировать</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={handleDelete}>
          <Icon name="trash-outline" size={34} color="#E96E6E" />
          <Text style={styles.actionButtonText}>Удалить</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FF6F61",
    marginLeft: 10,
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
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FF6F61",
    marginBottom: 10,
  },
  position: {
    fontSize: 18,
    color: "#555",
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 16,
    color: "#555",
    marginLeft: 8,
  },
  actionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 12,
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
    marginTop: 5,
  },
});

export default EmployeeDetailsScreen;
