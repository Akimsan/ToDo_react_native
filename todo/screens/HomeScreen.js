// screens/HomeScreen.js
import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
import { db } from "../firebaseConfig";
import { collection, addDoc, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import TodoItem from "../components/TodoItem";

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "todos"), (snapshot) => {
      setTodos(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const addTodo = async () => {
    if (task.trim() === "") return;
    await addDoc(collection(db, "todos"), { task });
    setTask("");
  };

  const deleteTodo = async (id) => {
    await deleteDoc(doc(db, "todos", id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔥 Firebase ToDo App</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter a task..."
        value={task}
        onChangeText={setTask}
      />
      <Button title="Add Task" onPress={addTodo} />
      <FlatList
        data={todos}
        renderItem={({ item }) => (
          <TodoItem item={item} onDelete={deleteTodo} />
        )}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
