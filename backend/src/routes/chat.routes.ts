import { Router } from "express";
import { getConversations, getMessagesWithUser, sendMessage, deleteMessage, logCall } from "../controllers/chat.controller";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

router.get("/conversations", authenticateToken, getConversations);
router.get("/messages/:partnerId", authenticateToken, getMessagesWithUser);
router.post("/send", authenticateToken, sendMessage);
router.delete("/message/:messageId", authenticateToken, deleteMessage);
router.post("/log-call", authenticateToken, logCall);

export default router;
