import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
/*import { router } from '@/router'*/

export interface user{
  id: string
}

export const useAuthStore = defineStore('auth', () => {
  
  // state:
    const user = ref<user|null>(null)
    const accessToken = ref<string|null>(null)
    const isAuthenticated = computed(() => !!accessToken.value)

  // actions:
    async function login(id:string){
      try{
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(id)
        })
        const data = await response.json();
        
        user.value = data.user
        accessToken.value = data.token
      }catch(error){
        throw new Error('Login failed');
      }
    }

    function logout(){
      user.value = null
      accessToken.value = null
    }

  // return:
    return {user, accessToken, isAuthenticated, login, logout}
})
