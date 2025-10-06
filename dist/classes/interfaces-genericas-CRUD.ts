(()=>{

    /* 
    * 🧩 Objetivo
        Aprenderás a:
            Usar interfaces genéricas.
            Combinar interfaces con tipos genéricos para crear estructuras reutilizables y seguras.
            Aplicar restricciones (extends) para controlar qué tipos se pueden usar.
            Implementar una clase genérica que funcione con múltiples tipos de datos.

        🧠 Concepto

        Hasta ahora has usado genéricos en funciones como:

        function obtenerUltimo<T>(arr: T[]): T {
        return arr[arr.length - 1];
        }
    */

    /* 
    * ⚙️ Ejemplo base: Repositorio Genérico

        Un repositorio es un patrón muy común en desarrollo (bases de datos, APIs, etc.).
        Vamos a crear un repositorio genérico que pueda almacenar distintos tipos de objetos (Usuario, Producto, etc.).
    */

    // 1️⃣ Creamos una interfaz genérica
    interface Repositorio<T>{
        agregar(item: T): void;
        obtenerTodos(): T[];
        buscarPorId(id: number): T | undefined;
    }

    // 2️⃣ Creamos una clase genérica que implementa esa interfaz
    class RepositorioMemoria<T extends {id:number}> implements Repositorio<T>{
        private items: T[] = [];
        
        agregar(item: T): void {
            this.items.push(item);
        }

        obtenerTodos(): T[] {
            return this.items;
        }

        buscarPorId(id: number): T | undefined {
            return this.items.find(item => item.id === id);
        }

        eliminar(id: number): void{
            const index = this.items.findIndex(item => item.id === id);
            if (index !== -1) {
                this.items.splice(index, 1);
                console.log(`Elemento con ID ${id} eliminado correctamente.`);
            } else {
                console.log(`No se encontró ningún elemento con ID ${id}.`);
            }
        }

        actualizar(id: number, nuevosDatos: Partial<T>): void{
            const index = this.items.findIndex(item => item.id === id);
            if (index !== -1) {
                this.items[index] = {...this.items[index], ...nuevosDatos} as T
                console.log(`Elemento con ID ${id} actualizado correctamente.`);
            } else {
                console.log(`No se encontró ningún elemento con ID ${id}.`);
            }
        }

    }

    // 3️⃣ Definimos un par de tipos
    interface Usuario{
        id: number;
        nombre: string;
        rol: "Admin" | "Cliente"
    }

    interface Producto{
        id: number;
        nombre: string;
        precio: number;
    }

    // 4️⃣ Creamos repositorios para cada tipo
    const repoUsuarios = new RepositorioMemoria<Usuario>();
    repoUsuarios.agregar({id: 1, nombre: "Diego", rol: "Admin"});
    repoUsuarios.agregar({id: 2, nombre: "Laura", rol: "Cliente"});
    repoUsuarios.agregar({id: 3, nombre: "Cristian", rol: "Cliente"});
    repoUsuarios.agregar({id: 4, nombre: "Vale", rol: "Cliente"});

    const repoProductos = new RepositorioMemoria<Producto>();
    repoProductos.agregar({ id: 1, nombre: "Hamburguesa", precio: 22000 });
    repoProductos.agregar({ id: 2, nombre: "Coca-Cola", precio: 5000 });


    // 5️⃣ Probamos
    console.log("Usuarios:", repoUsuarios.obtenerTodos());
    console.log("\nBuscar usuario con ID 2:", repoUsuarios.buscarPorId(2),"\n");
    repoUsuarios.eliminar(3);
    console.log("\nUsuarios:", repoUsuarios.obtenerTodos());

    repoUsuarios.actualizar(2, { nombre: "Laura Gómez" });
    console.log("\nUsuarios:", repoUsuarios.obtenerTodos());

    console.log("\n\nProductos:", repoProductos.obtenerTodos());
    console.log("Buscar producto con ID 1:", repoProductos.buscarPorId(1));


    
    

})()
