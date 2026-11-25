import { Router } from "express";
import produtoController from "../controller/produtoController";

const router = Router();

router.get("/", produtoController.listar);
router.get("/:id", produtoController.buscarPorId);
router.post("/", produtoController.criar);
router.put("/:id", produtoController.atualizar);
router.delete("/:id", ProdutoController.excluir);

export default router;
