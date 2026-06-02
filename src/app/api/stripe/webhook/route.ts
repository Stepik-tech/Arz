import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Tier, Status } from "@prisma/client";

// Имитация секретного Stripe ключа для вебхуков
const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || "";

export async function POST(req: Request) {
  try {
    const payload = await req.text();
    const signature = req.headers.get("stripe-signature") || "";

    // В реальной системе здесь будет верификация сигнатуры:
    // const event = stripe.webhooks.constructEvent(payload, signature, STRIPE_WEBHOOK_SECRET);
    
    // Для демо мы просто парсим объект события
    const event = JSON.parse(payload);

    console.log(`[Stripe Webhook] Received event: ${event.type}`);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const userId = session.metadata.userId; // ID пользователя, передаваемый при создании сессии
      const stripeSubId = session.subscription;
      const tierSelected = session.metadata.tier as Tier; // STARTER, PRO, ULTIMATE

      if (userId) {
        // Создаем или обновляем запись подписки в бэкенде
        await prisma.subscription.upsert({
          where: { userId },
          update: {
            tier: tierSelected,
            status: Status.ACTIVE,
            stripeSubId,
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // +30 дней
          },
          create: {
            userId,
            tier: tierSelected,
            status: Status.ACTIVE,
            stripeSubId,
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          }
        });
        console.log(`[Stripe Webhook] Active subscription for user ${userId} created/updated.`);
      }
    }

    if (event.type === "customer.subscription.deleted") {
      const subscription = event.data.object;
      const stripeSubId = subscription.id;

      // Деактивируем подписку в базе при отмене оплаты
      await prisma.subscription.updateMany({
        where: { stripeSubId },
        data: {
          status: Status.EXPIRED,
          endDate: new Date()
        }
      });
      console.log(`[Stripe Webhook] Subscription ${stripeSubId} marked as EXPIRED.`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Stripe Webhook error:", error);
    return NextResponse.json({ success: false, error: "Webhook handler failed" }, { status: 500 });
  }
}
