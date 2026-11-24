import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Task } from './types/Todo';
import Row from './components/Row';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [input, setInput] = useState<string>("")
  const addTodo () => {
    if (!input.trim()) return

    const id = tasks.length
    const task: Task= {id, text: input,completed: 0 }
    setTasks([...tasks, task])
    setInput("")
    console.log("Adding")
  }

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <TextInput
          value={input}
          placeholder='Add new task'
          onChangeText={setInput}
          onSubmitEditing={addTodo}
        />
      </View>
      <FlatList<Task>
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Row item={item} />}
      />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'stretch',
    justifyContent: 'center',
  },
});
