import express from "express";
import conexao from "./database/conexao.js";
import fornecedorRoutes from "./routes/fornecedorRoutes.js";
import produtoRoutes from "./routes/produtoRoutes.js";

const app = express();

app.use(express.json());
app.use("/fornecedor", fornecedorRoutes());
app.use("/produto", produtoRoutes);

async function iniciarServidor() {
  try {
    await conexao.execute("SELECT 1");
    console.log("Banco de dados conectado");

    app.listen(process.env.PORT, () => {
      console.log(
        "API executando em http://localhost:" + process.env.PORT
      );
    });
  } catch (erro) {
    console.log("Não foi possível conectar ao banco de dados");
  }
}

iniciarServidor();
