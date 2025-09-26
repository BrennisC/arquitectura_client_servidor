'use client';

import CreateTodoForm from '@/components/CreateTodoForm';
import Navigation from '@/components/Navigation';
import TodoItem from '@/components/TodoItem';
import { TodoService, UserService } from '@/services/api';
import { Todo, User } from '@/types';
import { useEffect, useState } from 'react';

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
    const [userTodos, setUserTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadUsers();
    }, []);

    useEffect(() => {
        if (selectedUserId) {
            loadUserTodos(selectedUserId);
        } else {
            setUserTodos([]);
        }
    }, [selectedUserId]);

    const loadUsers = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await UserService.getUsers();
            if (response.success && response.data) {
                setUsers(response.data);
                if (response.data.length > 0 && !selectedUserId) {
                    setSelectedUserId(response.data[0].id);
                }
            } else {
                setError(response.error || 'Error cargando usuarios');
            }
        } catch (err) {
            setError('Error de conectividad');
        } finally {
            setLoading(false);
        }
    };

    const loadUserTodos = async (userId: number) => {
        try {
            const response = await TodoService.getTodos(userId);
            if (response.success && response.data) {
                setUserTodos(response.data);
            } else {
                setError(response.error || 'Error cargando TODOs');
            }
        } catch (err) {
            setError('Error cargando TODOs');
        }
    };

    const handleCreateTodo = async (title: string, userId: number) => {
        setActionLoading(true);
        try {
            const response = await TodoService.createTodo({ title, userId });
            if (response.success) {
                await loadUserTodos(userId);
                await loadUsers();
            } else {
                setError(response.error || 'Error creando TODO');
            }
        } catch (err) {
            setError('Error creando TODO');
        } finally {
            setActionLoading(false);
        }
    };

    const handleToggleTodo = async (todoId: number, completed: boolean) => {
        setActionLoading(true);
        try {
            const response = await TodoService.updateTodo({ todoId, completed });
            if (response.success && selectedUserId) {
                await loadUserTodos(selectedUserId);
                await loadUsers();
            } else {
                setError(response.error || 'Error actualizando TODO');
            }
        } catch (err) {
            setError('Error actualizando TODO');
        } finally {
            setActionLoading(false);
        }
    };

    const handleDeleteTodo = async (todoId: number) => {
        setActionLoading(true);
        try {
            const response = await TodoService.deleteTodo(todoId);
            if (response.success && selectedUserId) {
                await loadUserTodos(selectedUserId);
                await loadUsers();
            } else {
                setError(response.error || 'Error eliminando TODO');
            }
        } catch (err) {
            setError('Error eliminando TODO');
        } finally {
            setActionLoading(false);
        }
    };

    const selectedUser = users.find(user => user.id === selectedUserId);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
                <Navigation users={users} currentUserId={selectedUserId || undefined} />
                <div className="flex justify-center items-center min-h-[60vh]">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                        <p className="text-gray-600">Cargando usuarios...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <Navigation users={users} currentUserId={selectedUserId || undefined} />

            <div className="max-w-7xl mx-auto px-4 py-8">
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-700">{error}</p>
                        <button
                            onClick={() => setError(null)}
                            className="text-red-500 text-sm hover:text-red-700 mt-2"
                        >
                            Cerrar
                        </button>
                    </div>
                )}

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Lista de Usuarios */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                👥 Usuarios
                            </h2>

                            <div className="space-y-3">
                                {users.map(user => (
                                    <button
                                        key={user.id}
                                        onClick={() => setSelectedUserId(user.id)}
                                        className={`
                                            w-full p-4 rounded-lg text-left transition-all duration-200 border
                                            ${selectedUserId === user.id
                                                ? 'bg-blue-50 border-blue-200 shadow-sm'
                                                : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                                            }
                                        `}
                                    >
                                        <h3 className="font-semibold text-gray-900">{user.name}</h3>
                                        <p className="text-sm text-gray-600">{user.email}</p>
                                        <div className="flex items-center mt-2 text-xs">
                                            <span className={`
                                                px-2 py-1 rounded-full
                                                ${user.todos.length > 0 ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'}
                                            `}>
                                                {user.todos.length} TODOs
                                            </span>
                                            <span className="ml-2 px-2 py-1 rounded-full bg-green-100 text-green-800">
                                                {user.todos.filter(todo => todo.completed).length} completados
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        {selectedUser ? (
                            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                    📝 TODOs de {selectedUser.name}
                                </h2>

                                <CreateTodoForm
                                    userId={selectedUser.id}
                                    onCreateTodo={handleCreateTodo}
                                    isLoading={actionLoading}
                                />

                                <div className="space-y-3">
                                    {userTodos.length === 0 ? (
                                        <div className="text-center py-12 text-black">
                                            <div className="text-4xl mb-4">📝</div>
                                            <p>No hay TODOs para este usuario.</p>
                                            <p className="text-sm">¡Crea el primero usando el formulario de arriba!</p>
                                        </div>
                                    ) : (
                                        userTodos.map(todo => (
                                            <TodoItem
                                                key={todo.id}
                                                todo={todo}
                                                onToggle={handleToggleTodo}
                                                onDelete={handleDeleteTodo}
                                                isLoading={actionLoading}
                                            />
                                        ))
                                    )}
                                </div>

                                {userTodos.length > 0 && (
                                    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                                        <h3 className="font-semibold text-gray-800 mb-2">Estadísticas:</h3>
                                        <div className="grid grid-cols-3 gap-4 text-center text-sm">
                                            <div>
                                                <div className="text-2xl font-bold text-blue-600">{userTodos.length}</div>
                                                <div className="text-gray-600">Total</div>
                                            </div>
                                            <div>
                                                <div className="text-2xl font-bold text-green-600">
                                                    {userTodos.filter(todo => todo.completed).length}
                                                </div>
                                                <div className="text-gray-600">Completados</div>
                                            </div>
                                            <div>
                                                <div className="text-2xl font-bold text-orange-600">
                                                    {userTodos.filter(todo => !todo.completed).length}
                                                </div>
                                                <div className="text-gray-600">Pendientes</div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                                <div className="text-center py-12 text-gray-500">
                                    <div className="text-4xl mb-4">👈</div>
                                    <p>Selecciona un usuario para ver sus TODOs</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}