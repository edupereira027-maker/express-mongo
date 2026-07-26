// importação do modelo Livro
// para ser chamado pelo controller
import livro from "../models/Livro.js";
import { autor } from "../models/Autor.js";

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
     const LivroEncontrado = await livro.findById(id);
     res.status(200).json(LivroEncontrado);
   } catch (erro) {
     res
       .status(500)
       .json({ message: `${erro.message} - falha na requisição` });
   }
 }
  static async cadastrarLivro(req, res) {
    const novoLivro = req.body;
    try {
      const autorEncontrado = await autor.findById(novoLivro.autor);
      if (!autorEncontrado) {
        return res.status(404).json({ message: "Autor não encontrado" });
      }
      const livroCompleto = { ...novoLivro, autor: { ...autorEncontrado._doc } };
      const livroCriado = await livro.create(livroCompleto);
      res.status(201).json({ message: "Livro cadastrado com sucesso!", livro: livroCompleto });
    } catch (erro) {
      res
        .status(500)
        .json({ message: `${erro.message} - Falha no Cadastro do Livro` });
    }
  }
  static async atualizarLivro(req, res) {
   try {
    const id = req.params.id;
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
    const id = req.params.id;
     await livro.findByIdAndDelete(id);
     res.status(200).json({ message: "Livro deletado com sucesso!" });
   } catch (erro) {
     res
       .status(500)
       .json({ message: `${erro.message} - Falha na deleção do Livro` });
   }
 }
 static async listarLivrosPorEditora (req, res) {
    const editora = req.query.editora;
    try {
      const livrosPorEditora = await livro.find({ editora: editora });
      res.status(200).json(livrosPorEditora);
    } catch (erro) {
      res.status(500).json({ message: `${erro.message} - falha na busca` });
    }
  }
}

export default LivroController;