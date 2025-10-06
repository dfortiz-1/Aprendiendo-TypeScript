(()=>{
    // Define una interface llamada Producto que tenga:

    // nombre: string

    // precio: number

    // enStock: boolean

    // Crea 2 productos distintos usando esa interface.

    // Escribe una función mostrarProducto que reciba un Producto y muestre un mensaje en consola como:


    interface Producto{
        nombre: string,
        precio: number,
        enStock: boolean
    }

    const alimento: Producto = {
        nombre: "Hamburguesa",
        precio: 22000,
        enStock: true
    }
    const bebida: Producto = {
        nombre: "Coca-Cola",
        precio: 4000,
        enStock: false
    }

    const mostrarProducto = (producto: Producto):void => {
        producto.enStock ? 
            console.log(`El producto: ${producto.nombre} cuesta: ${producto.precio} y está en stock`) : 
            console.log(`El producto: ${producto.nombre} cuesta: ${producto.precio} y está NO en stock`) 
    };

    mostrarProducto(alimento)
    mostrarProducto(bebida)

})()


