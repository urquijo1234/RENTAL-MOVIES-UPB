# Frontend Quiz Project

Este proyecto es una **plataforma de películas interactivas** construida utilizando la arquitectura **MVC** (Modelo-Vista-Controlador). La aplicación permite visualizar una grilla de películas, filtrarlas por género o alfabéticamente, buscar películas específicas y comentar sobre ellas. Los datos de las películas se cargan desde un archivo **JSON** que contiene películas desde el año 2023 hasta años anteriores.

## Descripción del Proyecto

La aplicación presenta una **grilla de películas** organizada en una estructura **3x2** (3 columnas por 2 filas), donde las películas se cargan dinámicamente desde un archivo JSON. Cada película tiene detalles como el nombre, el género y el año de estreno.

### Funcionalidades principales:
- **Grilla de Películas**: Se visualizan las películas en una cuadrícula de 3x2 con imágenes y títulos.
- **Búsqueda Global**: Permite buscar películas por nombre, mostrando los resultados en tiempo real.
- **Filtrado por A-Z**: Las películas pueden ordenarse alfabéticamente de la A a la Z.
- **Filtrado por Género**: Las películas pueden ser filtradas según su género (acción, drama, comedia, etc.).
- **Comentarios**: Los usuarios pueden dejar comentarios sobre las películas.
- **JSON con datos de películas**: Las películas se cargan desde un archivo JSON que contiene información sobre películas desde 2023 hasta años anteriores.

## Estructura del Proyecto

El proyecto sigue una arquitectura **MVC** para separar la lógica de negocio, la presentación y el control de las interacciones. A continuación, se describe la estructura de las carpetas y archivos más importantes:

### 1. **build/**
Contiene los archivos estáticos que están listos para ser utilizados en producción. Aquí se encuentran los archivos que serán servidos al navegador.

- **index.html**: El archivo principal de la aplicación, el cual se carga al abrir el proyecto en el navegador.
- **css/**: Carpeta que contiene los archivos CSS necesarios para dar estilo a la aplicación.
- **js/**: Carpeta que contiene los archivos JavaScript, donde se gestionan las interacciones de la aplicación (búsqueda, filtrado, comentarios).
- **asset/**: Carpeta que contiene imágenes y otros recursos multimedia utilizados en la interfaz de usuario.

### 2. **database/**
Contiene archivos relacionados con la base de datos o almacenamiento temporal de datos. En este caso, no hay una base de datos real, ya que los datos de las películas provienen de un archivo JSON.

### 3. **node_modules/**
Contiene todas las dependencias necesarias para ejecutar el proyecto. Esta carpeta se genera automáticamente cuando se ejecuta el comando `npm install`.

### 4. **resources/**
Esta carpeta contiene recursos adicionales, como fuentes o configuraciones externas, que son utilizados en el proyecto.

### 5. **src/**
Contiene el código fuente de la aplicación. Aquí se implementan las funcionalidades según la arquitectura MVC.

- **model/**: Contiene el código relacionado con los datos de las películas y su manipulación.
- **view/**: Archivos que definen la presentación de la aplicación, como la visualización de las películas, los filtros y los comentarios.
- **controller/**: Archivos que gestionan la interacción entre la vista y el modelo, como las funciones de filtrado, búsqueda y manejo de comentarios.

### 6. **.gitignore**
Este archivo especifica qué archivos o carpetas deben ser ignorados por Git, típicamente archivos temporales, dependencias y configuraciones locales que no deberían subirse al repositorio.

### 7. **package.json**
Contiene las dependencias necesarias para el proyecto y otros detalles de configuración, como scripts de construcción y desarrollo.

### 8. **tsconfig.json**
Este archivo configura las opciones de compilación para **TypeScript** (si el proyecto utiliza TypeScript). Define cómo se debe procesar el código fuente de TypeScript para compilarlo a JavaScript.

### 9. **package-lock.json**
Este archivo asegura que las dependencias se instalen en las versiones correctas al ejecutar `npm install`.

### 10. **README.md**
Este archivo, donde se describe el proyecto y sus detalles principales, incluyendo las instrucciones para su ejecución.

## Cómo Correr el Proyecto

Para ejecutar este proyecto en tu entorno local, sigue estos pasos:

1. **Clona el repositorio** en tu máquina local:
   ```bash
   git clone https://github.com/urquijo1234/NewsFISI.git

2. **Accede a la carpeta del proyecto:** en tu máquina local:
   ```bash
   cd FRONTEND-QUIZ-Joseph-Urquijo

3. **Instala las dependencias necesarias:** en tu máquina local:
   ```bash
   npm install

4. **Ejecuta el proyecto**:

Puedes abrir el archivo index.html dentro de la carpeta build directamente en tu navegador. Es recomendable usar un servidor local como Live Server en Visual Studio Code para interactuar con la aplicación.

Si prefieres, también puedes abrir el archivo directamente en el navegador, aunque algunas funcionalidades (como los filtros y búsqueda) pueden no funcionar correctamente sin un servidor.

Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT. Si deseas contribuir o mejorar el proyecto, siéntete libre de hacer un fork del repositorio y crear un pull request.