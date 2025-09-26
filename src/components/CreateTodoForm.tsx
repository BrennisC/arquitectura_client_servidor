// CLIENTE: Componente para crear nuevos TODOs

'use client';

import { useState } from 'react';

interface CreateTodoFormProps {
    userId: number;
    onCreateTodo: (title: string, userId: number) => void;
    isLoading?: boolean;
}

export default function CreateTodoForm({ userId, onCreateTodo, isLoading }: CreateTodoFormProps) {
    const [title, setTitle] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (title.trim() && !isLoading) {
            onCreateTodo(title.trim(), userId);
            setTitle('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mb-6">
            <div className="flex space-x-2">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Escribe un nuevo TODO..."
                    disabled={isLoading}
                    className={`flex-1 px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-blue-500 focus:border-transparent
            ${isLoading ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
          `}
                />
                <button
                    type="submit"
                    disabled={!title.trim() || isLoading}
                    className={`
            px-6 py-2 rounded-lg font-medium transition-colors
            ${(!title.trim() || isLoading)
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-blue-500 text-white hover:bg-blue-600'
                        }
          `}
                >
                    {isLoading ? (
                        <div className="flex items-center">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Creando...
                        </div>
                    ) : (
                        'Agregar'
                    )}
                </button>
            </div>
        </form>
    );
}