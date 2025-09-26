// CLIENTE: Componente para mostrar y manejar TODOs individuales

'use client';

import { Todo } from '@/types';

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: number, completed: boolean) => void;
    onDelete: (id: number) => void;
    isLoading?: boolean;
}

export default function TodoItem({ todo, onToggle, onDelete, isLoading }: TodoItemProps) {
    const handleToggle = () => {
        if (!isLoading) {
            onToggle(todo.id, !todo.completed);
        }
    };

    const handleDelete = () => {
        if (!isLoading && confirm('¿Estás seguro de que quieres eliminar este TODO?')) {
            onDelete(todo.id);
        }
    };

    return (
        <div className={`
      flex items-center justify-between p-4 border rounded-lg transition-all duration-200
      ${todo.completed ? 'bg-green-50 border-green-200' : 'border-gray-200'}
      ${isLoading ? 'opacity-50 pointer-events-none' : 'hover:shadow-md'}
    `}>
            <div className="flex items-center space-x-3 flex-1">
                <button
                    onClick={handleToggle}
                    disabled={isLoading}
                    className={`
            w-5 h-5 rounded border-2 flex items-center justify-center transition-colors
            ${todo.completed
                            ? 'bg-green-500 border-green-500 text-black'
                            : 'border-gray-300 hover:border-green-400'
                        }
            ${isLoading ? 'cursor-not-allowed' : 'cursor-pointer'}
          `}
                >
                    {todo.completed && (
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    )}
                </button>

                <div className="flex-1">
                    <p className={`
            text-sm font-medium transition-all
            ${todo.completed ? 'text-gray-900' : 'text-gray-500'}
          `}>
                        {todo.title}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                        Creado: {new Date(todo.createdAt).toLocaleDateString()}
                        {todo.updatedAt && ` • Actualizado: ${new Date(todo.updatedAt).toLocaleDateString()}`}
                    </p>
                </div>
            </div>

            <button
                onClick={handleDelete}
                disabled={isLoading}
                className={`
          ml-4 p-2 text-red-500 hover:bg-red-50 rounded transition-colors
          ${isLoading ? 'cursor-not-allowed opacity-50' : 'hover:text-red-700'}
        `}
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            </button>
        </div>
    );
}