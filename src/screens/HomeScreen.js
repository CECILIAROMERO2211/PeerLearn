import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";

import useAuth from "../hooks/useAuth";

import TutorCard from "../components/TutorCard";

import styles from "../styles/homeStyles";

import { getTutors } from "../services/tutorService";

export default function HomeScreen({ navigation }) {
  const { logout, user } = useAuth();

  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTutors();
  }, []);

  const loadTutors = async () => {
    try {
      const data = await getTutors();
      setTutors(data);
    } catch (error) {
      Alert.alert(
        "Error",
        "No fue posible cargar los tutores."
      );
    } finally {
      setLoading(false);
    }
  };

  const renderTutor = ({ item }) => (
    <TutorCard
      tutor={item}
      styles={styles}
      onPress={() =>
        navigation.navigate("TutorDetail", {
          tutor: item,
        })
      }
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>
            ¡Hola!
          </Text>

          <Text style={styles.userEmail}>
            {user?.email}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={logout}
        >
          <Text style={styles.logoutText}>
            Salir
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>
        Tutores Disponibles
      </Text>

      {loading ? (
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          Cargando tutores...
        </Text>
      ) : (
        <FlatList
          data={tutors}
          keyExtractor={(item) => item.id}
          renderItem={renderTutor}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}