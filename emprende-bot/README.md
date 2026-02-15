# 🚀 EMPRENDE-BOT - Coach de Emprendimiento

Bot inteligente basado en la metodología del Instituto del Emprendedor de Puebla.

---

## 📦 OPCIÓN 1: USAR EN LÍNEA (MÁS FÁCIL - SIN INSTALAR NADA)

### Stackblitz (Recomendado):

1. Ve a: https://stackblitz.com/fork/vitejs/vite/tree/main/templates/react
2. Espera a que cargue el proyecto
3. En el explorador de archivos (izquierda):
   - Abre `src/App.jsx`
   - Borra TODO el contenido
   - Abre el archivo `src/App.jsx` de esta carpeta con un editor de texto
   - Copia TODO y pégalo en Stackblitz
4. ¡Ya funciona! 🎉

### CodeSandbox:

1. Ve a: https://codesandbox.io/s/
2. Click en "Create Sandbox" → "React"
3. En `src/App.js`:
   - Borra todo el contenido
   - Copia y pega el contenido de `src/App.jsx` de esta carpeta
4. ¡Listo!

---

## 💻 OPCIÓN 2: NETLIFY (PUBLICAR EN INTERNET)

### Si tienes Node.js instalado:

1. Abre la terminal/CMD en esta carpeta
2. Ejecuta estos comandos UNO POR UNO:

```bash
npm install
npm run build
```

3. Instala Netlify CLI:
```bash
npm install -g netlify-cli
```

4. Haz deploy:
```bash
netlify deploy --prod
```

5. Cuando pregunte "Publish directory", escribe: `dist`

### Si NO tienes Node.js:

1. Ve a https://app.netlify.com
2. Regístrate gratis
3. Arrastra la carpeta COMPLETA a Netlify Drop
4. ⚠️ NOTA: Puede que necesites usar GitHub (ver abajo)

---

## 🐙 OPCIÓN 3: GITHUB + NETLIFY (MÁS PROFESIONAL)

1. Sube esta carpeta a GitHub:
   - Crea un repositorio nuevo en https://github.com
   - Sube todos estos archivos

2. En Netlify (https://app.netlify.com):
   - Click "Add new site" → "Import an existing project"
   - Conecta con GitHub
   - Selecciona tu repositorio
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy"

3. ¡Netlify construirá y publicará tu bot automáticamente!

---

## 🏠 OPCIÓN 4: EN TU COMPUTADORA

### Requisitos:
- Node.js instalado (descarga de https://nodejs.org)

### Pasos:

1. Abre la terminal/CMD en esta carpeta
2. Instala dependencias:
```bash
npm install
```

3. Inicia el servidor:
```bash
npm run dev
```

4. Abre tu navegador en: http://localhost:5173

---

## ❓ ¿Problemas?

- **"No tengo Node.js"** → Usa Stackblitz o CodeSandbox (Opción 1)
- **"No funciona en Netlify Drop"** → Usa GitHub + Netlify (Opción 3)
- **"Pantalla en blanco"** → Verifica que copiaste TODO el código de App.jsx
- **"Error de compilación"** → Asegúrate de tener React 18+

---

## 📚 Contenido del Bot

El bot incluye toda la metodología:
- ✅ Tema 1: ¿Quién soy? (FODA, personalidad, aprendizaje)
- ✅ Tema 2: ¿Cuál es mi propósito? (8 pasos, Ikigai)
- ✅ Tema 3: ¿Qué es un emprendedor? (tipos, ecosistema)
- ✅ Tema 4: ¿Cómo piensa? (finanzas, objetivos SMART)
- ✅ Tema 5: ¿Cómo se promociona? (networking, CV, marca personal)

---

**¡Te recomiendo empezar con Stackblitz si nunca has programado!** 🎯
