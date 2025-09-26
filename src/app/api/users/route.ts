
let users = [
    {
        id: 1,
        name: 'Alice',
        email: 'alice@example.com',
        todos: [
            { id: 1, title: 'Completar proyecto', completed: false, userId: 1 },
            { id: 2, title: 'Revisar emails', completed: true, userId: 1 }
        ]
    },
    {
        id: 2,
        name: 'Bob',
        email: 'bob@example.com',
        todos: [
            { id: 3, title: 'Ir al gimnasio', completed: false, userId: 2 }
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
        // Simulamos latencia de red como en una API real
        await new Promise(resolve => setTimeout(resolve, 500));

        return new Response(JSON.stringify({
            success: true,
            data: users,
            message: 'Usuarios obtenidos exitosamente'
        }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                // CORS headers para permitir peticiones desde el cliente
                'Access-Control-Allow-Origin': '*'
            }
        });
    } catch (error) {
        return new Response(JSON.stringify({
            success: false,
            error: 'Error interno del servidor'
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email } = body;

        // Validación del servidor
        if (!name || !email) {
            return new Response(JSON.stringify({
                success: false,
                error: 'Nombre y email son requeridos'
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            todos: []
        };

        users.push(newUser);

        return new Response(JSON.stringify({
            success: true,
            data: newUser,
            message: 'Usuario creado exitosamente'
        }), {
            status: 201,
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (error) {
        return new Response(JSON.stringify({
            success: false,
            error: 'Error procesando la petición'
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}