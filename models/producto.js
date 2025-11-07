import mongoose from 'mongoose';

const productoSchema = new mongoose.Schema({
    codigo: { type: Number, required: true, unique: true },  // Único para evitar duplicados
    nombre: { type: String, required: true },
    precio: { type: Number, required: true },
    categoria: { type: String, required: true }
}, { timestamps: true });  // Agrega createdAt/updatedAt automáticamente

export default mongoose.model('Producto', productoSchema);