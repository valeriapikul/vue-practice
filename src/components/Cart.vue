<script setup>
const props = defineProps({ cartItems: Array, sumOfGoods: Number })
const emit = defineEmits(['add-to-cart', 'remove-from-cart'])

</script>

<template>
    <section id="cart" class="cart" aria-labelledby="cart-title">
        <h2 id="cart-title">Корзина</h2>
        <p v-if="!cartItems.length" class="empty-cart">Пока здесь пусто</p>
        <ul v-else class="cart-items" aria-live="polite">
            <li v-for="item in cartItems" :key="item.id">
                <div>
                    <strong>{{ item.name }}</strong>
                    <span>{{ item.quantity }} шт.</span>
                </div>
                <button @click.stop="emit('add-to-cart', item)">+</button>
                <button @click.stop="emit('remove-from-cart', item)" >-</button>
            </li>
        </ul>
        <p>Итого: {{ sumOfGoods }}</p>
    </section>
</template>