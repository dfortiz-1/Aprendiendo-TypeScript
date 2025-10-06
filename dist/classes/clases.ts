(()=>{

    /*
    ?🔹 ¿Qué es una clase?

    Una clase es una "plantilla" para crear objetos que comparten propiedades (atributos) y métodos (funciones asociadas).
    TypeScript agrega tipado estático a las clases para mayor seguridad.

    * Ejemplo sencillo: */
    class Persona {
        nombre: string;
        edad: number;

        constructor(nombre: string, edad: number) {
            this.nombre = nombre;
            this.edad = edad;
        }

        presentarse(): string {
            return `Hola, me llamo ${this.nombre} y tengo ${this.edad} años.`;
        }
    }

    
    const persona1 = new Persona("Diego", 28);
    console.log(persona1.presentarse());

    /*
    -🔹 Puntos clave

        constructor: método especial que se ejecuta al crear el objeto.
        this: referencia al objeto actual.
        Puedes definir métodos que acceden a las propiedades.
        Una clase es básicamente una mezcla de interface + funciones. */
     
    /*
    ?🔹 Ejercicio

        Crea una clase llamada Producto con estas características:
        Propiedades: id: number, nombre: string, precio: number, enStock: boolean.
        Un constructor que reciba todos los valores y los asigne.
        Un método mostrarInfo(): string que devuelva:
        "Producto #id: nombre - Precio: $precio - En stock: Sí/No".

        Crea al menos 2 instancias de Producto y muestra la info en consola.
    */


    class Producto{
        id:number;
        nombre: string;
        precio: number;
        enStock: boolean;

        constructor (id:number, nombre:string, precio:number, enStock: boolean){
            this.id = id;
            this.nombre = nombre;
            this.precio = precio;
            this.enStock = enStock;
        }

        mostrarInfo(): string{
            return `Producto #${this.id}: ${this.nombre} - Precio: ${this.precio} - En Stock ${this.enStock ? "Si" : "No"}`
        }
    }

    const cocaCola = new Producto(1, "Coca-Cola", 4000, true);
    const hamburguesa = new Producto(2, "Hamburguesa", 22000, false)

    console.log(hamburguesa.mostrarInfo());
     

})()
