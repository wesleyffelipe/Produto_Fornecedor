import conexao from "../database/conexao.js";

export default class FornecedorRepository {
  static async listarTodos() {
    const [linhas] = await conexao.execute("SELECT * FROM fornecedores");
    return linhas;
  }

  static async buscarPorId(id) {
    const [linhas] = await conexao.execute(
      "SELECT * FROM fornecedores WHERE id = ?",
      [id]
    );
    return linhas[0] || null;
  }

  static async criar(fornecedor) {
    const [resultado] = await conexao.execute(
      "INSERT INTO fornecedores (nome, cnpj) VALUES (?, ?)",
      [fornecedor.nome.trim(), fornecedor.cnpj.trim()]
    );
    return { id: resultado.insertId, ...fornecedor };
  }

  static async atualizar(id, fornecedor) {
    const [resultado] = await conexao.execute(
      "UPDATE fornecedores SET nome = ?, cnpj = ? WHERE id = ?",
      [fornecedor.nome.trim(), fornecedor.cnpj.trim(), id]
    );
    return resultado.affectedRows > 0;
  }

  static async excluir(id) {
    const [resultado] = await conexao.execute(
      "DELETE FROM fornecedores WHERE id = ?",
      [id]
    );
    return resultado.affectedRows > 0;
  }
}
