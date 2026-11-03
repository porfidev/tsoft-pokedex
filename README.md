# TSOFT Pokédex

Aplicación multiplataforma para explorar Pokémon, buscarlos en línea y consultar sus características. Desarrollada con Expo SDK 58, React Native 0.88, React 19.3 y TypeScript.

## Requerimientos

- Node.js 22.13 o superior, compatible con Expo SDK 58.
- npm, incluido con Node.js.
- Para Android: un dispositivo con Expo Go compatible con el SDK o un emulador configurado con Android Studio.
- Para el simulador de iOS: macOS y Xcode. También puedes utilizar un dispositivo físico con Expo Go compatible con el SDK.

La aplicación consume [PokéAPI](https://pokeapi.co/docs/v2) directamente. No requiere un backend propio, credenciales ni variables de entorno.

## Dependencias

| Librería                       | Descripción                                                                 |
| ------------------------------ | --------------------------------------------------------------------------- |
| `react-native-screens`         | Soporte nativo para pantallas de navegación.                                |
| `react-native-gesture-handler` | Infraestructura para reconocer gestos.                                      |
| `react-native-reanimated`      | Infraestructura para animaciones.                                           |
| `react-native-worklets`        | Ejecución de worklets.                                                      |
| `expo-constants`               | Acceso a constantes y configuración de Expo.                                |
| `expo-device`                  | Información del dispositivo.                                                |
| `expo-font`                    | Carga de fuentes.                                                           |
| `expo-linking`                 | Utilidades para enlaces.                                                    |
| `expo-image`                   | Componente de imágenes; la app utiliza actualmente `Image` de React Native. |
| `expo-system-ui`               | Integración con la interfaz del sistema.                                    |
| `expo-web-browser`             | Apertura de enlaces en el navegador.                                        |
| `expo-symbols`                 | Símbolos de interfaz según la plataforma.                                   |
| `expo-glass-effect`            | Efectos visuales de vidrio.                                                 |
| `@expo/ui`                     | Componentes de interfaz nativa integrados con Expo.                         |

### Desarrollo

| Librería                 | Descripción                                           |
| ------------------------ | ----------------------------------------------------- |
| `typescript`             | Comprobación estática de tipos.                       |
| `@types/react`           | Definiciones de tipos para React.                     |
| `eslint`                 | Detección de errores y prácticas problemáticas.       |
| `eslint-config-expo`     | Reglas de análisis estático para Expo y React Native. |
| `eslint-config-prettier` | Desactiva reglas incompatibles con Prettier.          |
| `prettier`               | Formato consistente del código.                       |

Las pruebas usan el ejecutor integrado de Node.js (`node:test`) y `node:assert/strict`.

## Instalación y ejecución

1. Desde la carpeta del proyecto, instala las dependencias.

   ```sh
   npm ci
   ```

2. Inicia el servidor de desarrollo.

   ```sh
   npm start
   ```


3. Para iniciar directamente una plataforma.

   ```sh
   npm run web
   ```

   ```sh
   npm run android
   ```

   ```sh
   npm run ios
   ```


## Desarrollo

Ejecuta los scripts desde la raíz del proyecto.

| Script                  | Descripción                                                                                           |
| ----------------------- | ----------------------------------------------------------------------------------------------------- |
| `npm start`             | Inicia el servidor de desarrollo de Expo.                                                             |
| `npm run web`           | Inicia la aplicación para navegador.                                                                  |
| `npm run android`       | Inicia Expo y abre Android.                                                                           |
| `npm run ios`           | Inicia Expo y abre el simulador de iOS.                                                               |
| `npm run typecheck`     | Comprueba tipos sin generar archivos compilados.                                                      |
| `npm run lint`          | Revisa el código y falla ante errores o advertencias.                                                 |
| `npm run lint:fix`      | Aplica correcciones automáticas de ESLint.                                                            |
| `npm run format`        | Aplica formato con Prettier.                                                                          |
| `npm run format:check`  | Comprueba el formato sin modificar archivos.                                                          |
| `npm run check`         | Ejecuta tipos, lint y comprobación de formato; no incluye las pruebas.                                |
| `npm test`              | Ejecuta las pruebas de `tests/*.test.cjs`.                                                            |
| `npm run reset-project` | Mueve o elimina el código actual y recrea la plantilla inicial; revisa el script antes de ejecutarlo. |

## Documentación técnica

```text
src/
├── app/                         # Rutas y configuración de navegación
│   ├── _layout.tsx
│   ├── index.tsx                # Colección y búsqueda
│   └── pokemon/[id].tsx         # Detalle
├── features/pokemon/
│   ├── domain/                  # Tipos, contrato del repositorio y casos de uso
│   ├── data/                    # DTOs, validación, mapeo y repositorio
│   ├── presentation/            # Pantallas, componentes, hooks y estilos
│   └── pokemon.dependencies.ts  # Conexión de HTTP, caché, repositorio y casos de uso
└── shared/
    ├── errors/                  # Errores y mensajes para la interfaz
    ├── network/                 # Cliente HTTP, cancelación y tiempo de espera
    ├── storage/                 # Caché y persistencia por plataforma
    └── theme/                   # Colores compartidos
tests/
└── pokemon.test.cjs             # Pruebas de las capas portables
```
