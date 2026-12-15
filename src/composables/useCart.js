import { ref, computed } from "vue";

export function useCart() {
  const count = ref(0);

  const savedCart = localStorage.getItem("vue-shop-cart");

  const cartItems = ref(savedCart !== null ? JSON.parse(savedCart) : []);

  const addToCart = (item) => {
    const existingItem = cartItems.value.find(
      (cartItem) => cartItem.id === item.id,
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cartItems.value.push({ ...item, quantity: 1 });
    }

    count.value++;
    localStorage.setItem("vue-shop-cart", JSON.stringify(cartItems.value));
  };

  const removeFromCart = (item) => {
    const newCartItems = cartItems.value.filter(
      (cartItem) => item.id !== cartItem.id,
    );

    item.quantity > 1 ? item.quantity-- : (cartItems.value = newCartItems);

    count.value--;

    localStorage.setItem("vue-shop-cart", JSON.stringify(cartItems.value));
  };

  const sumOfGoods = computed(() => {

  return cartItems.value.reduce((sum, item) => {
    return sum + item.price * item.quantity
  }, 0)

})

  return { cartItems, addToCart, removeFromCart, sumOfGoods };
}
