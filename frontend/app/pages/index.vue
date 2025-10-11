<template>
  <div class="max-w-4xl mx-auto">
    <!-- Formulário de criação de material -->
    <CreateMaterialForm @material-created="addMaterial" />

    <!-- Lista de materiais -->
    <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
      <MaterialCard
        v-for="material in materials"
        :key="material.id"
        :material="material"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import MaterialCard from "@/components/MaterialCard.vue";
import CreateMaterialForm from "@/components/CreateMaterialForm.vue";
import type { Material } from "@/types/material";

const materials = ref<Material[]>([]);

// Carregar materiais do backend
const fetchMaterials = async () => {
  try {
    const res = await fetch("http://localhost:8080/materials");
    materials.value = await res.json();
  } catch (err) {
    console.error("Erro ao buscar materiais:", err);
  }
};

onMounted(() => {
  fetchMaterials();
});

// Atualizar lista quando um material é criado
const addMaterial = (newMaterial: Material) => {
  materials.value.unshift(newMaterial);
};
</script>
