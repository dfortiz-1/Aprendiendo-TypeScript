(()=>{

    
   
    //! 🔹EJEMPLO SIN GENÉRICOS
    //  Si quisieras una función que devuelva el primer elemento de un arreglo
    
    function primerElemento(arr: number[]): number{
        return arr[0];
    }

    function primerElementoString(arr: string[]): string{
        return arr[0];
    }
    //* 👉 Problema: tienes que repetir la función para cada tipo.


    //- 🔹EJEMPLO CON GENÉRICOS
    // Con genéricos, escribes una sola función que funciona con todos los tipos
    function primerElementoGenerico<T>(arr: T[]): T{
        return arr[0];
    }


    //* ✅ Uso:
    console.log(primerElementoGenerico([10, 20, 30]));        // 10 (number)
    console.log(primerElementoGenerico(["a", "b", "c"]));     // "a" (string)
    console.log(primerElementoGenerico([{ id: 1 }, { id: 2 }])); // { id: 1 } (objeto)


    ///- 🔹 Genéricos con restricciones
    //  Puedes restringir los tipos con extends.
    //  Ejemplo: función que solo acepte objetos con la propiedad id:
    function obtenerId<T extends {id: number}>(obj: T):number{
        return obj.id;
    }

    console.log(obtenerId({id: 1, nombre: "Diego"})); // ✅
    // console.log(obtenerId({nombre: "Diego"})); // ❌ Error (falta id)

    
    // 📝 Ejercicio Clase 8
    // Crea una función genérica obtenerUltimo<T> que reciba un arreglo de tipo T[] y devuelva el último elemento.

    // Pruébala con:
    // Un arreglo de números.
    // Un arreglo de strings.
    // Un arreglo de objetos { id: number, nombre: string }.

    function obtenerUtimo <T>(arr: T[]):T {
        return arr[arr.length - 1]!
    }

    console.log(obtenerUtimo([1,2,3,4,5]));
    console.log(obtenerUtimo(["a", "b", "c"]));
    console.log(obtenerUtimo([{id: 1, nombre: "Diego"},{id: 2, nombre: "Cristian"},{id: 3, nombre: "Juan"}]));

})()