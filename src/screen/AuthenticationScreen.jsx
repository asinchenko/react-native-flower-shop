import { useNavigation } from "@react-navigation/native";
import { useAtom } from "jotai";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { isAuthenticatedAtom, userDetailsAtom } from "../context/authAtoms";
import AdminScreen from "./admin/AdminScreen";
import UserAccountScreen from "./UserAccountScreen";

const AuthenticationScreen = () => {
  const navigation = useNavigation();
  const [isAuthenticated, setIsAuthenticated] = useAtom(isAuthenticatedAtom);
  const [userDetails, setUserDetails] = useAtom(userDetailsAtom);
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");

  const handleFetchUserDetails = async (accessToken) => {
    try {
      const aboutMe = await fetch("http://127.0.0.1:8000/api/users/me/", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`, // Ensure this matches Insomnia's token
        },
      });

      if (!aboutMe.ok) {
        const errorText = await aboutMe.text();
        throw new Error(`Failed to fetch user details: ${errorText}`);
      }

      const userData = await aboutMe.json();

      return userData;
    } catch (error) {
      console.error("Error fetching user details:", error.message);
      throw error;
    }
  };

  const handleLogin = async () => {
    if (!userEmail || !userPassword) {
      console.log("Please fill in all fields.");
      return;
    }

    try {
      // Request for authentication tokens
      const response = await fetch("http://127.0.0.1:8000/api/token/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: userEmail, password: userPassword }),
      });

      if (!response.ok) {
        throw new Error("Invalid credentials");
      }
      const data = await response.json();

      setIsAuthenticated({
        accessToken: data.access,
        refreshToken: data.refresh,
      });

      const userData = await handleFetchUserDetails(data.access);
      console.log(userData);
      // Set user details
      const combinedData = {
        ...userData, // Spread user data
        accessToken: data.access, // Add access token
        refreshToken: data.refresh, // Add refresh token
      };
      setUserDetails(combinedData);

      // Navigate based on user role
      if (userData.role === "admin") {
        //navigation.navigate("AdminScreen");
      } else {
        navigation.navigate("UserAccountScreen");
      }
    } catch (error) {
      console.error("Login failed:", error.message);
    }
  };

  return (
    <View style={styles.container}>
      {isAuthenticated && userDetails ? (
        <>
          {userDetails.role === "admin" ? (
            <AdminScreen navigation={navigation} />
          ) : (
            <UserAccountScreen navigation={navigation} />
          )}
        </>
      ) : (
        <>
          <Text style={styles.heading}>Log In</Text>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#aaa"
            value={userEmail}
            onChangeText={setUserEmail}
            keyboardType="email-address"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#aaa"
            value={userPassword}
            onChangeText={setUserPassword}
            secureTextEntry
          />
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.registerButton]}
            onPress={() => navigation.navigate("UserRegistrationScreen")}
          >
            <Text style={styles.buttonText}>Register</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

export default AuthenticationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
    paddingTop: 40,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#444",
  },
  input: {
    width: "100%",
    padding: 15,
    marginVertical: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
    fontSize: 16,
    borderColor: "#ccc",
    borderWidth: 1,
    color: "#333",
  },
  button: {
    width: "100%",
    paddingVertical: 15,
    borderRadius: 10,
    backgroundColor: "#E96E6E",
    alignItems: "center",
    marginTop: 20,
  },
  registerButton: {
    backgroundColor: "#4CAF50",
    marginTop: 10,
  },
  buttonText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
  },
});
