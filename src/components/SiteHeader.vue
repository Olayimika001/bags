<script setup>
import { ShoppingBagIcon } from "@heroicons/vue/24/outline";
import { useShopStore } from "../stores/shop";

const shop = useShopStore();
</script>

<template>
  <div class="flex justify-between items-center">
    <RouterLink class="text-3xl" to="/">
      <div class="flex-shrink-0 flex items-center">
          <Link class="font-heading font-bold text-2xl text-slate-900 tracking-tight" href="index.html"> <Image variant="cover" class="h-28 w-25 z-10" src="src/assets/pictures/removed background.png" alt="Woman shopping" /></Link>
        </div>
    </RouterLink>

    <RouterLink class="flex gap-2 text-gray-500 hover:text-black" to="/cart">
      <ShoppingBagIcon class="h-6 w-6" />
      <span class="text-black">{{ shop.cartQuantity }}</span>
    </RouterLink>
  </div>
</template>