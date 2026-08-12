import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
    paddingTop: 50,
    paddingHorizontal: 20,
  },

  backButton: {
    marginBottom: 20,
  },

  backButtonText: {
    color: "#007bff",
    fontSize: 16,
    fontWeight: "bold",
  },

  profileCard: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e9ecef",
  },

  avatar: {
    fontSize: 50,
    marginBottom: 10,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },

  materia: {
    fontSize: 16,
    color: "#007bff",
    fontWeight: "500",
    marginTop: 4,
  },

  rating: {
    fontSize: 14,
    color: "#ffc107",
    marginTop: 4,
    fontWeight: "bold",
  },

  infoSection: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#e9ecef",
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
    marginTop: 10,
  },

  infoText: {
    fontSize: 15,
    color: "#6c757d",
    lineHeight: 22,
  },

  priceText: {
    fontSize: 18,
    color: "#28a745",
    fontWeight: "bold",
    marginTop: 5,
  },

  bookButton: {
    backgroundColor: "#007bff",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },

  bookButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default styles;