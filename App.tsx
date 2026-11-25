import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Task } from './types/Todo';
import Row from './components/Row';
import AddTask from './components/AddTask';

const STORED_ID = 'tasks'

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const json = await AsyncStorage.getItem(STORED_ID)
        if (json !== null) {
          setTasks(JSON.parse(json))
        }
      } catch (e) {
        console.error
      }
    }
    loadTasks()
  }, [])

  const saveTasks = async (newTasks: Task[]) => {
    setTasks(newTasks)
    try {
      await AsyncStorage.setItem(STORED_ID, JSON.stringify(newTasks))
    } catch(e) {
      console.error(e)
    }
  }

  const addTodo = (text: string) => {
    const task: Task = { id: Date.now(), text, completed: 0 }
    saveTasks([...tasks, task])
  }

  const toggleTodo = (id: number) => {
    saveTasks(tasks.map(task =>
      task.id === id
      ? { ...task, completed: task.completed ? 0 : 1 }
      : task
    ))  
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.heading}>Todo list</Text>
        <AddTask addTodo={addTodo} />
        <FlatList<Task>
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Row
              item={item}
              toggleTodo={toggleTodo}
            />
          )}
        />
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'stretch',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 24,
    textAlign: 'center',
    marginVertical: 12,
  },
});
