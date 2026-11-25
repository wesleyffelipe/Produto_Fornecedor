import { Router } from "express";
import rodutoController from "../controllers/produtoController.js";

const router = Router();

router.get("/", rodutoController.listar);
router.get("/:id", ProdutoController.buscarPorId);
router.post("/", ProdutoController.criar);
router.put("/:id", ProdutoController.atualizar);
router.delete("/:id", ProdutoController.excluir);

export default router;
