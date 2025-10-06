(()=>{

    /* 
    ?📝 Ejercicio de Consolidación – Sistema de Gestión de Tienda
    Imagina que estás desarrollando un sistema para gestionar productos y usuarios en una tienda online.

    - Requisitos:
    Define un type RolUsuario que solo pueda ser "Admin" | "Cliente". ✅

    *Crea una interface Usuario con: ✅
    id: number
    nombre: string
    rol: RolUsuario

    *Crea una interface Producto con: ✅
    id: number
    nombre: string
    precio: number
    enStock: boolean

    *Declara un arreglo de usuarios (Usuario[]) y un arreglo de productos (Producto[]) con algunos datos de ejemplo. ✅

    - Implementa estas funciones:
    * listarProductos(productos: Producto[]): void✅
    👉 Usa .forEach para imprimir el nombre y precio de cada producto.

    * productosDisponibles(productos: Producto[]): Producto[]✅
    👉 Usa .filter para devolver solo los que estén en stock.

    * buscarUsuarioPorNombre(usuarios: Usuario[], nombre: string): Usuario | undefined✅
    👉 Usa .find para buscar un usuario por su nombre.

    * calcularTotalCarrito<T extends Producto>(carrito: T[]): number✅
    👉 Función genérica que sume los precios de los productos en un carrito. Usa .reduce. */

    type RolUsuario = "Admin" | "Cliente";

    interface Usuario {
        id: number;
        nombre: string;
        rol: RolUsuario;
    }

    interface Producto {
        id: number;
        nombre: string;
        precio: number;
        enStock: boolean;
    }

    const usuarios: Usuario[] = [
        {id: 1, nombre: "Diego", rol: "Admin"},
        {id: 2, nombre: "Vale", rol: "Admin"},
        {id: 3, nombre: "Luis", rol: "Cliente"},
        {id: 4, nombre: "Cristian", rol: "Cliente"},
        {id: 5, nombre: "Laura", rol: "Cliente"}
    ]

    const productos: Producto[] =[
        {id: 1, nombre: "Arroz", precio:10000, enStock: true},
        {id: 2, nombre: "Chocolate", precio:5000, enStock: false},
        {id: 3, nombre: "Coca-cola", precio:10000, enStock: false},
        {id: 4, nombre: "Hamburguesa", precio:20000, enStock: true},
        {id: 5, nombre: "Dulces", precio:500, enStock: true}
    ]

    const listarProductos = (arr: Producto[]):void => {
        arr.forEach( producto => 
            console.log(`Producto #${producto.id}: ${producto.nombre} - Precio: ${producto.precio} - En Stock ${producto.enStock ? "Si" : "No"}`));
        
    }

    const productosDisponibles = (arr: Producto[]):Producto[] => {
        return arr.filter( producto => producto.enStock);
    }

    const buscarUsuarioPorNombre = (usuarios: Usuario[], nombre: string): Usuario
    | undefined => {
        return usuarios.find(usuario => usuario.nombre === nombre);
    }
    const calcularTotalCarrito = <T extends Producto>(carrito: T[]): number => {
        const suma =carrito.reduce((acumulado, actual) => acumulado + actual.precio, 0)
        
        return suma;
    }

    console.log("* Listado de Productos:");
    listarProductos(productos);
    console.log("\n* Productos disponibles:");
    console.log(productosDisponibles(productos));
    console.log("\n* Usuario Encontrado");
    console.log(buscarUsuarioPorNombre(usuarios, "Diego"));
    console.log("\n* Total del carrito:");
    console.log(calcularTotalCarrito(productosDisponibles(productos)));

    

})()
