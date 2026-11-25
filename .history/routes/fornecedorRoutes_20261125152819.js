import { Router } from "express";
import fornecedorController from "../controller/fornecedorController";
0
const router = Router();

router.get("/", FornecedorController);
router.get("/:id", FornecedorController.buscarPorId);
router.post("/", FornecedorController.criar);
router.put("/:id", FornecedorController.atualizar);
router.delete("/:id", FornecedorController.excluir);

export default router;
