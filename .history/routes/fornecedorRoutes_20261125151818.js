import { Router } from "express";
import FornecedorController from "../controllers/fornecedorController.js";

const router = Router();

router.get("/", FornecedorController.listar);
router.get("/:id", FornecedorController.buscarPorId);
router.post("/", FornecedorController.criar);
router.put("/:id", FornecedorController.atualizar);
router.delete("/:id", FornecedorController.excluir);

export default router;
