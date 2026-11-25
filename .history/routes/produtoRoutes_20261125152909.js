import { Router } from "express";
import produtoController from "../controllers/produtoController.js";

const router = Router();

router.get("/", produtoController.listar);
router.get("/:id", ProdutoController.buscarPorId);
router.post("/", ProdutoController.criar);
router.put("/:id", ProdutoController.atualizar);
router.delete("/:id", ProdutoController.excluir);

export default router;
