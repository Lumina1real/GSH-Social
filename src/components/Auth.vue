<script setup>
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore()
</script>

<template>
    <div>
        <p>Utilisateur : {{ auth.username }}</p>

        <button v-if="!auth.isLoggedIn" @click="auth.login('elo')">
            Se connecter
        </button>
        <button v-else @click="auth.logout">
            Se déconnecter
        </button>
    </div>
</template>