// TIPOS: Definiciones de TypeScript para mantener consistencia
// entre el cliente y el servidor

export interface Todo {
    id: number;
    title: string;
    completed: boolean;
    userId: number;
    createdAt: string;
    updatedAt?: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    todos: Todo[];
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface CreateTodoRequest {
    title: string;
    userId: number;
}

export interface UpdateTodoRequest {
    todoId: number;
    completed?: boolean;
    title?: string;
}

export interface CreateUserRequest {
    name: string;
    email: string;
}