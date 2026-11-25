import { Router } from "express";
import fornecedorController from "../controller/fornecedorController";

const router = Router();

router.get("/", fornecedorController);
router.get("/:id", fornecedorController.buscarPorId);
router.post("/", FornecedorController.criar);
router.put("/:id", FornecedorController.atualizar);
router.delete("/:id", FornecedorController.excluir);

export default router;
