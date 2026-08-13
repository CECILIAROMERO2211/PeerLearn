// src/config/firebase.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// REEMPLAZA ESTO CON TUS DATOS DE LA CONSOLA DE FIREBASE

};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar la autenticación con persistencia en el dispositivo
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { auth };
