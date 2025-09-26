// CLIENTE: Componente de navegación para cambiar entre usuarios

'use client';

import { User } from '@/types';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

interface NavigationProps {
    users?: User[];
    currentUserId?: number;
}

export default function Navigation({ users = [], currentUserId }: NavigationProps) {
    const router = useRouter();
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <nav className="bg-white shadow-sm border-b mb-8">
            <div className="max-w-4xl mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo / Título */}
                    <div className="flex items-center">
                        <Link
                            href="/"
                            className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
                        >
                            📝 TODO App
                        </Link>
                    </div>

                    {/* Navegación principal */}
                    <div className="flex space-x-8">
                        <Link
                            href="/"
                            className={`
                px-3 py-2 text-sm font-medium transition-colors rounded-md
                ${isActive('/')
                                    ? 'text-blue-600 bg-blue-50'
                                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                                }
              `}
                        >
                            🏠 Inicio
                        </Link>

                        <Link
                            href="/users"
                            className={`
                px-3 py-2 text-sm font-medium transition-colors rounded-md
                ${isActive('/users')
                                    ? 'text-blue-600 bg-blue-50'
                                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                                }
              `}
                        >
                            👥 Todos los TODOs
                        </Link>
                    </div>
                </div>

                {/* Selector de usuarios */}
                {users.length > 0 && (
                    <div className="pb-4">
                        <div className="flex flex-wrap gap-2">
                            <span className="text-sm text-gray-600 py-2">Ver TODOs de:</span>
                            {users.map((user) => (
                                <Link
                                    key={user.id}
                                    href={`/users?userId=${user.id}`}
                                    className={`
                    px-3 py-1 text-xs rounded-full transition-colors
                    ${currentUserId === user.id
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }
                  `}
                                >
                                    {user.name} ({user.todos.length})
                                </Link>
                            ))}
                            <Link
                                href="/users"
                                className={`
                  px-3 py-1 text-xs rounded-full transition-colors
                  ${!currentUserId
                                        ? 'bg-green-500 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }
                `}
                            >
                                Todos
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}