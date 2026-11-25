import { Router } from "express";
import fornecedorController from "../controller/fornecedorController.js";

const router = Router();

router.get("/", fornecedorController);
router.get("/:id", fornecedorController.buscarPorId);
router.post("/", fornecedorController.criar);
router.put("/:id", fornecedorController.atualizar);
router.delete("/:id", fornecedorController.excluir);

export default router;
