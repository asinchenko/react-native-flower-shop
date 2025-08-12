import { useAtom } from "jotai";
import React from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { isAuthenticatedAtom, userDetailsAtom } from "../context/authAtoms";

const { width, height } = Dimensions.get("window");

const AccountScreen = ({ navigation }) => {
  const [isAuthenticated, setIsAuthenticated] = useAtom(isAuthenticatedAtom);
  const [userDetails, setUserDetails] = useAtom(userDetailsAtom);

  const accountOptions = [
    {
      id: "1",
      title: "Мои заказы",
      icon: "cart-outline",
      action: () => navigation.navigate("OrdersScreen"),
    },
    {
      id: "2",
      title: "Настройки",
      icon: "settings-outline",
      action: () => navigation.navigate("SettingsScreen"),
    },
  ];

  const renderOption = ({ item }) => (
    <TouchableOpacity style={styles.option} onPress={item.action}>
      <Icon name={item.icon} size={24} color="#FF6F61" />
      <Text style={styles.optionText}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Градиент */}
      <LinearGradient
        colors={["#FDF0F3", "#FFFBFC"]}
        style={styles.gradientBackground}
      />
      {/* Контент */}
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Профиль</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <Icon name="person-circle-outline" size={100} color="#FF6F61" />
          <Text style={styles.userName}>
            {userDetails.last_name} {userDetails.first_name}{" "}
            {userDetails.middle_name}
          </Text>
          <Text style={styles.userDetail}>Логин: {userDetails.username}</Text>
          <Text style={styles.userDetail}>
            Телефон: {userDetails.phone_number}
          </Text>
        </View>

        {/* Options List */}
        <FlatList
          data={accountOptions}
          renderItem={renderOption}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.optionList}
          showsVerticalScrollIndicator={false}
        />

        {/* Logout Button */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => setIsAuthenticated(false)}
        >
          <Icon name="log-out-outline" size={24} color="#FFFFFF" />
          <Text style={styles.logoutText}>Выйти из аккаунта</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AccountScreen;

const styles = StyleSheet.create({
  container: {
    position: "relative", // Обязательный стиль для наложения
    width: width,
    height: height,
  },
  gradientBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    width: width,
    height: height, // Убедиться, что покрывает весь экран
    zIndex: -1, // Под контентом
  },
  content: {
    padding: 20,
    position: "relative", // Чтобы сохранять относительное позиционирование для внутренних элементов
  },
  header: {
    marginVertical: 20,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FF6F61",
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  userName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333333",
    marginTop: 10,
  },
  userDetail: {
    fontSize: 16,
    color: "#666666",
    marginTop: 5,
  },
  optionList: {
    marginTop: 10,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  optionText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FF6F61",
    marginLeft: 10,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FF6F61",
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginLeft: 10,
    marginTop: "auto",
  },
});
