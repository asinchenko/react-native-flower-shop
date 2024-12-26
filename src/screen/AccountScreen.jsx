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
import { isAuthenticatedAtom, userEmailAtom } from "../context/authAtoms";
import AdminScreen from "./admin/AdminScreen";

const AuthenticationScreen = () => {
  const navigation = useNavigation();
  const [isAuthenticated, setIsAuthenticated] = useAtom(isAuthenticatedAtom);
  const [userEmail, setUserEmail] = useAtom(userEmailAtom);
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (userEmail && password) {
      setIsAuthenticated(true);
      console.log("User logged in!");
    } else {
      console.log("Please fill in all fields.");
    }
  };

  return (
    <View style={styles.container}>
      {isAuthenticated ? (
        <>
          {/* <UserAccountScreen /> */}
          <AdminScreen navigation={navigation} />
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
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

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
  logoutButton: {
    backgroundColor: "#4CAF50",
  },
  buttonText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
  },
});

export default AuthenticationScreen;
