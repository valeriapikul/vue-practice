<script setup>
import { computed, ref, watch } from 'vue'
import ProductCard from './components/ProductCard.vue';
import Cart from './components/Cart.vue';
import { useCart } from './composables/useCart.js';
import products from './data/products.js';

const product = ref({
  name: 'Пиджак шерстяной',
  price: 24990,
  discount: 20,
  image: import.meta.env.BASE_URL + 'wool-blazer.png',
  inStock: true,
  sizes: [48, 50, 52],
  stock: 10,
  colors: [
    { id: 1, name: 'Чёрный', hex: '#000000', available: true },
    { id: 2, name: 'Синий', hex: '#1e3a8a', available: false },
    { id: 3, name: 'Бежевый', hex: '#d6c3a5', available: true },
  ]
})

const count = ref(0);
const selectedSize = ref(null);
const promo = ref('');
const quantity = ref(1)
const badgeLimit = 12000

const resetSize = () => {
  selectedSize.value = null;
}

const finalPrice = computed(() => {
  return product.value.price - (product.value.price * product.value.discount / 100);
})

const sizeText = computed(() => {
  return selectedSize.value === null ? 'не выбран' : selectedSize.value
})

const canAddToCart = computed(() => {
  return Boolean(product.value.inStock && selectedSize.value)
})

watch(selectedSize, (newSize, oldSize) => {
  console.log(`Размер: ${oldSize} → ${newSize}`)
})

const setOutOfStock = () => {
  product.value.inStock = false;
}

watch(() => product.value.inStock, (newVal) => {
  if (!newVal) resetSize()
})

const totalPrice = computed(() => {
  return finalPrice.value * quantity.value;
})

const applyPromo = () => {
  console.log(`Применён промокод: ${promo.value}`);
}

const openProduct = () => {
  console.log('Открываем карточку товара');
};

const availableColors = computed(() => {
  return product.value.colors.filter(color => {
    return color.available
  })
})

const { cartItems, addToCart, removeFromCart, sumOfGoods } = useCart()

</script>

<template>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="#top">Форма</a>
      <nav aria-label="Разделы магазина">
        <a href="#catalog">Каталог</a>
        <a class="cart-link" href="#cart">Корзина <span>{{ count }}</span></a>
      </nav>
    </div>
  </header>

  <RouterView />

  <main id="top" class="shell">
    <section class="hero" aria-labelledby="featured-title" @click="openProduct">
      <div class="hero-image">
        <img :src="product.image" :alt="product.name" fetchpriority="high" />
      </div>
      <div class="hero-details">
        <p class="eyebrow">В центре внимания</p>
        <h1 id="featured-title">{{ product.name }}</h1>
        <div class="price-row">
          <strong>{{ finalPrice }} ₽</strong>
          <del>{{ product.price }} ₽</del>
          <span class="discount">−{{ product.discount }}%</span>
        </div>
        <p class="availability" :class="{ unavailable: product.stock === 0 }">
          <template v-if="product.stock === 0">Нет в наличии</template>
          <template v-else-if="product.stock <= 3">Осталось мало, успейте купить!</template>
          <template v-else>В наличии</template>
        </p>

        <div class="options">
          <p class="field-label">Размер <span>· {{ sizeText }}</span></p>
          <div class="size-row" role="group" aria-label="Выбор размера">
            <button v-for="size in product.sizes" :key="size" type="button" class="size" :disabled="!product.inStock"
              :aria-pressed="selectedSize === size" @click.stop="selectedSize = size">{{ size }}</button>
            <button type="button" class="text-button" @click.stop="resetSize">Сбросить</button>
          </div>
          <p class="field-label">Доступные цвета</p>
          <ul class="colors">
            <li v-for="color in availableColors" :key="color.id">
              <span class="swatch" :style="{ backgroundColor: color.hex }"></span>{{ color.name }}
            </li>
          </ul>
        </div>

        <div class="purchase-row">
          <label class="quantity-label">
            Количество
            <input v-model.number="quantity" type="number" min="1" @click.stop />
          </label>
          <div class="subtotal"><span>Итого</span><strong>{{ totalPrice }} ₽</strong></div>
        </div>
        <button class="primary-button" type="button" :disabled="!canAddToCart" @click.stop="count++">
          В корзину
        </button>
        <details class="promo" @click.stop>
          <summary>Промокод</summary>
          <form @submit.prevent="applyPromo">
            <input v-model.trim="promo" aria-label="Промокод" placeholder="Введите код" />
            <button class="outline-button" type="submit">Применить</button>
          </form>
          <p v-if="promo !== ''">Ваш промокод: {{ promo }}</p>
        </details>
      </div>
    </section>

    <div class="shop-layout">
      <section id="catalog" aria-labelledby="catalog-title">
        <h2 id="catalog-title">Каталог</h2>
        <div class="catalog-grid">
          <ProductCard v-for="item in products" :key="item.id" :product="item" @add-to-cart="addToCart">
            <template #badge="{ discounted, label }">
              <span v-if="discounted" class="discount">{{ label }}</span>
            </template>
          </ProductCard>
        </div>
      </section>
      <Cart :cart-items="cartItems" :sum-of-goods="sumOfGoods" @add-to-cart="addToCart"
        @remove-from-cart="removeFromCart">
      </Cart>
    </div>
  </main>
  <footer class="shell footer">
    <a class="wordmark" href="#top">Форма</a>
    <details class="demo">
      <summary>Режим проверки</summary>
      <button class="text-button" type="button" @click="setOutOfStock">
        Товар закончился
      </button>
    </details>
  </footer>
</template>

<style src="./shop.css"></style>
