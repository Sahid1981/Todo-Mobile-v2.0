import { StykeSheet, View, Text } from 'react-native'
import { Task } from '../types/Todo'

interface TodoItemProps {
    item: Task
}

export default function Row({item}: TodoItemProps) {
    return (
        <View style={styles.todoItem}>
            <Text style={StyleSheet.todoText}>{item.text}</Text>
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
        color: 'black',
    },
})