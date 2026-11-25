export default class Fornecedor {
  constructor(id, nome, cnpj) {
    this.id = id;
    this.nome = nome;
    this.cnpj = cnpj;
  }

  static validarId(id) {
    const idNumero = Number(id);
    if (!Number.isInteger(idNumero) || idNumero <= 0) {
      throw new Error("O ID do fornecedor deve ser um número inteiro positivo.");
    }
    return true;
  }

  validar() {
    if (this.id !== undefined && this.id !== null) {
      Fornecedor.validarId(this.id);
    }

    if (!this.nome || typeof this.nome !== "string" || this.nome.trim().length < 3) {
      throw new Error("O nome do fornecedor deve possuir pelo menos 3 caracteres.");
    }

    if (!this.cnpj || typeof this.cnpj !== "string" || this.cnpj.trim().length !== 14) {
      throw new Error("O CNPJ deve possuir exatamente 14 caracteres.");
    }

    return true;
  }
}
