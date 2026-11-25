import { useState } from 'react'
import { Button, StyleSheet, TextInput, View } from 'react-native'

interface AddTaskProbs {
    addTodo: (text:string) => void
}

export default function AddTask({ addTodo }: AddTaskProbs)  {
    const [input, setInput] = useState<string>('')

    const save = () => {
        if(!input.trim()) return
        addTodo(input.trim())
        setInput('')
    }

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                value={input}
                placeholder='Enter task'
                onChangeText={setInput}
                onSubmitEditing={save}
            />
            <Button title='Save' onPress={save} />
        </View> 
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    input: {
        flex: 1,
    },
})