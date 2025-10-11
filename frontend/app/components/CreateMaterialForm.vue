<template>
  <form @submit.prevent="onSubmit" class="p-4 bg-white rounded shadow-md w-96 mx-auto mt-8">
    <div class="mb-4">
      <label class="block mb-1 font-medium">Nome</label>
      <input v-model="formData.name" class="border p-2 rounded w-full" />
    </div>

    <div class="mb-4">
      <label class="block mb-1 font-medium">Categoria</label>
      <textarea v-model="formData.category" class="border p-2 rounded w-full"></textarea>
    </div>

    <div class="mb-4">
      <label class="block mb-1 font-medium">Quantidade</label>
      <input type="number" v-model.number="formData.quantity" class="border p-2 rounded w-full" />
    </div>

    <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
      Cadastrar
    </button>

    <p v-if="success" class="text-green-600 mt-2">{{ success }}</p>
    <p v-if="error" class="text-red-600 mt-2">{{ error }}</p>
  </form>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import type { Material } from "@/types/material";

const emit = defineEmits<{
  (e: "material-created", material: Material): void;
}>();

const isSubmitting = ref(false);
const success = ref<string | null>(null);
const error = ref<string | null>(null);

const formData = reactive({
  name: "",
  category: "",
  quantity: 1,
  imageUrl: "",
});

const onSubmit = async () => {
  isSubmitting.value = true;
  success.value = null;
  error.value = null;

  try {
    const res = await fetch("http://localhost:8080/materials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!res.ok) throw new Error("Erro ao criar material");

    const created: Material = await res.json();
    success.value = `Material ${created.name} criado!`;
    emit("material-created", created);

    formData.name = "";
    formData.category = "";
    formData.quantity = 1;
    formData.imageUrl = "";
  } catch (err: unknown) {
    if (err instanceof Error) error.value = err.message;
    else error.value = "Erro desconhecido";
  } finally {
    isSubmitting.value = false;
  }
};
</script>
