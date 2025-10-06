(()=>{

    /* 
    * 📘 Concepto clave
        Cuando una clase implementa una interfaz, está obligada a definir todas las propiedades y métodos que esa interfaz describe.
    */
    interface Figura{
        area(): number;
    }

    class Cuadrado implements Figura{
        lado: number;

        constructor(lado: number) {
            this.lado = lado;
        }

        area(): number {
            return this.lado * this.lado;
        }

    }

    /* 
    * 💼 Ejemplo práctico
        Supongamos que estás construyendo un sistema para gestionar pagos.
        Distintos tipos de pagos deben cumplir con un mismo “contrato”: tener un procesarPago() y un mostrarDetalle().
    */

    interface Pago{
        monto:number;
        procesarPago():void;
        mostrarDetalle():string;
    }

    class PagoTarjeta implements Pago{
        monto: number;
        private numeroTarjeta: string;

        constructor(monto: number, numeroTarjeta: string){
            this.monto = monto;
            this.numeroTarjeta = numeroTarjeta;
        }

        procesarPago(): void {
            console.log(`Procesando pago con tarjeta de $${this.monto}`);
        }

        mostrarDetalle(): string {
            return `Pago con tarjeta ****${this.numeroTarjeta.slice(-4)} por ${this.monto}}`
        }
    }

    class PagoEfectivo implements Pago{
        monto: number;

        constructor(monto: number) {
            this.monto = monto;
        }

        procesarPago(): void {
            console.log(`Pago en efectivo recibido de $${this.monto}`);
        }

        mostrarDetalle(): string {
            return `Pago en efectivo de $${this.monto}`;
        }
    }

    // 🧠 Uso de las clases
    const tarjeta = new PagoTarjeta(100000, "1234567890123456");
    const efectivo = new PagoEfectivo(50000);
    
    tarjeta.procesarPago();
    console.log(tarjeta.mostrarDetalle());

    efectivo.procesarPago();
    console.log(efectivo.mostrarDetalle());

    
    /* 
    * 💡 Ventajas del uso de interfaces en clases

    ✅ Garantiza que las clases cumplan con un contrato común
    ✅ Permite código más flexible y escalable
    ✅ Facilita polimorfismo (puedes tratar varios objetos diferentes como si fueran del mismo tipo)
    ✅ Mejora la legibilidad y mantenimiento del código
    */


})()
