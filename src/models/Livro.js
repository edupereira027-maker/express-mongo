import mongoose from "mongoose";
import {autorSchema} from "./Autor.js";
//import version from "nodemon/lib/version";

const LivroSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId},
    titulo: { type: String, required: true },
    editora: { type: String, required: false },
    preco: { type: Number, required: false },
    paginas: { type: Number, required: false },
    autor: autorSchema
}, { versionKey: false });

const livro = mongoose.model('livros', LivroSchema);

export default livro;