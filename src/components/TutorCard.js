import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

export default function TutorCard({
  tutor,
  onPress,
  styles,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.tutorName}>
          {tutor.nombre}
        </Text>

        <Text style={styles.tutorRating}>
          {tutor.calificacion}
        </Text>
      </View>

      <Text style={styles.tutorMateria}>
        {tutor.materia}
      </Text>

      <Text style={styles.tutorPrice}>
        Costo: {tutor.precio}
      </Text>
    </TouchableOpacity>
  );
}