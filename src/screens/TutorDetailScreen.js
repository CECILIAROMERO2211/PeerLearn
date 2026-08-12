import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";

import Button from "../components/Button";

import styles from "../styles/tutorDetailStyles";

export default function TutorDetailScreen({
  route,
  navigation,
}) {
  const { tutor } = route.params;

  const handleBook = () => {
    Alert.alert(
      "Asesoría Agendada",
      `La asesoría con ${tutor.nombre} fue registrada correctamente.`
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>
          ← Regresar
        </Text>
      </TouchableOpacity>

      <View style={styles.profileCard}>
        <Image
          source={{ uri: tutor.imagen }}
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            marginBottom: 15,
          }}
        />

        <Text style={styles.name}>
          {tutor.nombre}
        </Text>

        <Text style={styles.materia}>
          {tutor.materia}
        </Text>

        <Text style={styles.rating}>
          ⭐ {tutor.calificacion}
        </Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>
          Universidad
        </Text>

        <Text style={styles.infoText}>
          {tutor.experiencia}
        </Text>

        <Text style={styles.infoTitle}>
          Correo
        </Text>

        <Text style={styles.infoText}>
          {tutor.correo}
        </Text>

        <Text style={styles.infoTitle}>
          Teléfono
        </Text>

        <Text style={styles.infoText}>
          {tutor.telefono}
        </Text>

        <Text style={styles.infoTitle}>
          Precio
        </Text>

        <Text style={styles.priceText}>
          {tutor.precio}
        </Text>
      </View>

      <Button
        style={styles.bookButton}
        onPress={handleBook}
      >
        <Text style={styles.bookButtonText}>
          Agendar Asesoría
        </Text>
      </Button>
    </View>
  );
}