<script setup>
import { RouterLink } from "vue-router";
import { useShopStore } from "../stores/shop";

const shop = useShopStore();
</script>

<template>
  <!--<div class="flex flex-wrap gap-16">-->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols- gap-10 justify-items-center">
    <RouterLink
      class="w-56 flex flex-col gap-2"
      v-for="item in shop.forSale"
      :to="`/item/${item.id}`"
    >
      <img
        class="rounded-md bg-beige w-sm"
        :src="item.photo"
        alt="280 by 320 pixel placeholder"
      />
      <div class="flex justify-between">
        <div>{{ item.title }}</div>
        <div class="font-bold">#{{ item.price }}</div>
      </div>
    </RouterLink>
  </div>
</template>
