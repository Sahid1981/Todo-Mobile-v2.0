import { StykeSheet, View, Text } from 'react-native'
import { Task } from '../types/Todo'
import { TouchableOpacity } from 'react-native'

interface TodoItemProps {
    item: Task
    deleteTodo: (id: number) => Promise<void>;
    toggleTodo: (id: number, completed: number) => Promise<void>
}

export default function Row({item, deleteTodo, toggleTodo }: TodoItemProps) {
    return (
        <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => toggleTodo(item.id, item.completed)}
            accesbilityRole="button"
            accessibilityLabel={item.completed
                ? `Mark ${item.text} as incomplete`
                : `Mark ${item.text} as completed`}
        >
            <Text style={[
                styles.todoText,
                item.completed && styles.completedText
            ]}>
                {item.text}
            </Text>
        </TouchableOpacity>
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
        color: 'black',
    },
})