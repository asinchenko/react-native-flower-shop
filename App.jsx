import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useContext } from "react";
import { Image, Text, View } from "react-native";
import { CartContext, CartProvider } from "./src/context/CartContext";
import AccountScreen from "./src/screen/AccountScreen";
import AdminScreen from "./src/screen/admin/AdminScreen";
import EmployeesScreen from "./src/screen/admin/EmployeeScreen";
import CartScreen from "./src/screen/CartScreen";
import HomeScreen from "./src/screen/HomeScreen";
import ProductDetailsScreen from "./src/screen/ProductDetailsScreen";
import ReorderScreen from "./src/screen/ReorderScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const MyHomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="HOME" component={HomeScreen} />
      <Stack.Screen name="PRODUCT_DETAILS" component={ProductDetailsScreen} />
    </Stack.Navigator>
  );
};
const HomeTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="HOME_STACK"
        component={MyHomeStack}
        options={{
          tabBarIcon: ({ focused, size }) => {
            if (focused) {
              return (
                <Image
                  source={require("./src/assets/focused/home.png")}
                  style={{
                    height: size,
                    width: size,
                    resizeMode: "center",
                  }}
                />
              );
            } else {
              return (
                <Image
                  source={require("./src/assets/normal/home.png")}
                  style={{
                    height: size,
                    width: size,
                    resizeMode: "center",
                  }}
                />
              );
            }
          },
        }}
      />
      <Tab.Screen
        name="REORDER"
        component={ReorderScreen}
        options={{
          tabBarIcon: ({ focused, size }) => {
            if (focused) {
              return (
                <Image
                  source={require("./src/assets/focused/reorder.png")}
                  style={{
                    height: size,
                    width: size,
                    resizeMode: "center",
                  }}
                />
              );
            } else {
              return (
                <Image
                  source={require("./src/assets/normal/reorder.png")}
                  style={{
                    height: size,
                    width: size,
                    resizeMode: "center",
                  }}
                />
              );
            }
          },
        }}
      />
      <Tab.Screen
        name="CART"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused, size }) => {
            const { cartItems } = useContext(CartContext);
            if (focused) {
              return (
                <View style={{ position: "relative" }}>
                  <Image
                    source={require("./src/assets/focused/shopping_cart.png")}
                    style={{
                      height: size,
                      width: size,
                      resizeMode: "center",
                    }}
                  />
                  <View
                    style={{
                      position: "absolute",
                      right: -3,
                      bottom: 22,
                      height: 14,
                      width: 14,
                      backgroundColor: "#E96E6E",
                      borderRadius: 7,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text style={{ color: "white", fontSize: 10 }}>
                      {cartItems.length}
                    </Text>
                  </View>
                </View>
              );
            } else {
              return (
                <View style={{ position: "relative" }}>
                  <Image
                    source={require("./src/assets/normal/shopping_cart.png")}
                    style={{
                      height: size,
                      width: size,
                      resizeMode: "center",
                    }}
                  />
                  <View
                    style={{
                      position: "absolute",
                      right: -3,
                      bottom: 22,
                      height: 14,
                      width: 14,
                      backgroundColor: "#C0C0C0",
                      borderRadius: 7,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text style={{ color: "white", fontSize: 10 }}>
                      {cartItems.length}
                    </Text>
                  </View>
                </View>
              );
            }
          },
        }}
      />
      <Tab.Screen
        name="ACCOUNT"
        component={AccountScreen}
        options={{
          tabBarIcon: ({ focused, size }) => {
            if (focused) {
              return (
                <Image
                  source={require("./src/assets/focused/account.png")}
                  style={{
                    height: size,
                    width: size,
                    resizeMode: "center",
                  }}
                />
              );
            } else {
              return (
                <Image
                  source={require("./src/assets/normal/account.png")}
                  style={{
                    height: size,
                    width: size,
                    resizeMode: "center",
                  }}
                />
              );
            }
          },
        }}
      />
    </Tab.Navigator>
  );
};
const App = () => {
  return (
    <NavigationContainer>
      <CartProvider>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeTabs} />
          <Stack.Screen name="Admin" component={AdminScreen} />
          <Stack.Screen
            name="EMPLOYEES"
            component={EmployeesScreen}
            options={{ title: "Сотрудники" }}
          />
        </Stack.Navigator>
      </CartProvider>
    </NavigationContainer>
    //
  );
};

export default App;
