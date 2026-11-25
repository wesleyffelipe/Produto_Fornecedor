import conexao from "../database/conexao.js";

export default class ProdutoRepository {
  static async listarTodosProd() {
    const [linhas] = await conexao.execute("SELECT * FROM produtos");
    return linhas;
  }

  static async buscarPorIdProd(id) {
    const [linhas] = await conexao.execute(
      "SELECT * FROM produtos WHERE id = ?",
      [id]
    );
    return linhas[0] || null;
  }

  static async criarProd(produto) {
    const [resultado] = await conexao.execute(
      "INSERT INTO produtos (descricao, preco, peso) VALUES (?, ?, ?)",
      [produto.descricao.trim(), produto.preco, produto.peso]
    );
    return { id: resultado.insertId, ...produto };
  }

  static async atualizarProd(id, produto) {
    const [resultado] = await conexao.execute(
      "UPDATE produtos SET descricao = ?, preco = ?, peso = ? WHERE id = ?",
      [produto.descricao.trim(), produto.preco, produto.peso, id]
    );
    return resultado.affectedRows > 0;
  }

  static async excluirProd(id) {
    const [resultado] = await conexao.execute(
      "DELETE FROM produtos WHERE id = ?",
      [id]
    );
    return resultado.affectedRows > 0;
  }
}
