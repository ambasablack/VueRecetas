<template>
  <div class="container">
    <!-- Formulario para iniciar sesión -->
    <div  v-if="!isLoggedIn">
      <h5>Iniciar Sesión</h5>
      <form @submit.prevent="login">
        <div class="mb-3">
          <label for="email" class="form-label">Correo Electrónico</label>
          <input type="email" class="form-control" id="email" v-model="email" required />
        </div>
        <div class="mb-3">
          <label for="password" class="form-label">Contraseña</label>
          <input type="password" class="form-control" id="password" v-model="password" required />
        </div>
        <button type="submit" class="btn btn-primary">Iniciar Sesión</button>
      </form>
    </div>

    <!-- Mensaje de sesión iniciada -->
    <div v-else>
      <h5>¡Sesión Iniciada!</h5>
      <p>Bienvenido, {{ userEmail }}.</p>
      <button class="btn btn-danger" @click="logout">Cerrar Sesión</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth'

// Definición de estados reactivos
const email = ref<string>("")
const password = ref<string>("")
const isLoggedIn = ref<boolean>(false)
const userEmail = ref<string | null>(null)
const router = useRouter()

// Función para manejar el login
const login = async () => {
  const auth = getAuth()
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email.value, password.value)
    isLoggedIn.value = true
    userEmail.value = userCredential.user.email
    email.value = ""
    password.value = ""
  } catch (error) {
    console.error("Error al iniciar sesión:", error)
    alert("Correo o contraseña incorrectos.")
  }
}

// Función para manejar el cierre de sesión
const logout = async () => {
  const auth = getAuth()
  try {
    await signOut(auth)
    isLoggedIn.value = false
    userEmail.value = null
    alert("Sesión cerrada.")
    router.push('/recetas') // Cambia a la ruta que desees para la página principal
  } catch (error) {
    console.error("Error al cerrar sesión:", error)
  }
}

// Comprobar el estado de autenticación cuando se monta el componente
onMounted(() => {
  const auth = getAuth()
  onAuthStateChanged(auth, (user) => {
    if (user) {
      isLoggedIn.value = true
      userEmail.value = user.email
    } else {
      isLoggedIn.value = false
      userEmail.value = null
    }
  })
})
</script>

<style scoped>
/* Estilos opcionales */
</style>
