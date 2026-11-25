import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import type { Task } from './types/Todo';
import Row from './components/Row';
import * as SQLite from 'expo-sqlite'

export default function App() {
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
  const [tasks, setTasks] = useState<Task[]>([])
  const [input, setInput] = useState<string>("")

  useEffect(() => {
    const initDB = async () => {
      const database = await SQLite.openDatabaseAsync('tasks.db');
      setDb(database);

      // Create table if it doesn't exist
      await database.execAsync(`
        CREATE TABLE IF NOT EXISTS todos (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          text TEXT NOT NULL,
          completed INTEGER DEFAULT 0
        );
      `);
      loadTodos(database)
    };

    initDB();
  }, [])

  // Load todos from database
  const loadTodos = async (database: SQLite.SQLiteDatabase) => {
    const result = await database.getAllAsync<Task>('SELECT * FROM todos ORDER BY id DESC');
    setTasks(result);
  };

  const addTodo = async () => {
    if (!input.trim() || !db) return;

    await db.runAsync('INSERT INTO todos (text) VALUES (?)', input);
    setInput('');
    loadTodos(db);
  };

  const deleteTodo = async (id: number) => {
    if (!db) return;
    await db.runAsync('DELETE FROM todos WHERE id = ?', id);
    loadTodos(db);
  };

  const toggleTodo = async (id: number, completed: number) => {
    if (!db) return;
    await db.runAsync('UPDATE todos SET completed = ? WHERE id = ?', completed ? 0 : 1, id);
    loadTodos(db);
  };

  return (
    <SafeAreaProvider>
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
          renderItem={({ item }) => (
            <Row
              item={item}
              deleteTodo={deleteTodo}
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
  }
});
