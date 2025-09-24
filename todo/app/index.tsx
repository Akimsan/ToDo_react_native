import React, { useState, useEffect } from "react";
import { View, Text, TextInput, FlatList, StyleSheet, TouchableOpacity, Image, Button } from "react-native";
import { db } from "../firebaseConfig";
import { collection, addDoc, onSnapshot, deleteDoc, doc, setDoc } from "firebase/firestore";

export default function Index() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Fetch todos from Firebase
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "todos"), (snapshot) => {
      setTodos(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const addTodo = async () => {
    if (!task.trim()) return;
    await addDoc(collection(db, "todos"), { task, completed: false });
    setTask("");
  };

  const deleteTodo = async (id: string) => {
    await deleteDoc(doc(db, "todos", id));
  };

  const toggleComplete = async (id: string, completed: boolean) => {
    await setDoc(doc(db, "todos", id), { completed: !completed }, { merge: true });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Firebase ToDo App</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter a task..."
        value={task}
        onChangeText={setTask}
      />
      <Button title="Add Task" onPress={addTodo} />

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            {/* Tap text to toggle complete */}
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() => toggleComplete(item.id, item.completed)}
            >
              <Text
                style={[
                  styles.text,
                  item.completed ? { textDecorationLine: "line-through", color: "#888" } : {},
                ]}
              >
                {item.task}
              </Text>
            </TouchableOpacity>

            {/* Delete icon */}
            <TouchableOpacity onPress={() => deleteTodo(item.id)}>
              <Image
                source={require("../assets/images/icon.png")} // Replace with your local icon path
                style={{ width: 24, height: 24 }}
              />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 10, borderRadius: 5 },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    marginVertical: 5,
    backgroundColor: "#f9f9f9",
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  text: { fontSize: 18 },
});
