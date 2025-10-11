<template>
  <div class="bg-white rounded-lg shadow p-4 flex flex-col items-start">
    <p class="text-gray-600">{{ material.imageUrl }}</p>
    <h2 class="font-bold text-lg">{{ material.name }}</h2>
    <p class="text-gray-600">{{ material.category }}</p>
    <p class="mt-1 font-medium">Quantidade: {{ material.quantity }}</p>
  </div>
</template>

<script setup lang="ts">
import type { Material } from "@/types/material";
defineProps<{ material: Material }>();
</script>
