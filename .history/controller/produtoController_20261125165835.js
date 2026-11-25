import { Produto } from "../model/Produto.js";
import {
  listarTodosProd,
  buscarPorIdProd as buscarProdutoPorId,
  criarProd,
  atualizarProd,
  excluirProd
} from "../repository/produtoRepository.js";

export async function listarProdutosProd(req, res) {
  try {
    const produtos = await listarTodosProd();
    return res.status(200).json(produtos);
  } catch (erro) {
    return res.status(500).json({ mensagem: erro.message });
  }
}

export async function buscarProdutoProd(req, res) {
  try {
    const id = Number(req.params.id);
    Produto.validarId(id);

    const produto = await buscarProdutoPorId(id);
    if (!produto) {
      return res.status(404).json({ mensagem: "Produto não encontrado" });
    }

    return res.status(200).json(produto);
  } catch (erro) {
    return res.status(400).json({ mensagem: erro.message });
  }
}

export async function criarProduto(req, res) {
  try {
    const { descricao, preco, peso } = req.body;
    const produto = new Produto(null, descricao, preco, peso);
    produto.validar();

    const novoProduto = await criarProd(produto);
    return res.status(201).json(novoProduto);
  } catch (erro) {
    return res.status(400).json({ mensagem: erro.message });
  }
}

export async function atualizarProduto(req, res) {
  try {
    const id = Number(req.params.id);
    const { descricao, preco, peso } = req.body;

    const produto = new Produto(id, descricao, preco, peso);
    produto.validar();

    const atualizado = await atualizarProd(id, produto);
    if (!atualizado) {
      return res.status(404).json({ mensagem: "Produto não encontrado" });
    }

    return res.status(200).json({ mensagem: "Produto atualizado com sucesso" });
  } catch (erro) {
    return res.status(400).json({ mensagem: erro.message });
  }
}

export async function excluirProduto(req, res) {
  try {
    const id = Number(req.params.id);
    Produto.validarId(id);

    const excluido = await excluirProd(id);
    if (!excluido) {
      return res.status(404).json({ mensagem: "Produto não encontrado" });
    }

    return res.status(200).json({ mensagem: "Produto excluído com sucesso" });
  } catch (erro) {
    return res.status(400).json({ mensagem: erro.message });
  }
}
