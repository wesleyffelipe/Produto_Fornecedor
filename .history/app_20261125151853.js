import express from "express";
import conexao from "./database/conexao.js";
import fornecedorRoutes from "./routes/fornecedorRoutes.js";
import produtoRoutes from "./routes/produtoRoutes.js";

const app = express();

app.use(express.json());
app.use("/fornecedores", fornecedorRoutes);
app.use("/produtos", produtoRoutes);
