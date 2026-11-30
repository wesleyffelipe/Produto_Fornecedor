import { Router } from "express";
import {
  listarTodosFornecedores,
  obterFornecedorPorId,
  cadastrarFornecedor,
  editarFornecedor,
  excluirFornecedor
} from "../controller/fornecedorController.js";

const router = Router();

router.get("/", listarTodosFornecedores);
router.get("/:idFornecedor", obterFornecedorPorId);
router.post("/", cadastrarFornecedor);
router.put("/:idFornecedor", editarFornecedor);
router.delete("/:idFornecedor", excluirFornecedor);

export default router;
