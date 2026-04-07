import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useAuthStore = defineStore('auth', () => {
    const user = ref(null)
    const isLoggedIn = computed(() => user.value !== null)
    const username = computed(() => user.value ? user.value.name : "Invité")
    function login (name) {
        user.value = { name }
    }
    function logout() {
        user.value = null
    }

    return {user, isLoggedIn, username, login, logout}
})