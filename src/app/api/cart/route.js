/*
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route"; // مسیر درست auth route
import prisma from "../../lib/prisma";

// 🟢 GET - دریافت سبد خرید
export async function GET() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) return new Response("Unauthorized", { status: 401 });

  try {
    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: { items: true },
    });

    if (!cart) {
      return new Response(JSON.stringify({ items: [], totalQuantity: 0, totalPrice: 0 }), {
        status: 200,
      });
    }

    return new Response(JSON.stringify(cart), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
    });
  }
}

// 🟡 POST - اضافه‌کردن محصول به سبد
export async function POST(request) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) return new Response("Unauthorized", { status: 401 });

  try {
    const { productId, title, price, quantity = 1 } = await request.json();

    if (!productId || !title || !price) {
      return new Response(JSON.stringify({ error: "Invalid data" }), { status: 400 });
    }

    let cart = await prisma.cart.findUnique({
      where: { userId },
      include: { items: true },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: {
          userId,
          totalQuantity: 0,
          totalPrice: 0,
        },
      });
    }

    const existingItem = cart.items.find((item) => item.productId === productId);

    if (existingItem) {
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          title,
          price,
          quantity,
        },
      });
    }

    await prisma.cart.update({
      where: { id: cart.id },
      data: {
        totalQuantity: { increment: quantity },
        totalPrice: { increment: price * quantity },
      },
    });

    return new Response(JSON.stringify({ message: "Added to cart" }), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
    });
  }
}

// 🔵 PATCH - افزایش/کاهش تعداد محصول
export async function PATCH(request) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) return new Response("Unauthorized", { status: 401 });

  try {
    const { itemId, type } = await request.json();

    const item = await prisma.cartItem.findUnique({ where: { id: itemId } });
    if (!item) return new Response("Item not found", { status: 404 });

    let updatedItem;

    if (type === "increase") {
      updatedItem = await prisma.cartItem.update({
        where: { id: itemId },
        data: { quantity: { increment: 1 } },
      });
      await prisma.cart.update({
        where: { id: item.cartId },
        data: {
          totalQuantity: { increment: 1 },
          totalPrice: { increment: item.price },
        },
      });
    } else if (type === "decrease" && item.quantity > 1) {
      updatedItem = await prisma.cartItem.update({
        where: { id: itemId },
        data: { quantity: { decrement: 1 } },
      });
      await prisma.cart.update({
        where: { id: item.cartId },
        data: {
          totalQuantity: { decrement: 1 },
          totalPrice: { decrement: item.price },
        },
      });
    }

    return new Response(JSON.stringify(updatedItem), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response("Server error", { status: 500 });
  }
}

// 🔴 DELETE - حذف یک آیتم از سبد خرید
export async function DELETE(request) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) return new Response("Unauthorized", { status: 401 });

  try {
    const { itemId } = await request.json();

    const item = await prisma.cartItem.findUnique({ where: { id: itemId } });
    if (!item) return new Response("Item not found", { status: 404 });

    await prisma.cartItem.delete({ where: { id: itemId } });
    await prisma.cart.update({
      where: { id: item.cartId },
      data: {
        totalQuantity: { decrement: item.quantity },
        totalPrice: { decrement: item.price * item.quantity },
      },
    });

    return new Response(JSON.stringify({ message: "Item removed" }), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response("Server error", { status: 500 });
  }
}
*/