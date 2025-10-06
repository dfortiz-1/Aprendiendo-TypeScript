(()=>{

    /* 
    ? ¿Qué es el encapsulamiento?
    Es un principio clave de la POO que busca proteger los datos de una clase para que no se modifiquen directamente desde afuera.
    En Typescript, esto se logra con modificadores de acceso

    *🔹 Modificadores de acceso en TypeScript
    Modificador	| Acceso desde la clase | Acceso desde subclases | Acceso desde fuera
    *public	    |        ✅ Sí          |         ✅ Sí         |		  ✅ Sí
    *protected	|        ✅ Sí          |         ✅ Sí         |		  ❌ No
    *private    |        ✅ Sí          |         ❌ No         |		  ❌ No


    - Ejemplo práctico:
    */

    class CuentaBancaria {
        private saldo: number;

        constructor(saldoInicial:number){
            this.saldo = saldoInicial;
        }

        depositar(monto:number):void{
            this.saldo += monto;
        }

        retirar(monto: number):void{
            if (monto <= this.saldo){
                this.saldo -= monto;
            }else{
                console.log("Saldo insuficiente");
            }
        }

        obtenerSaldo(): string{
            return `Su saldo actual es: ${this.saldo}`
        }
    }

    const cuenta = new CuentaBancaria(1000);
    cuenta.depositar(500);
    cuenta.retirar(200);
    console.log(cuenta.obtenerSaldo());

    
    /*
        !💡 Explicación:
        saldo es privado → solo puede modificarse dentro de la clase.
        Para acceder al valor, se usan métodos públicos (depositar, retirar, obtenerSaldo).
        Así evitamos que un usuario haga algo como:

        cuenta.saldo = -100000; // ❌ No permitido
   
        
    🧠 Ejercicio:

    Crea una clase llamada Empleado con:
    Propiedades:
    nombre (public)
    salario (private)

    Métodos:
    aumentarSalario(monto: number): incrementa el salario.
    obtenerSalario(): devuelve el salario actual.

    Crea una subclase llamada Gerente que extienda Empleado con:
    Propiedad extra departamento (public)

    Método mostrarInfo() que devuelva algo como:
    "Gerente: Diego - Departamento: Ventas - Salario: $5000000"

    */

    class Empleado{
        public nombre: string;
        private salario: number;

        constructor(nombre: string, salario: number){
            this.nombre = nombre;
            this.salario = salario;
        }

        protected get salarioString():string{
            return this.salario.toLocaleString("es-CO", {style: "currency", currency: "COP"})
        }

        aumentarSalario(monto: number):void{
            this.salario += monto
        }

        obtenerSalario():string{
            return this.salarioString;
        }
    }

    class Gerente extends Empleado{
        constructor (nombre: string, salario: number,public departamento: string){
            super(nombre, salario)
        }

        mostrarInfo():string{
            return `Gerente: ${this.nombre} - Departamento: ${this.departamento} - Salario: ${this.salarioString}`; 
        }
    }
     
    const Empleado1 = new Gerente("Diego", 6000000, "Ventas")
    console.log(Empleado1.mostrarInfo());
    
    
})()
