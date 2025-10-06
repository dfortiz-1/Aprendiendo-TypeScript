(()=>{

    /* 
    * 🧩 1. Propiedades y métodos estáticos (static)

    Hasta ahora, cada vez que creamos una instancia (por ejemplo, new Empleado()), las propiedades pertenecen a ese objeto.

    Pero hay casos donde queremos que algo pertenezca a la clase, no a los objetos.

    👉 Para eso usamos static.

    */

    class Contador {
        static totalContadores: number = 0; // pertenece a la clase, no a las instancias
        id: number;

        constructor() {
            Contador.totalContadores++;
            this.id = Contador.totalContadores;
        }

        static mostrarTotal(): void {
            console.log(`Se han creado ${Contador.totalContadores} contadores.`);
        }
    }

    const c1 = new Contador();
    const c2 = new Contador();
    const c3 = new Contador();

    Contador.mostrarTotal(); // ✅ No necesitas instanciar para usar métodos estáticos

    /*
    🧩 2. Clases abstractas (abstract)
    Una clase abstracta es una plantilla base que no puede instanciarse directamente.
    Se usa para definir estructura y comportamiento común que las subclases deben implementar.
    */

    abstract class Animal{
        nombre: string;
        constructor(nombre:string){
            this.nombre = nombre;
        }

        abstract hacerSonido(): void;
        
        moverse():void{
            console.log(`${this.nombre} se está moviendo...`);
            
        }
    }

    class Perro extends Animal{
        hacerSonido(): void {
            console.log("El perro ladra 🐶");
        }
    }

    const perro = new Perro("Rex");
    perro.hacerSonido();
    perro.moverse();


})()
