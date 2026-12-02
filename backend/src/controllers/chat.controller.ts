import { Response } from "express";
import { PrismaClient } from "@prisma/client";
import { AuthRequest } from "../middlewares/auth.middleware";

const prisma = new PrismaClient();

export const getConversations = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const userId = req.user.id;

    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: userId },
          { receiverId: userId }
        ]
      },
      include: {
        sender: { select: { id: true, name: true, role: true, avatar: true, district: true, phone: true } },
        receiver: { select: { id: true, name: true, role: true, avatar: true, district: true, phone: true } },
        listing: { select: { id: true, title: true, price: true, imagesJson: true } }
      },
      orderBy: { createdAt: "desc" }
    });

    const conversationMap = new Map();

    messages.forEach((msg) => {
      const partner = msg.senderId === userId ? msg.receiver : msg.sender;
      if (!conversationMap.has(partner.id)) {
        conversationMap.set(partner.id, {
          partner,
          lastMessage: msg.text,
          lastMessageDate: msg.createdAt,
          listing: msg.listing,
          unread: !msg.read && msg.receiverId === userId
        });
      }
    });

    return res.json({ conversations: Array.from(conversationMap.values()) });
  } catch (error: any) {
    return res.status(500).json({ message: "Failed to fetch chat conversations" });
  }
};

export const getMessagesWithUser = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const userId = req.user.id;
    const { partnerId } = req.params;

    const partnerUser = await prisma.user.findUnique({
      where: { id: partnerId },
      select: { id: true, name: true, role: true, avatar: true, district: true, phone: true }
    });

    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: userId, receiverId: partnerId },
          { senderId: partnerId, receiverId: userId }
        ]
      },
      include: {
        sender: { select: { id: true, name: true, phone: true } },
        receiver: { select: { id: true, name: true, phone: true } },
        listing: { select: { id: true, title: true, price: true } }
      },
      orderBy: { createdAt: "asc" }
    });

    // Mark unread messages as read
    await prisma.message.updateMany({
      where: {
        senderId: partnerId,
        receiverId: userId,
        read: false
      },
      data: { read: true }
    });

    return res.json({ partner: partnerUser, messages });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch messages" });
  }
};

export const sendMessage = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { receiverId, listingId, text } = req.body;

    if (!receiverId || !text) {
      return res.status(400).json({ message: "Receiver and message text are required" });
    }

    const message = await prisma.message.create({
      data: {
        senderId: req.user.id,
        receiverId,
        listingId: listingId || undefined,
        text
      },
      include: {
        sender: { select: { id: true, name: true, phone: true } },
        receiver: { select: { id: true, name: true, phone: true } }
      }
    });

    // Create notification for receiver
    await prisma.notification.create({
      data: {
        userId: receiverId,
        title: "New Chat Message",
        message: `${req.user.name}: "${text.slice(0, 40)}..."`,
        link: `/chat?partnerId=${req.user.id}`
      }
    });

    return res.status(201).json({ message });
  } catch (error: any) {
    return res.status(500).json({ message: "Failed to send message" });
  }
};

export const deleteMessage = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { messageId } = req.params;

    const message = await prisma.message.findUnique({
      where: { id: messageId }
    });

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    if (message.senderId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: "You can only delete messages sent by you." });
    }

    await prisma.message.delete({
      where: { id: messageId }
    });

    return res.json({ message: "Message deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete message" });
  }
};

export const logCall = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { receiverId, callType, duration } = req.body;

    let text = "📞 Missed Voice Call";
    let notifTitle = "📞 Missed Voice Call";
    let notifMsg = `You missed an in-app voice call from ${req.user.name}.`;

    if (callType === 'DECLINED') {
      text = "📞 Voice Call Declined";
      notifTitle = "📞 Voice Call Declined";
      notifMsg = `In-app voice call was declined by ${req.user.name}.`;
    } else if (callType === 'COMPLETED') {
      const mins = Math.floor((duration || 0) / 60);
      const secs = (duration || 0) % 60;
      const durationStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      text = `📞 Voice Call (${durationStr})`;
      notifTitle = "📞 Voice Call Ended";
      notifMsg = `Voice call with ${req.user.name} ended (${durationStr}).`;
    }

    const message = await prisma.message.create({
      data: {
        senderId: req.user.id,
        receiverId,
        text
      },
      include: {
        sender: { select: { id: true, name: true, phone: true } },
        receiver: { select: { id: true, name: true, phone: true } }
      }
    });

    await prisma.notification.create({
      data: {
        userId: receiverId,
        title: notifTitle,
        message: notifMsg,
        link: `/chat?partnerId=${req.user.id}`
      }
    });

    return res.status(201).json({ message });
  } catch (error: any) {
    console.error("Log call error:", error);
    return res.status(500).json({ message: "Failed to log call event" });
  }
};
