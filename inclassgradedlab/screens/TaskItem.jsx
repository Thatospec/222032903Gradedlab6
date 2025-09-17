import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function TaskItem({ task, onDelete }) {
  return (
    <View style={styles.taskItem}>
      <Text>{task.name}</Text>
      <Button title="Delete" onPress={() => onDelete(task.id)} />
    </View>
  );
}

const styles = StyleSheet.create({
  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    marginVertical: 5,
    borderWidth: 1,
    borderRadius: 5
  }
});
