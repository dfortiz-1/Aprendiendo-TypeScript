(()=>{

    /* 
    * 🧠 Ejercicio para ti

        Crea un sistema donde varias clases representen diferentes tipos de dispositivos electrónicos
        Cada dispositivo debe implementar una interfaz Encendible con los métodos:

        encender(): void
        apagar(): void
        estado(): string

        Ejemplo de clases sugeridas:
        Televisor
        Computador
        Celular

        Cada una debe implementar la interfaz con su propio comportamiento.
    */

    interface Producto{
        nombre: string;
        referencia: string
    }
    
    interface Encendible{
        encender(): void;
        apagar(): void;
        estado(): string;
    }

    class ProductoElectronico implements Encendible, Producto{
        readonly nombre: string;
        readonly referencia: string;
        private encendido: boolean = false;

        constructor(nombre: string, referencia: string){
            this.nombre = nombre;
            this.referencia = referencia;
        }
        
        encender(): void {
            this.encendido = true;
            console.log(`El ${this.nombre} se ha encendido`);
        }

        apagar(): void {
            this.encendido = false;
            console.log(`El ${this.nombre} se ha apagado`);
        }

        estado(): string {
            return `El ${this.referencia} está en buen estado`
        }

        protected infoBase(): string{
            return `El ${this.nombre} - ${this.referencia},`
        }
    }

    class Televisor extends ProductoElectronico{
        canales: number;
        constructor(nombre: string, referencia: string, canales: number){
            super(nombre, referencia);
            this.canales = canales;
        }
        estado(): string {
            return `${this.infoBase()} está en buen estado y tiene ${this.canales} canales.`
        }
    }

    class Computador extends ProductoElectronico{
        procesador: string;
        constructor(nombre: string, referencia: string, procesador: string){
            super(nombre, referencia);
            this.procesador = procesador;
        }
        estado(): string {
            return `${this.infoBase()} está un poco deteriorado y tiene el procesador ${this.procesador} .`
        }
    }

    class Celular extends ProductoElectronico{
        camara: string;
        constructor(nombre: string, referencia: string, camara: string){
            super(nombre, referencia);
            this.camara = camara;
        }
        estado(): string {
            return `${this.infoBase()} está nuevo y tiene una cámara de ${this.camara} .`
        }
    }

    const dispositivos: Encendible[] = [
        new Televisor("Televisor", "Samsung", 200),
        new Computador("Computador", "Acer", "Intel core i3"),
        new Celular("Celular", "iphone 16 Pro Max", "200 Mpx")
    ]

    dispositivos.forEach(d => {
    d.encender();
    console.log(d.estado());
    d.apagar();
});
    

})()
