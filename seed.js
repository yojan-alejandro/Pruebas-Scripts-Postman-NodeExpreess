import mongoose from 'mongoose';
import 'dotenv/config';
import { productos } from './datos.js';  // Importa tus datos
import Producto from './models/producto.js';  // Importa el modelo

// Conectar a la DB
mongoose.connect(process.env.MONGODB_URI)
    .then(async () => {
        console.log('DB conectada para cargar datos');

        // Opcional: Limpiar datos existentes (borra todo y recarga)
        await Producto.deleteMany({});
        console.log('Datos antiguos borrados');

        // Insertar los productos
        await Producto.insertMany(productos);
        console.log(`Se insertaron ${productos.length} productos:`, productos.map(p => p.nombre));

        // Desconectar
        mongoose.disconnect();
        console.log('¡Seed completado! Ahora inicia el servidor.');
    })
    .catch(err => {
        console.error('Error en el seed:', err);
        mongoose.disconnect();
    });