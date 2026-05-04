# Lista de la compra - React Web App

Aplicación web React + Vite con persistencia de datos a través de JSON Server.

## Estructura del proyecto

```
grocery-list-app/
├── index.html
├── package.json
├── vite.config.js
├── server/
│   ├── package.json
│   └── db.json          ← base de datos JSON
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── AppList.jsx
    ├── AppEditItem.jsx
    ├── services/
    │   └── itemService.js
    ├── model/
    │   └── Item.class.js
    ├── components/
    │   ├── ItemInputForm.jsx
    │   ├── ItemList.jsx
    │   ├── ItemListFilters.jsx
    │   ├── ItemRow.jsx
    │   └── ThemeSwitcher.jsx
    └── styles/
        └── custom.css
```

## Instalación y arranque

### 1. Instalar dependencias del servidor

```bash
cd server
npm install
```

### 2. Arrancar el servidor JSON

```bash
cd server
npx json-server --watch db.json --port 3000
```

El servidor estará disponible en: http://localhost:3000/items

### 3. Instalar dependencias de la app React

Desde la raíz del proyecto:

```bash
npm install
```

### 4. Arrancar la app en modo desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: http://localhost:5173

## API REST (json-server)

| Método | URL        | Descripción           |
| ------ | ---------- | --------------------- |
| GET    | /items     | Obtener toda la lista |
| GET    | /items/:id | Obtener un elemento   |
| POST   | /items     | Añadir elemento       |
| PUT    | /items/:id | Actualizar elemento   |
| DELETE | /items/:id | Eliminar elemento     |
