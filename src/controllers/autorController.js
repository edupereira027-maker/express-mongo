// importação do modelo Autor
// para ser chamado pelo controller
import livro from "../models/Autor.js";

class AutorController {
  static async listarAutores(req, res) {
   try {
    // controller chama o model Autor através
    // do método autor.find({})
     const listaAutores = await autor.find({});
     res.status(200).json(listaAutores);
   } catch (erro) {
     res
       .status(500)
       .json({ message: `${erro.message} - falha na requisição` });
   }
 }
 static async listarAutorPorId(req, res) {
   try {
    const id = req.params.id;
     const AutorEncontrado = await autor.find({id: id});
     res.status(200).json(AutorEncontrado);
   } catch (erro) {
     res
       .status(500)
       .json({ message: `${erro.message} - falha na requisição` });
   }
 }
  static async cadastrarAutor(req, res) {
    try {
      const novoAutor = await autor.create(req.body);
      res.status(201).json({ message: "Autor cadastrado com sucesso!", autor: novoAutor });
    } catch (erro) {
      res
        .status(500)
        .json({ message: `${erro.message} - Falha no Cadastro do Autor` });
    }
  }
  static async atualizarAutor(req, res) {
   try {
    const id = req.params._id;
     await autor.findByIdAndUpdate(id, req.body);
     console.log(req.body);
     res.status(200).json({ message: "Autor atualizado com sucesso!" });
     res.status(200).json(autor);
     } catch (erro) {
     res
       .status(500)
       .json({ message: `${erro.message} - Falha na atualização do Autor` });
   }
 }
 static async deletarAutor(req, res) {
   try {
    const id = req.params._id;
     await autor.findByIdAndDelete(id);
     res.status(200).json({ message: "Autor deletado com sucesso!" });
   } catch (erro) {
     res
       .status(500)
       .json({ message: `${erro.message} - Falha na deleção do Autor` });
   }
 }}

export default AutorController;