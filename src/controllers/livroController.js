// importação do modelo Livro
// para ser chamado pelo controller
import livro from "../models/Livro.js";

class LivroController {
  static async listarLivros(req, res) {
   try {
    // controller chama o model Livro através
    // do método livro.find({})
     const listaLivros = await livro.find({});
     res.status(200).json(listaLivros);
   } catch (erro) {
     res
       .status(500)
       .json({ message: `${erro.message} - falha na requisição` });
   }
 }
 static async listarLivroPorId(req, res) {
   try {
    const id = req.params.id;
     const LivroEncontrado = await livro.find({id: id});
     res.status(200).json(LivroEncontrado);
   } catch (erro) {
     res
       .status(500)
       .json({ message: `${erro.message} - falha na requisição` });
   }
 }
  static async cadastrarLivro(req, res) {
    try {
      const novoLivro = await livro.create(req.body);
      res.status(201).json({ message: "Livro cadastrado com sucesso!", livro: novoLivro });
    } catch (erro) {
      res
        .status(500)
        .json({ message: `${erro.message} - Falha no Cadastro do Livro` });
    }
  }
  static async atualizarLivro(req, res) {
   try {
    const id = req.params._id;
     await livro.findByIdAndUpdate(id, req.body);
     console.log(req.body);
     res.status(200).json({ message: "Livro atualizado com sucesso!" });
     res.status(200).json(livro);
     } catch (erro) {
     res
       .status(500)
       .json({ message: `${erro.message} - Falha na atualização do Livro` });
   }
 }
 static async deletarLivro(req, res) {
   try {
    const id = req.params._id;
     await livro.findByIdAndDelete(id);
     res.status(200).json({ message: "Livro deletado com sucesso!" });
   } catch (erro) {
     res
       .status(500)
       .json({ message: `${erro.message} - Falha na deleção do Livro` });
   }
 }
}

export default LivroController;