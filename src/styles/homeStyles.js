import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
    paddingTop: 50,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },

  userEmail: {
    fontSize: 14,
    color: "#6c757d",
  },

  logoutButton: {
    backgroundColor: "#dc3545",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#007bff",
    marginBottom: 15,
  },

  list: {
    paddingBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#e9ecef",
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  tutorName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },

  tutorRating: {
    fontSize: 16,
    color: "#ffc107",
    fontWeight: "bold",
  },

  tutorMateria: {
    fontSize: 14,
    color: "#007bff",
    marginTop: 4,
    fontWeight: "500",
  },

  tutorPrice: {
    fontSize: 14,
    color: "#28a745",
    marginTop: 4,
    fontWeight: "bold",
  },
});

export default styles;