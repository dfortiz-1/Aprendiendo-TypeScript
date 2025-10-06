#   🧩 1. ¿Qué es un módulo?

Un módulo es un archivo TypeScript (.ts) que exporta algo (una función, clase, interfaz, constante, etc.) para poder ser importado desde otro archivo.

➡️ Esto permite dividir tu código en partes reutilizables y más fáciles de mantener.

##  🪄 2. Exportar elementos

Puedes exportar de dos formas:

🔹 Exportación nombrada
// archivo: operaciones.ts
export function sumar(a: number, b: number): number {
    return a + b;
}

export function restar(a: number, b: number): number {
    return a - b;
}

🔹 Exportación por defecto
// archivo: mensaje.ts
export default function saludar(nombre: string) {
    console.log(`Hola, ${nombre}!`);
}


🧠 Solo puede haber un export default por archivo.

##  📥 3. Importar elementos
🔸 Importando exportaciones nombradas
// archivo: app.ts
import { sumar, restar } from "./operaciones";

console.log(sumar(5, 3));
console.log(restar(10, 4));

🔸 Importando un export default
// archivo: app.ts
import saludar from "./mensaje";

saludar("Juan");

🔸 También puedes renombrar importaciones:
import { sumar as add } from "./operaciones";

console.log(add(2, 2));

##  🧱 4. Estructura típica de un proyecto con módulos
src/
 ├── models/
 │     └── Usuario.ts
 ├── services/
 │     └── UsuarioService.ts
 ├── utils/
 │     └── helpers.ts
 └── app.ts
tsconfig.json


Cada archivo tiene una responsabilidad clara, y el archivo app.ts suele ser el punto de entrada principal.

##  ⚙️ 5. Configuración del tsconfig.json

Para usar módulos modernos, asegúrate de tener esta parte en tu configuración:

{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "moduleResolution": "node",
    "esModuleInterop": true,
    "strict": true
  }
}


🔹 module: define el sistema de módulos (ESNext usa import/export modernos).
🔹 rootDir: indica dónde está tu código fuente (por convención, src).
🔹 outDir: define dónde se guardan los archivos compilados (por convención, dist).
🔹 esModuleInterop: permite importar módulos de JavaScript de manera más flexible.

##  🧠 6. Buenas prácticas

✅ Cada archivo debe tener una única responsabilidad.
✅ Nombres de archivos en minúsculas y descriptivos.
✅ Usa carpetas como models, services, controllers, utils según su rol.
✅ Evita importaciones relativas largas (../../../algo) — luego aprenderemos a resolver eso con paths en tsconfig.json.