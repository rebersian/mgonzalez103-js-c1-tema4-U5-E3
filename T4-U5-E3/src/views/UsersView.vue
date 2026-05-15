<template>
  <div class="container">
    <h1>Usuarios</h1>

    <p v-if="loading">Cargando usuarios...</p>

    <p v-if="error" style="color: red">
      {{ error }}
    </p>

    <ul v-if="!loading && !error">
      <li v-for="user in users" :key="user.id">{{ user.id }} - {{ user.name }}</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getUsers, type User } from '@/services/userService';

const users = ref<User[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);

onMounted(async () => {
  loading.value = true;

  try {
    users.value = await getUsers();
  } catch (e: unknown) {
    if (e instanceof Error) {
      error.value = e.message;
    } else {
      error.value = 'Error desconocido';
    }
  } finally {
    loading.value = false;
  }
});
</script>
<style>
.container {
  max-width: 600px;
  margin: auto;
  font-family: Arial;
}
</style>
