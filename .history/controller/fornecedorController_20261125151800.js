import Fornecedor from "../models/Fornecedor.js";
import FornecedorRepository from "../repositories/fornecedorRepository.js";

export default class FornecedorController {
  static async listar(req, res) {
    try {
      const fornecedores = await FornecedorRepository.listarTodos();
      return res.status(200).json(fornecedores);
    } catch (erro) {
      return res.status(500).json({ erro: "Erro interno ao listar fornecedores." });
    }
  }

  static async buscarPorId(req, res) {
    try {
      const { id } = req.params;
      Fornecedor.validarId(id);

      const fornecedor = await FornecedorRepository.buscarPorId(Number(id));
      if (!fornecedor) {
        return res.status(404).json({ erro: "Fornecedor não encontrado." });
      }

      return res.status(200).json(fornecedor);
    } catch (erro) {
      return res.status(400).json({ erro: erro.message });
    }
  }

  static async criar(req, res) {
    try {
      const { nome, cnpj } = req.body;
      const fornecedor = new Fornecedor(null, nome, cnpj);
      fornecedor.validar();

      const novoFornecedor = await FornecedorRepository.criar(fornecedor);
      return res.status(201).json(novoFornecedor);
    } catch (erro) {
      return res.status(400).json({ erro: erro.message });
    }
  }

  static async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { nome, cnpj } = req.body;

      const fornecedor = new Fornecedor(Number(id), nome, cnpj);
      fornecedor.validar();

      const atualizado = await FornecedorRepository.atualizar(Number(id), fornecedor);
      if (!atualizado) {
        return res.status(404).json({ erro: "Fornecedor não encontrado." });
      }

      return res.status(200).json({ mensagem: "Fornecedor atualizado com sucesso." });
    } catch (erro) {
      return res.status(400).json({ erro: erro.message });
    }
  }

  static async excluir(req, res) {
    try {
      const { id } = req.params;
      Fornecedor.validarId(id);

      const excluido = await FornecedorRepository.excluir(Number(id));
      if (!excluido) {
        return res.status(404).json({ erro: "Fornecedor não encontrado." });
      }

      return res.status(200).json({ mensagem: "Fornecedor excluído com sucesso." });
    } catch (erro) {
      return res.status(400).json({ erro: erro.message });
    }
  }
}
