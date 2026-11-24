import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Task } from './types/Todo';
import Row from './components/Row';
import * as SQLite from 'expo-sqlite'

export default function App() {
  const[db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
  const [tasks, setTasks] = useState<Task[]>([])
  const [input, setInput] = useState<string>("")

    useEffect(() => {
      const initDB = async () => {
        const database= await SQLite.openDatabaseAsync('tasks.db');
        setDb(database);

        await database.execAsync(`
          CREATE TABLE IF NOT EXISTS todos (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          text TEXT NOT null,
          completed INTEGER DEFAULT 0
          );
        `);
        loadTodos(database)
      };
      
      initDB();
    }, [])

  const loadTodos = async (database: SQLite.SQLiteDatabase) => {
    const result = await database.getAllAsync<Task>('SELECT * FROM todos ORDER BY id DESC');
    setTasks(result); 
  }

  const addTodo = async () => {
    if (!input.trim() || !db) return;

    await db.runAsync('INSERT INTO todos (text) VALUES (?)', input);
    setInput("");
    loadTodos(db);
  };

  const deleteTodo = async (id: number) => {
    if (!db) return;
    await db.runAsync('DELETE FROM todos WHERE id = ?', id);
    loadTodos(db);
  };

  const toggleTodo = async (id:number, completed: number) => {
    if (!db) return;
    await db.runAsync('UPDATE todos SET completed = ? WHERE id = ?', completed ? 0 : 1, id);
    loadTodos(db);
  };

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
        renderItem={({ item }) => <Row item={item} deleteTodo={deleteTodo}/>}
      />
      <StatusBar style="auto" />
      <Text style={styles.todoText}>{item.text}</Text>
        <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteTodo(item.id)}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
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
  deleteButton: {
    backgroundColor: '#ff3b30',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  deleteButtonText: {
    color:'white',
    fontWeight: '600',
  }
});
