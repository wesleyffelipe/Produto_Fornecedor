import Produto from "../models/Produto.js";
import ProdutoRepository from "../repositories/produtoRepository.js";

export default class ProdutoController {
  static async listar(req, res) {
    try {
      const produtos = await ProdutoRepository.listarTodos();
      return res.status(200).json(produtos);
    } catch (erro) {
      return res.status(500).json({ erro: "Erro interno ao listar produtos." });
    }
  }

  static async buscarPorId(req, res) {
    try {
      const { id } = req.params;
      Produto.validarId(id);

      const produto = await ProdutoRepository.buscarPorId(Number(id));
      if (!produto) {
        return res.status(404).json({ erro: "Produto não encontrado." });
      }

      return res.status(200).json(produto);
    } catch (erro) {
      return res.status(400).json({ erro: erro.message });
    }
  }

  static async criar(req, res) {
    try {
      const { descricao, preco, peso } = req.body;
      const produto = new Produto(null, descricao, preco, peso);
      produto.validar();

      const novoProduto = await ProdutoRepository.criar(produto);
      return res.status(201).json(novoProduto);
    } catch (erro) {
      return res.status(400).json({ erro: erro.message });
    }
  }

  static async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { descricao, preco, peso } = req.body;

      const produto = new Produto(Number(id), descricao, preco, peso);
      produto.validar();

      const atualizado = await ProdutoRepository.atualizar(Number(id), produto);
      if (!atualizado) {
        return res.status(404).json({ erro: "Produto não encontrado." });
      }

      return res.status(200).json({ mensagem: "Produto atualizado com sucesso." });
    } catch (erro) {
      return res.status(400).json({ erro: erro.message });
    }
  }

  static async excluir(req, res) {
    try {
      const { id } = req.params;
      Produto.validarId(id);

      const excluido = await ProdutoRepository.excluir(Number(id));
      if (!excluido) {
        return res.status(404).json({ erro: "Produto não encontrado." });
      }

      return res.status(200).json({ mensagem: "Produto excluído com sucesso." });
    } catch (erro) {
      return res.status(400).json({ erro: erro.message });
    }
  }
}
