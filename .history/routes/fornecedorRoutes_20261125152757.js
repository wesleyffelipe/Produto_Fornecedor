import { Router } from "express";
import 

const router = Router();

router.get("/", fornecedorController);
router.get("/:id", FornecedorController.buscarPorId);
router.post("/", FornecedorController.criar);
router.put("/:id", FornecedorController.atualizar);
router.delete("/:id", FornecedorController.excluir);

export default router;


FornecedorController.listar
FornecedorController.buscarPorId
FornecedorController.criar
FornecedorController.atualizar
FornecedorController.excluir
