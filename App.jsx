import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useContext } from "react";
import { Image, Text, View } from "react-native";
import { CartContext, CartProvider } from "./src/context/CartContext";
import AdminScreen from "./src/screen/admin/AdminScreen";
import EditEmployeeScreen from "./src/screen/admin/employee/EditEmployeeScreen";
import EmployeeAddScreen from "./src/screen/admin/employee/EmployeeAddScreen";
import EmployeeDetailsScreen from "./src/screen/admin/employee/EmployeeDetailsScreen";
import EmployeesScreen from "./src/screen/admin/employee/EmployeeScreen";
import OrderDetailsScreen from "./src/screen/admin/orders/OrdersDetailsScreen";
import OrdersScreen from "./src/screen/admin/orders/OrdersScreen";
import ProductAddScreen from "./src/screen/admin/products/ProductAddScreen";
import ProductEditScreen from "./src/screen/admin/products/ProductEditScreen";
import ProductsScreen from "./src/screen/admin/products/ProductsScreen";
import EditStoreScreen from "./src/screen/admin/store/EditStoreScreen";
import StoreAddScreen from "./src/screen/admin/store/StoreAddScreen";
import StoreDetailsScreen from "./src/screen/admin/store/StoreDetailsScreen";
import StoreScreen from "./src/screen/admin/store/StoreScreen";
import AccountScreen from "./src/screen/AuthenticationScreen";
import CartScreen from "./src/screen/CartScreen";
import HomeScreen from "./src/screen/HomeScreen";
import ProductDetailsScreen from "./src/screen/ProductDetailsScreen";
import ReorderScreen from "./src/screen/ReorderScreen";
import UserRegistrationScreen from "./src/screen/UserRegistrationScreen";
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
        name="UserAccountScreen"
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
          <Stack.Screen
            name="Home"
            component={HomeTabs}
            options={{ title: "Главная" }}
          />
          <Stack.Screen
            name="AdminScreen"
            component={AdminScreen}
            options={{ title: "Управление" }}
          />
          <Stack.Screen
            name="EMPLOYEES"
            component={EmployeesScreen}
            options={{ title: "Сотрудники" }}
          />
          <Stack.Screen
            name="EmployeeDetailsScreen"
            component={EmployeeDetailsScreen}
            options={{ title: "Информация о сотруднике" }}
          />
          <Stack.Screen
            name="EmployeeAddScreen"
            component={EmployeeAddScreen}
            options={{ title: "Информация о сотруднике" }}
          />
          <Stack.Screen
            name="EditEmployeeScreen"
            component={EditEmployeeScreen}
            options={{ title: "Изменение Сотрудника" }}
          />
          <Stack.Screen
            name="EditStoreScreen"
            component={EditStoreScreen}
            options={{ title: "Изменение Магазина" }}
          />
          <Stack.Screen
            name="StoreDetailsScreen"
            component={StoreDetailsScreen}
            options={{ title: "Детали Магазина" }}
          />
          <Stack.Screen
            name="StoreScreen"
            component={StoreScreen}
            options={{ title: "Магазины" }}
          />
          <Stack.Screen
            name="StoreAddScreen"
            component={StoreAddScreen}
            options={{ title: "Магазины" }}
          />

          <Stack.Screen
            name="ProductsScreen"
            component={ProductsScreen}
            options={{ title: "Товары" }}
          />
          <Stack.Screen
            name="ProductEditScreen"
            component={ProductEditScreen}
            options={{ title: "Товар" }}
          />
          <Stack.Screen
            name="ProductAddScreen"
            component={ProductAddScreen}
            options={{ title: "Товар" }}
          />
          <Stack.Screen
            name="OrdersScreen"
            component={OrdersScreen}
            options={{ title: "Заказы" }}
          />
          <Stack.Screen
            name="OrdersDetailsScreen"
            component={OrderDetailsScreen}
            options={{ title: "Заказ" }}
          />
          <Stack.Screen
            name="UserRegistrationScreen"
            component={UserRegistrationScreen}
            options={{ title: "Заказ" }}
          />
        </Stack.Navigator>
      </CartProvider>
    </NavigationContainer>
    //
  );
};

export default App;
