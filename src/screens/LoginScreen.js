import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";

import { AuthContext } from "../context/AuthContext";

import Input from "../components/Input";
import Button from "../components/Button";

import styles from "../styles/loginStyles";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Por favor llena todos los campos.");
      return;
    }

    setLoading(true);

    try {
      await login(email, password);
    } catch (error) {
      console.log(error);

      if (error.code === "auth/invalid-credential") {
        Alert.alert("Error", "Correo o contraseña incorrectos.");
      } else {
        Alert.alert("Error", "Ocurrió un error al iniciar sesión.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PeerLearn</Text>

      <Text style={styles.subtitle}>
        Inicia sesión para encontrar a tu tutor
      </Text>

      <Input
        style={styles.input}
        placeholder="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Input
        style={styles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button
        style={styles.button}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text style={styles.buttonText}>Ingresar</Text>
        )}
      </Button>

      <TouchableOpacity
        style={styles.linkContainer}
        onPress={() => navigation.navigate("Register")}
      >
        <Text style={styles.linkText}>
          ¿No tienes cuenta?{" "}
          <Text style={styles.linkBold}>
            Regístrate aquí
          </Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}