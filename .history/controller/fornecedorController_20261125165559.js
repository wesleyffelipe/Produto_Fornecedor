import { Fornecedor } from "../model/Fornecedor.js";
import {
  listarTodosFor,
  buscarPorIdFor as buscarFornecedorPorId,
  criarFor,
  export async function atualizarFor(id, fornecedor) {
,
  excluirz
} from "../repository/fornecedorRepository.js";

export async function listarFornecedores(req, res) {
  try {
    const fornecedores = await listarTodos();
    return res.status(200).json(fornecedores);
  } catch (erro) {
    return res.status(500).json({ mensagem: erro.message });
  }
}

export async function buscarFornecedor(req, res) {
  try {
    const id = Number(req.params.id);
    Fornecedor.validarId(id);

    const fornecedor = await buscarFornecedorPorId(id);
    if (!fornecedor) {
      return res.status(404).json({ mensagem: "Fornecedor não encontrado" });
    }

    return res.status(200).json(fornecedor);
  } catch (erro) {
    return res.status(400).json({ mensagem: erro.message });
  }
}

export async function criarFornecedor(req, res) {
  try {
    const { nome, cnpj } = req.body;
    const fornecedor = new Fornecedor(null, nome, cnpj);
    fornecedor.validar();

    const novoFornecedor = await criar(fornecedor);
    return res.status(201).json(novoFornecedor);
  } catch (erro) {
    return res.status(400).json({ mensagem: erro.message });
  }
}

export async function atualizarFornecedor(req, res) {
  try {
    const id = Number(req.params.id);
    const { nome, cnpj } = req.body;

    const fornecedor = new Fornecedor(id, nome, cnpj);
    fornecedor.validar();

    const atualizado = await atualizar(id, fornecedor);
    if (!atualizado) {
      return res.status(404).json({ mensagem: "Fornecedor não encontrado" });
    }

    return res.status(200).json({ mensagem: "Fornecedor atualizado com sucesso" });
  } catch (erro) {
    return res.status(400).json({ mensagem: erro.message });
  }
}

export async function excluirFornecedor(req, res) {
  try {
    const id = Number(req.params.id);
    Fornecedor.validarId(id);

    const excluido = await excluir(id);
    if (!excluido) {
      return res.status(404).json({ mensagem: "Fornecedor não encontrado" });
    }

    return res.status(200).json({ mensagem: "Fornecedor excluído com sucesso" });
  } catch (erro) {
    return res.status(400).json({ mensagem: erro.message });
  }
}
