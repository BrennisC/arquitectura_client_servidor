let users = [
    {
        id: 1,
        name: 'Alice',
        email: 'alice@example.com',
        todos: [
            { id: 1, title: 'Completar proyecto', completed: false, userId: 1, createdAt: new Date().toISOString() },
            { id: 2, title: 'Revisar emails', completed: true, userId: 1, createdAt: new Date().toISOString() }
        ]
    },
    {
        id: 2,
        name: 'Bob',
        email: 'bob@example.com',
        todos: [
            { id: 3, title: 'Ir al gimnasio', completed: false, userId: 2, createdAt: new Date().toISOString() }
        ]
    },
    {
        id: 3,
        name: 'Charlie',
        email: 'charlie@example.com',
        todos: []
    }
];

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');

        let allTodos = users.flatMap(user => user.todos);

        // Filtrar por usuario si se especifica
        if (userId) {
            allTodos = allTodos.filter(todo => todo.userId === parseInt(userId));
        }

        // Simulamos latencia de red
        await new Promise(resolve => setTimeout(resolve, 300));

        return new Response(JSON.stringify({
            success: true,
            data: allTodos,
            message: `TODOs obtenidos ${userId ? `para el usuario ${userId}` : 'para todos los usuarios'}`
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (error) {
        return new Response(JSON.stringify({
            success: false,
            error: 'Error obteniendo TODOs'
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { title, userId } = body;

        // Validación del servidor
        if (!title || !userId) {
            return new Response(JSON.stringify({
                success: false,
                error: 'Título y userId son requeridos'
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Buscar el usuario
        const user = users.find(u => u.id === parseInt(userId));
        if (!user) {
            return new Response(JSON.stringify({
                success: false,
                error: 'Usuario no encontrado'
            }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const newTodo = {
            id: Date.now(),
            title: title.trim(),
            completed: false,
            userId: parseInt(userId),
            createdAt: new Date().toISOString()
        };

        user.todos.push(newTodo);

        return new Response(JSON.stringify({
            success: true,
            data: newTodo,
            message: 'TODO creado exitosamente'
        }), {
            status: 201,
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (error) {
        return new Response(JSON.stringify({
            success: false,
            error: 'Error creando TODO'
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

export async function PUT(request: Request) {
    try {
        const body = await request.json();
        const { todoId, completed, title } = body;

        if (!todoId) {
            return new Response(JSON.stringify({
                success: false,
                error: 'ID del TODO es requerido'
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Buscar el TODO en todos los usuarios
        let foundTodo = null;
        let foundUser = null;

        for (const user of users) {
            const todo = user.todos.find(t => t.id === parseInt(todoId));
            if (todo) {
                foundTodo = todo;
                foundUser = user;
                break;
            }
        }

        if (!foundTodo) {
            return new Response(JSON.stringify({
                success: false,
                error: 'TODO no encontrado'
            }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Actualizar el TODO
        if (completed !== undefined) foundTodo.completed = completed;
        if (title !== undefined) foundTodo.title = title.trim();
        (foundTodo as any).updatedAt = new Date().toISOString();

        return new Response(JSON.stringify({
            success: true,
            data: foundTodo,
            message: 'TODO actualizado exitosamente'
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (error) {
        return new Response(JSON.stringify({
            success: false,
            error: 'Error actualizando TODO'
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const todoId = searchParams.get('id');

        if (!todoId) {
            return new Response(JSON.stringify({
                success: false,
                error: 'ID del TODO es requerido'
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Buscar y eliminar el TODO
        let deletedTodo = null;

        for (const user of users) {
            const todoIndex = user.todos.findIndex(t => t.id === parseInt(todoId));
            if (todoIndex !== -1) {
                deletedTodo = user.todos.splice(todoIndex, 1)[0];
                break;
            }
        }

        if (!deletedTodo) {
            return new Response(JSON.stringify({
                success: false,
                error: 'TODO no encontrado'
            }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        return new Response(JSON.stringify({
            success: true,
            data: deletedTodo,
            message: 'TODO eliminado exitosamente'
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (error) {
        return new Response(JSON.stringify({
            success: false,
            error: 'Error eliminando TODO'
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}