import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { key, deviceId, deviceName, ip } = await req.json();

    if (!key || !deviceId || !deviceName) {
      return NextResponse.json({ success: false, error: "Missing parameters" }, { status: 400 });
    }

    // 1. Проверяем существование и активность лицензионного ключа
    const licenseKey = await prisma.licenseKey.findUnique({
      where: { key },
      include: {
        user: {
          include: { subscription: true }
        }
      }
    });

    if (!licenseKey || !licenseKey.isActive) {
      return NextResponse.json({ success: false, error: "Invalid or inactive key" }, { status: 403 });
    }

    // 2. Проверяем статус подписки пользователя
    const sub = licenseKey.user.subscription;
    if (!sub || sub.status === "EXPIRED") {
      return NextResponse.json({ success: false, error: "Subscription expired" }, { status: 403 });
    }

    // 3. Реализуем Single-Device Enforcement (сброс старых сессий)
    // Удаляем предыдущие активации этого ключа на других устройствах
    await prisma.activation.deleteMany({
      where: { licenseKeyId: licenseKey.id }
    });

    // 4. Регистрируем новую активацию
    const activation = await prisma.activation.create({
      data: {
        licenseKeyId: licenseKey.id,
        deviceId,
        deviceName,
        ip: ip || req.headers.get("x-forwarded-for") || "127.0.0.1"
      }
    });

    // 5. Отдаем тариф и доступные лимиты софту
    return NextResponse.json({
      success: true,
      tier: sub.tier,
      activationId: activation.id,
      user: {
        username: licenseKey.user.username,
        email: licenseKey.user.email
      }
    });

  } catch (error) {
    console.error("Activation API error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
