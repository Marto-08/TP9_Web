# TP9_Web - Pokédex React

## Integrantes
- Martin Saban
- Tomas Mandelman

## API Utilizada
[PokéAPI](https://pokeapi.co/) - API gratuita que proporciona información completa sobre Pokémon, incluyendo datos de los primeros 151 Pokémon (Generación I).

## Descripción Breve
Pokédex es una aplicación web desarrollada en React que permite explorar y gestionar un catálogo de Pokémon. Los usuarios pueden buscar Pokémon por nombre, marcar sus favoritos y acceder a una página dedicada para ver todos los Pokémon que han guardado. La aplicación consume datos en tiempo real desde la PokéAPI y persiste los favoritos del usuario en el almacenamiento local del navegador.

## Organización de Componentes
El proyecto sigue una arquitectura modular y componentizada:

- **Header.jsx** - Componente de encabezado que muestra el título de la aplicación y el contador de favoritos
- **SearchBar.jsx** - Barra de búsqueda que permite filtrar Pokémon en tiempo real
- **ItemList.jsx** - Contenedor que renderiza la lista de Pokémon filtrados
- **ItemCard.jsx** - Componente individual que muestra la información de cada Pokémon (imagen, nombre, tipo, peso)
- **Favorites.jsx** - Página dedicada para visualizar y gestionar los Pokémon marcados como favoritos
- **api.js** - Módulo centralizado para todas las llamadas a la API

La estructura permite reutilización de componentes y una separación clara de responsabilidades.

## Funcionalidades Implementadas
1. **Listado de Pokémon** - Visualización de los primeros 151 Pokémon con imagen, nombre, tipo y peso
2. **Búsqueda en Tiempo Real** - Filtrado dinámico de Pokémon mientras el usuario escribe en la barra de búsqueda
3. **Sistema de Favoritos** - Marcar y desmarcar Pokémon como favoritos con un click
4. **Persistencia de Datos** - Los favoritos se guardan en localStorage y se recuperan al recargar la página
5. **Contador de Favoritos** - El encabezado muestra la cantidad de Pokémon favoritos
6. **Navegación con React Router** - Dos rutas principales:
   - Página principal (/) con listado y búsqueda
   - Página de favoritos (/favoritos) con los Pokémon guardados
7. **Manejo de Estados** - Carga, errores y mensaje cuando no hay resultados

## Diferencias entre React y React Native
- **Componentes** - React utiliza componentes web (HTML) mientras que React Native utiliza componentes nativos (View, Text, Image)
- **Estilos** - React usa CSS tradicional/CSS-in-JS; React Native requiere StyleSheet específico
- **Navegación** - React Router para web vs React Navigation para mobile
- **API HTTP** - En ambos se usan librerías como axios, pero el acceso a datos locales es diferente
- **LocalStorage** - React web utiliza localStorage del navegador; React Native requiere AsyncStorage
- **Acceso a dispositivo** - React Native tiene acceso directo a features del dispositivo (cámara, GPS, etc.); React web requiere APIs específicas
- **Performance** - React Native está optimizado para móvil; React web optimizado para navegadores
- **Development** - React web usa browser DevTools; React Native usa inspector de desarrollo específico
