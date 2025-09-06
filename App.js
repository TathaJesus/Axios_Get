import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet, Button } from "react-native";
import api from './src/devices/api';

export default function App() {
  const [users, setUsers] = useState([]);

  const API = "http://10.110.12.26:3000/users";

  // Função para buscar usuários
  async function fetchUsers() {
    try {
      const response = await api.get(API);
      setUsers(response.data);
    } catch (error) {
      console.error("Error GET:", error.message);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  // Renderizar lista de usuários
  const _render = () => {
    return users.map((item) => (
      <View key={item.id}>
        <Text style={styles.item}>
          ID: {item.id} Nome: {item.name} Email: {item.email}
        </Text>
      </View>
    ));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>GET - Listar Usuários</Text>
      <Button title="Recarregar Lista" onPress={fetchUsers} />
      <ScrollView>{_render()}</ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  item: { fontSize: 12, marginTop: 10 }
});