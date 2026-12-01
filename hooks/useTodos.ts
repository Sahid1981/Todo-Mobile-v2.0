import { useReducer } from 'react'
import { todoReducer } from '../reducers/todoReducer' 

export default function useTodos() {
    const [tasks, dispatch] = useReducer(todoReducer, [])
    const addTodo = (text: string) => dispatch({ type: 'ADD', text})
    const removeTodo = (id: number) => dispatch({ type: 'REMOVE', id })
    const toggleTodo = (id: number) => dispatch({ type: 'TOGGLE', id })

    return { tasks, addTodo, removeTodo, toggleTodo }
}
