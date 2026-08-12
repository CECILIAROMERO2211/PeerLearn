// src/config/firebase.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// REEMPLAZA ESTO CON TUS DATOS DE LA CONSOLA DE FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyCTXkMWUypCX7l_HzUUDdLkNybgnCLhvhc",
  authDomain: "peerlearn-dfb42.firebaseapp.com",
  projectId: "peerlearn-dfb42",
  storageBucket: "peerlearn-dfb42.firebasestorage.app",
  messagingSenderId: "46543352264",
  appId: "1:46543352264:web:2517448e301840ad6310fd",
  measurementId: "G-WC42XSW513"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar la autenticación con persistencia en el dispositivo
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { auth };