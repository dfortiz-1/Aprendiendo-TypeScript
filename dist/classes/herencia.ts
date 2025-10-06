(()=>{

    /*
    !🔹 Herencia
    Permite crear una clase hija que hereda propiedades y métodos de una clase padre

    * Ejemplo sencillo: */
    class Animal{
        
        nombre: string;

        constructor (nombre: string){
            this.nombre = nombre;
        }

        hacerSonido():void {
            console.log("El animal hace un sonido");
            
        }
    }

    // Ahora, si queremos una clase Perro que herede de Animal, usamos "Extends"

    class Perro extends Animal{
        raza: string;

        constructor(nombre:string, raza: string){
            super (nombre) // Llama al constructor de la clase padre
            this.raza = raza;
        }

        hacerSonido(): void {
            console.log("El perro ladra 🐶");
            
        }
    }

    /* //! Polimorfismo
        El polimorfismo significa que un mismo método puede comportarse distinto según el tipo de objeto que lo use, Ejemplo:
    */
    const animal: Animal = new Animal("Genérico");
    const perro: Perro = new Perro("Rex", "Labrador");

    animal.hacerSonido();
    perro.hacerSonido();

    /*  
    Aunque ambos tienen el método hacerSonido(), su comportamiento cambia.
    Eso es polimorfismo.

    🧱 3. Beneficios

    ✅ Reutilizas código (no repites propiedades o métodos comunes).
    ✅ Puedes extender el comportamiento sin alterar la clase original.
    ✅ Facilita trabajar con jerarquías de objetos. */
     

})()
