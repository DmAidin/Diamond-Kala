import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [], // هر آیتم: { id, title, price, quantity, image }
    totalQuantity: 0,
    totalPrice: 0,
  },
  reducers: {
    addToCart(state, action) {
      const item = action.payload;
      const id = item._id || item.id;
      const existingItem = state.items.find((i) => i.id === id);

      if (existingItem) {
        // اگر محصول موجود است، تعداد را افزایش بده
        existingItem.quantity += 1;
      } else {
        // اگر محصول جدید است، به آرایه اضافه کن
        state.items.push({
          id,
          title: item.name || item.title,
          price: item.price,
          image: item.image,
          quantity: 1,
        });
      }

      // به‌روزرسانی تعداد کل و قیمت کل
      state.totalQuantity += 1;
      state.totalPrice += item.price;
    },

    removeFromCart(state, action) {
      const id = action.payload;
      const existingItem = state.items.find((i) => i.id === id);
      if (!existingItem) return;

      // حذف محصول از آرایه و کاهش تعداد و قیمت کل
      state.totalQuantity -= existingItem.quantity;
      state.totalPrice -= existingItem.price * existingItem.quantity;
      state.items = state.items.filter((i) => i.id !== id);
    },

    increaseQuantity(state, action) {
      const id = action.payload;
      const existingItem = state.items.find((i) => i.id === id);
      if (existingItem) {
        existingItem.quantity += 1;
        state.totalQuantity += 1;
        state.totalPrice += existingItem.price;
      }
    },

    decreaseQuantity(state, action) {
      const id = action.payload;
      const existingItem = state.items.find((i) => i.id === id);
      if (!existingItem) return;

      if (existingItem.quantity > 1) {
        // کاهش تعداد اگر بیشتر از 1 باشد
        existingItem.quantity -= 1;
        state.totalQuantity -= 1;
        state.totalPrice -= existingItem.price;
      } else {
        // اگر تعداد به 1 رسید و کاربر بخواهد کمتر کند، محصول را حذف کن
        state.items = state.items.filter((i) => i.id !== id);
        state.totalQuantity -= 1;
        state.totalPrice -= existingItem.price;
      }
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;
