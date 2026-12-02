# 🧮 Calculadora de Factorial

Aplicación web sencilla que permite calcular el factorial de un número entero no negativo. El usuario introduce un número mediante un campo HTML y JavaScript realiza el cálculo y muestra el resultado directamente en el DOM.

## 🚀 Tecnologías utilizadas

- **HTML5:** estructura de la aplicación.
- **JavaScript:** lógica para calcular el factorial y manipular el DOM.

## 📂 Estructura del proyecto

```text
calculadora-factorial/
│
├── index.html
├── script.js
└── README.md
```

## ⚙️ Funcionamiento

1. El usuario introduce un número en el campo de entrada.
2. JavaScript obtiene el valor mediante el DOM.
3. Se valida que el valor sea un número entero no negativo.
4. Se calcula el factorial mediante un ciclo `for`.
5. El resultado se muestra dinámicamente en la página.

## 📐 ¿Qué es el factorial?

El factorial de un número entero no negativo es el producto de todos los números enteros positivos menores o iguales a ese número.

Por ejemplo:

```text
5! = 5 × 4 × 3 × 2 × 1 = 120
```

Caso especial:

```text
0! = 1
```

## 🛠️ Conceptos de JavaScript practicados

- `document.getElementById()`
- `addEventListener()`
- `Number()`
- `input.value`
- `textContent`
- Condicionales `if`
- Ciclo `for`
- Operador de multiplicación acumulada (`*=`)

## ▶️ Cómo ejecutar el proyecto

1. Descarga o clona el repositorio.
2. Abre la carpeta del proyecto.
3. Ejecuta el archivo `index.html` en tu navegador.
4. Introduce un número y presiona **Calcular factorial**.

También puedes utilizar la extensión Live Server de Visual Studio Code.

## 📌 Validaciones

- No permite campos vacíos.
- No acepta números negativos.
- No acepta números decimales.
- Permite calcular el factorial de cero.

## 🎯 Objetivo de aprendizaje

Practicar la interacción entre HTML y JavaScript mediante la manipulación del DOM, el manejo de eventos, la validación de datos y el uso de estructuras de control para resolver un problema matemático.

---

**Proyecto de práctica:** Fundamentos de JavaScript y manipulación del DOM.