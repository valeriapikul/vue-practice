<script setup>
const props = defineProps({ product: Object })
const emit = defineEmits(['add-to-cart'])
const isOnSale = true
</script>

<template>
  <article class="product-card">
    <h3>{{ product.name }}</h3>
    <slot name="badge" :discounted="isOnSale" label="Со скидкой" />
    <p>{{ product.price }} ₽</p>
    <slot />
    <button class="outline-button" type="button" @click="emit('add-to-cart', product)">В корзину</button>
    <RouterLink :to="`/products/${product.id}`">Подробнее</RouterLink>
  </article>
</template>
