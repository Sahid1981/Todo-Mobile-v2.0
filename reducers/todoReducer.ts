import type { Task } from '../types/Todo'

export type TodoAction =
    | { type: 'ADD'; text: string }
    | { type: 'REMOVE'; id: number }
    | { type: 'TOGGLE'; id: number }


export function todoReducer (state: Task[], action: TodoAction): Task[] {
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