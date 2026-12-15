<script setup>
import { computed } from 'vue'
import { useRoute } from "vue-router"
import products from '@/data/products.js';

const route = useRoute()

const currentProduct = computed(() => {
    const existingItem = products.find(
        (product) => product.id === Number(route.params.id)
    );

    return existingItem;
})
</script>

<template>
    <h2>Страница товара</h2>
    <div v-if="currentProduct">{{ currentProduct.name }} {{ currentProduct.price }}</div>
    <div v-else> Товар не найден</div>
</template>