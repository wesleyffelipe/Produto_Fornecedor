import conexao from "../database/conexao.js";

export async function listarTodosFor() {
  const [linhas] = await conexao.execute("SELECT * FROM fornecedores");
  return linhas;
}

export async function buscarPorIdFor(id) {
  const [linhas] = await conexao.execute(
    "SELECT * FROM fornecedores WHERE id = ?",
    [id]
  );
  return linhas[0] || null;
}

export async function criarFor(fornecedor) {
  const [resultado] = await conexao.execute(
    "INSERT INTO fornecedores (nome, cnpj) VALUES (?, ?)",
    [fornecedor.nome.trim(), fornecedor.cnpj.trim()]
  );
  return { id: resultado.insertId, nome: fornecedor.nome.trim(), cnpj: fornecedor.cnpj.trim() };
}

export async function atualizarFor(id, fornecedor) {
  const [resultado] = await conexao.execute(
    "UPDATE fornecedores SET nome = ?, cnpj = ? WHERE id = ?",
    [fornecedor.nome.trim(), fornecedor.cnpj.trim(), id]
  );
  return resultado.affectedRows > 0;
}

export async function excluirFor(id) {
  const [resultado] = await conexao.execute(
    "DELETE FROM fornecedores WHERE id = ?",
    [id]
  );
  return resultado.affectedRows > 0;
}
