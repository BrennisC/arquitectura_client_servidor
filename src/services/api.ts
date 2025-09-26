// CLIENTE: Servicios para interactuar con la API
// Este archivo abstrae las llamadas HTTP y las hace reutilizables

import { ApiResponse, CreateTodoRequest, CreateUserRequest, Todo, UpdateTodoRequest, User } from '@/types';

const API_BASE = '/api';

async function handleApiResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const data = await response.json();
    return data;
}

export class UserService {
    static async getUsers(): Promise<ApiResponse<User[]>> {
        try {
            const response = await fetch(`${API_BASE}/users`);

            console.log(response);
            return await handleApiResponse<User[]>(response);
        } catch (error) {
            return {
                success: false,
                error: 'Error de conectividad con el servidor'
            };
        }
    }

    static async createUser(userData: CreateUserRequest): Promise<ApiResponse<User>> {
        try {
            const response = await fetch(`${API_BASE}/users`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData)
            });
            return await handleApiResponse<User>(response);
        } catch (error) {
            return {
                success: false,
                error: 'Error creando usuario'
            };
        }
    }
}

export class TodoService {
    static async getTodos(userId?: number): Promise<ApiResponse<Todo[]>> {
        try {
            const url = userId
                ? `${API_BASE}/todos?userId=${userId}`
                : `${API_BASE}/todos`;

            const response = await fetch(url);
            return await handleApiResponse<Todo[]>(response);
        } catch (error) {
            return {
                success: false,
                error: 'Error obteniendo TODOs'
            };
        }
    }

    static async createTodo(todoData: CreateTodoRequest): Promise<ApiResponse<Todo>> {
        try {
            const response = await fetch(`${API_BASE}/todos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(todoData)
            });
            return await handleApiResponse<Todo>(response);
        } catch (error) {
            return {
                success: false,
                error: 'Error creando TODO'
            };
        }
    }

    static async updateTodo(updateData: UpdateTodoRequest): Promise<ApiResponse<Todo>> {
        try {
            const response = await fetch(`${API_BASE}/todos`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updateData)
            });
            return await handleApiResponse<Todo>(response);
        } catch (error) {
            return {
                success: false,
                error: 'Error actualizando TODO'
            };
        }
    }

    static async deleteTodo(todoId: number): Promise<ApiResponse<Todo>> {
        try {
            const response = await fetch(`${API_BASE}/todos?id=${todoId}`, {
                method: 'DELETE'
            });
            return await handleApiResponse<Todo>(response);
        } catch (error) {
            return {
                success: false,
                error: 'Error eliminando TODO'
            };
        }
    }

    // Alternar estado de completado de un TODO
    static async toggleTodo(todoId: number, completed: boolean): Promise<ApiResponse<Todo>> {
        return this.updateTodo({ todoId, completed });
    }
}