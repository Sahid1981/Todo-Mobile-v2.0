import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import { Task } from '../types/Todo'

interface TodoItemProps {
    item: Task,
    toggleTodo: (id: number) => void
    removeTodo: (id: number) => void
}

export default function Row({ item, toggleTodo, removeTodo }: TodoItemProps) {
    return (
        <View style={styles.todoItem}>
            <TouchableOpacity
                style={{ flex: 1 }}
                onPress={() => toggleTodo(item.id)}
                onLongPress={() => removeTodo(item.id)}
                accessibilityRole="button"
                accessibilityLabel={item.completed
                    ? `Mark ${item.text} as incomplete`
                    : `Mark ${item.text} as completed`}
            >
                <Text 
                    key={item.completed} 
                    style={[
                        styles.todoText,
                        item.completed === 1 && styles.completedText
                    ]}>
                    {item.text}
                </Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    todoItem: {
        flexDirection: 'row',
        backgroundColor: '#f5f5f5',
        padding: 4,
        margin: 4,
        borderColor: '#c1c0c0',
        borderWidth: 8,
        borderRadius: 8,
        marginBottom: 10,
        alignItems: 'center',
    },
    todoText: {
        flex: 1,
        color: '#000',
        textDecorationLine: 'none',
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#c7c7c7',
    },

})
