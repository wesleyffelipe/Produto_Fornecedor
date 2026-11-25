import { Router } from "express";
import fornecedorController from "../controller/fornecedorController.js";

const router = Router();

router.get("/", fornecedorController);
router.get("/:id", fornecedorController.buscarPorId);
router.post("/", fornecedorController.criar);
router.put("/:id", fornecedorController.atualizar);
router.delete("/:id", fornecedorController.excluir);

export default router;


import { Router } from "express";
import {
  listarFornecedores,
  buscarFornecedor,
  criarFornecedor,
  atualizarFornecedor,
  excluirFornecedor
} from "../controller/fornecedorController.js";

const router = Router();

router.get("/", listarFornecedores);
router.get("/:id", buscarFornecedor);
router.post("/", criarFornecedor);
router.put("/:id", atualizarFornecedor);
router.delete("/:id", excluirFornecedor);

export default router;
