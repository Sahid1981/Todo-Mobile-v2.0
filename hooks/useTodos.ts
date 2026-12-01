import { useReducer } from 'react'
import type { Task } from '../types/Todo'

type TodoAction =
    | { type: 'ADD'; text: string }
    | { type: 'REMOVE'; id: number }
    | { type: 'TOGGLE'; id: number }


function todoReducer (state: Task[], action: TodoAction): Task[] {
    switch (action.type) {
        case 'ADD':
            return [...state, { id: Date.now(), text: action.text, completed: 0}]
        case 'REMOVE':
            return state.filter(task => task.id !== action.id)
        case 'TOGGLE':
            return state.map(task =>
                task.id === action.id
                    ?{ ...task, completed: task.completed ? 0 : 1 }
                    : task
            )
        default:
            return state
    }
}

export default function useTodos() {
    const [tasks, dispatch] = useReducer(todoReducer, [])
    const addTodo = (text: string) => dispatch({ type: 'ADD', text})
    const removeTodo = (id: number) => dispatch({ type: 'REMOVE', id })
    const toggleTodo = (id: number) => dispatch({ type: 'TOGGLE', id })

    return { tasks, addTodo, removeTodo, toggleTodo }
}
