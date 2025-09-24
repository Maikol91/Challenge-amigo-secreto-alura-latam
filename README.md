# 🎁 Amigo Secreto

Una aplicación web interactiva para realizar sorteos de *Amigo Secreto*
de manera sencilla, evitando errores comunes y asegurando una
experiencia clara para el usuario.

## ✨ Características

-   **Agregar nombres**: Ingresa los nombres de los participantes.\
-   **Validación de entrada**: No se aceptan campos vacíos, números ni
    caracteres especiales.\
-   **Evita duplicados**: No permite agregar el mismo nombre dos veces.\
-   **Sorteo aleatorio sin repeticiones**: Cada amigo solo puede salir
    una vez hasta que todos hayan sido seleccionados.\
-   **Reinicio automático**: Cuando todos los amigos han salido
    sorteados, el juego se reinicia.\
-   **Atajo con Enter**: Puedes añadir un amigo presionando la tecla
    Enter.\
-   **Interfaz visual clara**: Listas dinámicas y resultados en
    pantalla.\
-   **Efecto hover**: El botón "Añadir" se oscurece al pasar el cursor,
    indicando interacción.

## 🚀 Cómo usar

1.  Abre el archivo `index.html` en tu navegador.\
2.  Escribe el nombre de un amigo en el campo de texto.\
3.  Presiona **Enter** o haz clic en **Añadir** para agregarlo a la
    lista.\
4.  Repite el proceso para agregar más nombres.\
5.  Haz clic en **Sortear amigo** para obtener un amigo secreto.\
6.  Cuando todos hayan sido seleccionados, el juego se reinicia
    automáticamente.

## 🛠️ Tecnologías utilizadas

-   **HTML5** → Estructura de la aplicación.\
-   **CSS3** → Estilos, colores y diseño responsivo.\
-   **JavaScript (Vanilla)** → Lógica de validación y sorteo.

## 📁 Estructura del proyecto

    amigo-secreto/
    ├── index.html        # Página principal
    ├── style.css         # Estilos CSS
    ├── app.js            # Lógica principal en JavaScript
    ├── assets/           # Recursos gráficos
    │   ├── amigo-secreto.png
    │   └── play_circle_outline.png
    └── README.md         # Documentación del proyecto

## 🎯 Funcionalidades implementadas

-   Validación estricta de entradas.\
-   Evita nombres duplicados en la lista.\
-   Sorteo con `Math.random()` garantizando no repetir amigos hasta
    agotar la lista.\
-   Reinicio automático del juego.\
-   Uso de **Enter** como alternativa al botón "Añadir".\
-   Interfaz simple y clara con feedback inmediato.

## 📝 Notas

-   El sorteo requiere al menos **2 amigos**.\
-   Los nombres deben contener únicamente letras y espacios.\
-   Una vez sorteados todos los amigos, se notifica al usuario y se
    reinicia el juego.\
-   Proyecto desarrollado como parte del **desafío de lógica de
    programación**.

------------------------------------------------------------------------

💡 *Desarrollado para fortalecer habilidades en lógica de programación,
validaciones y manipulación del DOM.*
