(()=>{

    /* 
    * 💪 Ejercicio:

    Crea una pequeña jerarquía con ambos conceptos:
    Crea una clase abstracta Vehiculo con:
    Propiedades: marca, modelo, anio.

    Método abstracto: arrancar(): void.
    Método normal: mostrarInfo(): string.

    Crea dos subclases:
    Auto: agrega puertas: number.
    Moto: agrega cilindraje: number.

    Ambas deben implementar el método arrancar() con un mensaje distinto.

    Agrega en Vehiculo una propiedad estática totalVehiculos que aumente cada vez que se crea un nuevo vehículo.

    Muestra en consola:
    La info de cada vehículo.
    Los mensajes de arrancar().
    Y el total de vehículos creados con Vehiculo.totalVehiculos.

    */

    abstract class Vehiculo{
        marca: string;
        modelo: string;
        anio: number;
        static totalVehiculos: number = 0;

        constructor(marca: string, modelo: string, anio: number){
            this.marca = marca;
            this.modelo = modelo;
            this.anio = anio;

            Vehiculo.totalVehiculos++;
        }

        abstract arrancar(): void;

        mostrarInfo():string{
            return `Marca: ${this.marca} - Modelo: ${this.modelo} - Año: ${this.anio}`
        }

        static mostrarTotal(): void {
            console.log(`\n Se han creado ${Vehiculo.totalVehiculos} Vehículos.`);
        }
    }

    class Auto extends Vehiculo{
        puertas: number;
        
        constructor(marca: string, modelo: string, anio: number, puertas: number){
            super(marca, modelo, anio);
            this.puertas=puertas;
        }

        arrancar(): void {
            console.log("El auto arranca...");
        }

        mostrarInfo(): string {
            return `${super.mostrarInfo()} - # de puertas: ${this.puertas}`
        }
    }

    class Moto extends Vehiculo{
        cilindraje:number;
        
        constructor(marca: string, modelo: string, anio: number, cilindraje: number){
            super(marca, modelo, anio);
            this.cilindraje=cilindraje;
        }

        arrancar(): void {
            console.log("La moto arranca...");
        }

        mostrarInfo(): string {
            return `${super.mostrarInfo()} - Cilindraje: ${this.cilindraje}`
        }
    }

    const carro1 = new Auto("Toyota", "Corolla", 2025, 4);
    const moto1 = new Moto("Honda", "CBR", 2023, 500);

    console.log(carro1.mostrarInfo());
    carro1.arrancar();

    console.log(`\n`+moto1.mostrarInfo());
    moto1.arrancar();
    
    Vehiculo.mostrarTotal();

  

})()
