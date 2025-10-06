(()=>{

    /* 
    ? 🧠 Ejercicio
    Crea las siguientes clases siguiendo la estructura que vimos:

    - Clase base: Empleado
    propiedades: nombre, edad, salario
    método: mostrarInfo()

    - Clase hija: Gerente
    hereda de Empleado
    nueva propiedad: departamento
    sobrescribe mostrarInfo() para incluir el departamento

    - Clase hija: Desarrollador
    hereda de Empleado
    nueva propiedad: lenguajePrincipal
    sobrescribe mostrarInfo() para mostrar también el lenguaje

    ! Finalmente:
    Crea un arreglo de empleados que incluya Gerentes y Desarrolladores.
    Recorre el arreglo y muestra la información de cada uno usando mostrarInfo(). */


    class Empleado {
        nombre: string;
        edad: number;
        salario: number;


        constructor (nombre: string, edad: number, salario: number) {
            this.nombre = nombre;
            this.edad = edad;
            this.salario = salario;
        }

        get salarioString(): string{
            return this.salario.toLocaleString("es-CO", { style: "currency", currency: "COP"})
        }

        mostrarInfo():void{
            console.log(
                `Nombre: ${this.nombre} - Edad: ${this.edad} - Salario: ${this.salarioString}`
            );
        }
    }

    class Gerente extends Empleado{
        departamento: string;
        constructor(nombre: string, edad: number, salario: number, departamento: string){
            super(nombre, edad, salario);
            this.departamento = departamento;
        }

        mostrarInfo():void{
            console.log(`Nombre: ${this.nombre} - Edad: ${this.edad} - Salario: ${this.salarioString} - Departamento: ${this.departamento}`);
        }
    }

    class Desarrollador extends Empleado{
        lenguajePrincipal: string;
        constructor(nombre: string, edad: number, salario: number, lenguajePrincipal: string){
            super(nombre, edad, salario);
            this.lenguajePrincipal = lenguajePrincipal;
        }

        mostrarInfo():void{
            console.log(`Nombre: ${this.nombre} - Edad: ${this.edad} - Salario: ${this.salarioString} - Lenguaje Principal: ${this.lenguajePrincipal}`);
        }
    }

    const empleados: Empleado[] = 
        [
            new Gerente("Diego", 28, 1000000, "CEO"),
            new Empleado("Juan", 30, 1000),
            new Desarrollador("Miguel", 22, 5000, "Typescript")
        ]

    const diego: Empleado = new Empleado("Diego", 28, 1000000)
    diego.salario=90;
    diego.mostrarInfo();
    
    empleados.forEach(empleado => empleado.mostrarInfo())
    
    
})()
