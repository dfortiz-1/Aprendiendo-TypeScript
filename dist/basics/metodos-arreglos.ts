(()=>{
    // 🔹 map()
    // Sirve para transformar un arreglo en otro.

    const numeros: number[] = [1, 2, 3, 4];
    const cuadrados = numeros.map(num => num * num);

    console.log(cuadrados); // [1, 4, 9, 16]


    // 🔹 filter()
    // Sirve para filtrar elementos de un arreglo según una condición.

    const edades: number[] = [15, 22, 30, 17];
    const mayores = edades.filter(edad => edad >= 18);

    console.log(mayores); // [22, 30]


    // 🔹 find()
    // Sirve para encontrar el primer elemento que cumpla una condición.

    const nombres: string[] = ["Juan", "Ana", "Carlos"];
    const encontrado = nombres.find(nombre => nombre === "Ana");

    console.log(encontrado); // "Ana"


    // 🔹 reduce()
    // Sirve para reducir el arreglo a un único valor (por ejemplo, sumar todos los números).

    const valores: number[] = [10, 20, 30];
    const total = valores.reduce((acumulado, actual) => acumulado + actual, 0);

    console.log(total); // 60


    // Usaremos el type Usuario de antes:

    // 👉 Haz lo siguiente:

    // Crea un arreglo usuarios: Usuario[] con al menos 5 usuarios.

    // Usa filter para obtener solo los usuarios con rol "Admin".

    // Usa map para obtener un nuevo arreglo que solo contenga los nombres de todos los usuarios.

    // Usa find para buscar un usuario con nombre "Diego".

    type Usuario = {
        id: number;
        nombre: string;
        rol: "Admin" | "Editor" | "Lector";
    };

    const usuarios: Usuario[] = [
        { id: 1, nombre: "Carlos", rol: "Admin" },
        { id: 2, nombre: "Ana", rol: "Editor" },
        { id: 3, nombre: "Diego", rol: "Lector" },
        { id: 4, nombre: "Sofía", rol: "Admin" },
        { id: 5, nombre: "Juan", rol: "Editor" }
    ];

    const admins = usuarios.filter(usuario => usuario.rol === "Admin")
    console.log(admins);

    const nombress = usuarios.map(usuario => usuario.nombre)
    console.log(nombress);

    const diego = usuarios.find(usuario => usuario.nombre === "Diego")
    console.log(diego);

})


