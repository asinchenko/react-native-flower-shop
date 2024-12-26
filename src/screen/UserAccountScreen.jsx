import { useNavigation } from "@react-navigation/native";
import { useAtom } from "jotai";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { isAuthenticatedAtom, userEmailAtom } from "../context/authAtoms";
import { fonts } from "../utils/fonts";

const AccountScreen = () => {
  const navigation = useNavigation();
  const handleNavigation = (route) => {
    navigation.navigate(route);
  };
  const [isAuthenticated, setIsAuthenticated] = useAtom(isAuthenticatedAtom);
  const [userEmail, setUserEmail] = useAtom(userEmailAtom);
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail("");
    console.log("User logged out!");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* User Profile Section */}
      <View style={styles.profileContainer}>
        <Image
          source={{
            uri: "https://res.cloudinary.com/dlc5c1ycl/image/upload/v1710567613/cwlk21f74nd9iamrlzkh.png",
          }}
          style={styles.profileImage}
        />
        <Text style={styles.userName}>John Doe</Text>
        <Text style={styles.userEmail}>{userEmail}</Text>
      </View>

      {/* Options */}
      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={styles.option}
          onPress={() => handleNavigation("CART")}
        >
          <Text style={styles.optionText}>My Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.option}
          onPress={() => handleNavigation("Addresses")}
        >
          <Text style={styles.optionText}>Manage Addresses</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.option}
          onPress={() => handleNavigation("PaymentMethods")}
        >
          <Text style={styles.optionText}>Payment Methods</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.option}
          onPress={() => handleNavigation("HelpCenter")}
        >
          <Text style={styles.optionText}>Help Center</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default AccountScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 40,
    backgroundColor: "#F9F9F9",
  },
  profileContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  profileImage: {
    height: 100,
    width: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  userName: {
    fontSize: 22,
    fontFamily: fonts.medium,
    fontWeight: "700",
    color: "#444444",
  },
  userEmail: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: "#797979",
    marginVertical: 5,
  },
  optionsContainer: {
    marginTop: 30,
  },
  option: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  optionText: {
    fontSize: 18,
    fontFamily: fonts.medium,
    fontWeight: "700",
    color: "#444444",
  },
  logoutButton: {
    backgroundColor: "#E96E6E",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  logoutText: {
    fontSize: 18,
    fontFamily: fonts.medium,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
  },
});
