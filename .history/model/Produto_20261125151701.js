export default class Produto {
  constructor(id, descricao, preco, peso) {
    this.id = id;
    this.descricao = descricao;
    this.preco = preco;
    this.peso = peso;
  }

  static validarId(id) {
    const idNumero = Number(id);
    if (!Number.isInteger(idNumero) || idNumero <= 0) {
      throw new Error("O ID do produto deve ser um número inteiro positivo.");
    }
    return true;
  }

  validar() {
    if (this.id !== undefined && this.id !== null) {
      Produto.validarId(this.id);
    }

    if (!this.descricao || typeof this.descricao !== "string" || this.descricao.trim().length < 3) {
      throw new Error("A descrição do produto deve possuir pelo menos 3 caracteres.");
    }

    if (typeof this.preco !== "number" || isNaN(this.preco) || this.preco <= 0) {
      throw new Error("O preço do produto deve ser maior que zero.");
    }

    if (typeof this.peso !== "number" || isNaN(this.peso) || this.peso <= 0) {
      throw new Error("O peso do produto deve ser maior que zero.");
    }

    return true;
  }
}
