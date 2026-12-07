# Publica tu página web gratis con GitHub Pages

Guía para alumnos de **Instituto Expresa — Diplomado en Diseño Gráfico Digital**.

Con GitHub Pages tu página queda en internet, con tu propia liga, **sin pagar hosting ni dominio**.

---

## Paso 1. Crea tu cuenta gratis en GitHub

1. Entra a [github.com](https://github.com) y pulsa **Sign up**.
2. Regístrate con tu correo y elige un **nombre de usuario** corto y profesional, por ejemplo `mariaperezdiseno`. Ese nombre será parte de tu liga, así que elígelo bien.
3. Verifica tu correo cuando GitHub te lo pida.

## Paso 2. Crea tu repositorio

1. Ya dentro de GitHub, pulsa el botón **+** (arriba a la derecha) → **New repository**.
2. En **Repository name** escribe exactamente:

   ```
   nombreusuario.github.io
   ```

   Cambia `nombreusuario` por tu nombre de usuario de GitHub. Ejemplo: si tu usuario es `mariaperezdiseno`, el repositorio se llama `mariaperezdiseno.github.io`.
3. Déjalo en **Public** (público). Si es privado, la página gratis no se publica.
4. Pulsa **Create repository**.

## Paso 3. Sube tu página (`index.html`)

Tu página principal **debe llamarse `index.html`**, en minúsculas.

1. En tu repositorio pulsa **Add file → Upload files**.
2. Arrastra tu `index.html` (y tus demás archivos: `estilos.css`, imágenes, etc.).
3. Pulsa **Commit changes**.

> ¿No tienes página todavía? En este repositorio hay un `index.html` y un `estilos.css` de ejemplo. Descárgalos, cambia el nombre y los textos por los tuyos, y súbelos a tu repositorio.

## Paso 4. Activa GitHub Pages

1. En tu repositorio entra a **Settings** (Configuración).
2. En el menú de la izquierda pulsa **Pages**.
3. En **Branch** elige `main` y la carpeta `/ (root)`.
4. Pulsa **Save**.

## Paso 5. Tu liga

Espera 1 o 2 minutos y entra a:

```
https://nombreusuario.github.io
```

¡Esa es tu página en internet! Compártela con quien quieras.

---

## Cómo actualizar tu página

Cada vez que cambies tu página:

1. Entra a tu repositorio → **Add file → Upload files**.
2. Sube el archivo nuevo con el mismo nombre (por ejemplo `index.html`).
3. Pulsa **Commit changes**.

En 1 o 2 minutos tu liga mostrará la versión nueva. Si no se ve el cambio, recarga con **Ctrl + F5**.

También puedes editar directo en GitHub: abre el archivo, pulsa el lápiz ✏️, cambia el texto y pulsa **Commit changes**.

## Errores comunes

| Problema | Solución |
|---|---|
| Mi liga dice “404” | Revisa que el archivo se llame `index.html` en minúsculas y que esté en la raíz del repositorio, no dentro de una carpeta. |
| No aparece mi página | Espera 1–2 minutos y recarga. Revisa en **Settings → Pages** que la rama sea `main` y la carpeta `/ (root)`. |
| Mi repositorio es privado | GitHub Pages gratis necesita repositorio **público**: **Settings → General → Danger Zone → Change visibility → Public**. |
| El nombre del repo no coincide | Debe ser exactamente `tunombredeusuario.github.io`, igual a tu usuario. |
| Se ve sin estilos | Sube también `estilos.css` y revisa que en tu HTML diga `<link rel="stylesheet" href="estilos.css">`. |
| Una imagen no carga | Sube la imagen al repositorio y usa su nombre exacto, respetando mayúsculas y minúsculas. |

## ¿Cuánto cuesta?

**Nada.** La cuenta de GitHub y GitHub Pages son gratis para páginas públicas.

---

*Instituto Expresa · Diplomado en Diseño Gráfico Digital*
