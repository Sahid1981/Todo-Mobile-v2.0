import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import type { Task } from './types/Todo';
import Row from './components/Row';
import AddTask from './components/AddTask';
import useTodos from './hooks/useTodos';

export default function App() {
  const { tasks, addTodo, removeTodo, toggleTodo } = useTodos()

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
              removeTodo={removeTodo}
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
