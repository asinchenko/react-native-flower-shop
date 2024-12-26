import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

// JSON-файл с сотрудниками (можно заменить на запрос к API)
const employeesData = [
  {
    id: 1,
    firstName: "Иван",
    lastName: "Петров",
    middleName: "Иванович",
    startDate: "2020-05-15",
    position: "Продавец",
    store: "Магазин №1",
  },
  {
    id: 2,
    firstName: "Алексей",
    lastName: "Сидоров",
    middleName: "Александрович",
    startDate: "2019-08-20",
    position: "Менеджер",
    store: "Магазин №2",
  },
  {
    id: 3,
    firstName: "Мария",
    lastName: "Иванова",
    middleName: "Александровна",
    startDate: "2021-11-01",
    position: "Администратор",
    store: "Магазин №3",
  },
];

const EmployeesScreen = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    // Имитация загрузки данных из JSON
    setEmployees(employeesData);
  }, []);

  const renderEmployee = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.lastName}</Text>
      <Text style={styles.cell}>{item.firstName}</Text>
      <Text style={styles.cell}>{item.middleName}</Text>
      <Text style={styles.cell}>{item.startDate}</Text>
      <Text style={styles.cell}>{item.position}</Text>
      <Text style={styles.cell}>{item.store}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Список сотрудников</Text>

      {/* Заголовок таблицы */}
      <View style={[styles.row, styles.header]}>
        <Text style={styles.headerCell}>Фамилия</Text>
        <Text style={styles.headerCell}>Имя</Text>
        <Text style={styles.headerCell}>Отчество</Text>
        <Text style={styles.headerCell}>Дата начала</Text>
        <Text style={styles.headerCell}>Должность</Text>
        <Text style={styles.headerCell}>Магазин</Text>
      </View>

      {/* Список сотрудников */}
      <FlatList
        data={employees}
        renderItem={renderEmployee}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
};

export default EmployeesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#444",
    marginBottom: 15,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 10,
    alignItems: "center",
  },
  header: {
    backgroundColor: "#E96E6E",
  },
  cell: {
    flex: 1,
    textAlign: "center",
    fontSize: 14,
    color: "#444",
  },
  headerCell: {
    flex: 1,
    textAlign: "center",
    fontSize: 14,
    fontWeight: "bold",
    color: "#fff",
  },
});
