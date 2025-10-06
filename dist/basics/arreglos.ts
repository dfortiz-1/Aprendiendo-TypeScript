(()=>{
    let numeros: number[]
    numeros = [1,2,3,4,5]

    let numeros2: Array<number> = [1,2,3,4,5]


    interface Cliente{
        id: number;
        nombre: string;
        email?: string;
    }

    const clientes: Cliente[] = [
        { id: 1, nombre: "Juan", email: "juan@mail.com" },
        { id: 2, nombre: "Diego" },
        { id: 3, nombre: "Sofía", email: "sofia@mail.com" }
    ]

    clientes.forEach(cliente => {
        console.log(cliente.nombre)
    })


    // 📝 Ejercicio Clase 6

    // Crea un type Usuario con estas propiedades:

    // id: number
    // nombre: string
    // rol: "Admin" | "Editor" | "Lector"

    // Declara un arreglo usuarios: Usuario[] con al menos 3 usuarios diferentes (cada uno con rol distinto).

    // Recorre ese arreglo con .forEach e imprime un mensaje para cada usuario, ejemplo:

    // Usuario Carlos con rol Admin
    // Usuario Ana con rol Editor

    type User = {
        id: number;
        nombre: string;
        rol: "Admin" | "Editor" | "Lector";
    }

    const usuarios: User[] = [
        { id: 1, nombre: "Carlos", rol: "Admin" },
        { id: 2, nombre: "Ana", rol: "Editor" },    
        { id: 3, nombre: "Diego", rol: "Lector" }
    ]

    usuarios.forEach( usuario => {
        console.log(`Usuario ${usuario.nombre} con rol ${usuario.rol}`)
    })
}) 