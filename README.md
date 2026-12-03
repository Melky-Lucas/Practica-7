# Práctica 7 - API de productos con MongoDB

## Cómo ejecutar

```bash
npm install
cp .env.example .env   # y edita MONGODB_URI con tu cadena de conexión
npm start
```

## Endpoints

| Método | Ruta              | Acción                 |
|--------|-------------------|------------------------|
| GET    | /productos        | Listar productos       |
| GET    | /productos/:id    | Obtener por _id        |
| POST   | /productos        | Crear producto         |
| PUT    | /productos/:id    | Actualizar producto    |
| DELETE | /productos/:id    | Eliminar producto      |

El archivo `.env` no se sube al repositorio.
