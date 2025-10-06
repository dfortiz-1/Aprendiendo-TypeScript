(()=>{
    // ✅ interface
    // Se usa para describir objetos y es extendible (puedes crear una nueva interface basada en otra).
    // Ejemplo:

    interface Persona {
    nombre: string;
    edad: number;
    cv?: object;
    }

    interface Empleado extends Persona {
    puesto: string;
    }

    const empleado: Empleado = {
    nombre: "Diego",
    edad: 28,
    puesto: "Desarrollador"
    };


    // ✅ type
    // Se usa para describir objetos y más cosas (uniones, intersecciones, alias).
    // Ejemplo equivalente al anterior: (Lo usé el plural para no tener conflictos)

    type Personas = {
    nombre: string;
    edad: number;
    };

    type Empleados = Personas & {
    puesto: string;
    };

    const empleados: Empleados = {
    nombre: "Diego",
    edad: 28,
    puesto: "Desarrollador"
    };

    // 📌 Diferencia resumida entre interface y type
    // Usa interface cuando definas estructuras de objetos que pueden extenderse.
    // Usa type cuando necesites uniones, alias o tipos más complejos.
    // 👉 En la práctica moderna: se mezclan ambos, pero muchos equipos prefieren interface para objetos y type para lo demás.





    // 📝 Ejercicios (Clase 5)
    // Define un type llamado Usuario con:
    // id: number, nombre: string
    // rol: "admin" | "editor" | "lector" (usa un union type)
    // Define una interface llamada Cliente con:
    // id: number, nombre: string, email?: string (opcional)
    // Crea una función mostrarCliente que reciba un Cliente y muestre en consola:
    // Cliente Juan con id 1 y email juan@mail.com
    // (si no tiene email, debe mostrar "sin email").

    type Usuario = {
        id: number;
        nombre: string;
        rol: "Admin" | "Editor" | "Lector";
    }

    const usuario1: Usuario = {
        id: 1,
        nombre: "Carlos",
        rol: "Admin"
    }

    interface Cliente {
        id: number;
        nombre: string;
        email?: string;
    }

    const cliente1: Cliente = {
        id: 1,
        nombre: "Juan",
        email: "juan@mail.com"
    }

    const cliente2: Cliente = {
        id: 2,
        nombre: "Diego",
    }

    const mostrarCliente = (cliente: Cliente): string => 
        `Cliente ${cliente.nombre} con id ${cliente.id} y email ${cliente.email ?? "sin email"}`;

        // Otra forma de validar:
        // `Cliente ${cliente.nombre} con id ${cliente.id} y ${cliente.email ? "email " + cliente.email : "sin email"}`;


    console.log(mostrarCliente(cliente1));
    console.log(mostrarCliente(cliente2));


    const mostrarUsuario = (usuario: Usuario): string => {
        return `Usuario ${usuario.nombre} con rol ${usuario.rol}`;
    }

    console.log(mostrarUsuario(usuario1));
})