import Fornecedor, {
  listarFornecedores,
  buscarFornecedorPorId,
  criarFornecedor,
  atualizarFornecedor,
  deletarFornecedor
} from "../models/Fornecedor.js";

export async function listarTodosFornecedores(req, res) {
  try {
    const fornecedores = await listarFornecedores();
    return res.status(200).json(fornecedores);
  } catch (erro) {
    return res.status(400).json({
      mensagem: erro.message
    });
  }
}

export async function obterFornecedorPorId(req, res) {
  try {
    const idFornecedor = Number(req.params.idFornecedor);

    Fornecedor.validarId(idFornecedor);

    const fornecedor = await buscarFornecedorPorId(idFornecedor);

    if (!fornecedor) {
      return res.status(404).json({
        mensagem: "Fornecedor não encontrado"
      });
    }

    return res.status(200).json(fornecedor);
  } catch (erro) {
    return res.status(400).json({
      mensagem: erro.message
    });
  }
}

export async function cadastrarFornecedor(req, res) {
  try {
    const dadosFornecedor = req.body;

    const novoFornecedor = await criarFornecedor(dadosFornecedor);

    return res.status(201).json({
      mensagem: "Fornecedor cadastrado com sucesso",
      fornecedor: novoFornecedor
    });
  } catch (erro) {
    return res.status(400).json({
      mensagem: erro.message
    });
  }
}

export async function editarFornecedor(req, res) {
  try {
    const idFornecedor = Number(req.params.idFornecedor);
    const dadosAtualizados = req.body;

    Fornecedor.validarId(idFornecedor);

    const fornecedor = await buscarFornecedorPorId(idFornecedor);

    if (!fornecedor) {
      return res.status(404).json({
        mensagem: "Fornecedor não encontrado"
      });
    }

    await atualizarFornecedor(idFornecedor, dadosAtualizados);

    return res.status(200).json({
      mensagem: "Fornecedor atualizado com sucesso"
    });
  } catch (erro) {
    return res.status(400).json({
      mensagem: erro.message
    });
  }
}

export async function excluirFornecedor(req, res) {
  try {
    const idFornecedor = Number(req.params.idFornecedor);

    Fornecedor.validarId(idFornecedor);

    const fornecedor = await buscarFornecedorPorId(idFornecedor);

    if (!fornecedor) {
      return res.status(404).json({
        mensagem: "Fornecedor não encontrado"
      });
    }

    await deletarFornecedor(idFornecedor);

    return res.status(200).json({
      mensagem: "Fornecedor excluído com sucesso"
    });
  } catch (erro) {
    return res.status(400).json({
      mensagem: erro.message
    });
  }
}
