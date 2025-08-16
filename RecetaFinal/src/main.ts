import { createApp } from 'vue'
import { createPinia } from 'pinia'

import { getAuth, onAuthStateChanged } from "firebase/auth";
import { ref, onMounted } from 'vue';

import "bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

import App from './App.vue'
import router from './router'

const auth = getAuth();

const isLoggedIn = ref(false);

onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      // Usuario está logueado
      isLoggedIn.value = true;
    } else {
      // Usuario no está logueado
      isLoggedIn.value = false;
    }
  });
});

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
