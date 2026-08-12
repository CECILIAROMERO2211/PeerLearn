import { api } from "./api";
import CONSTANTS from "../resources/constants";

export const getTutors = async () => {
  const data = await api("/users");

  return data.users.map((user, index) => ({
    id: user.id.toString(),
    nombre: `${user.firstName} ${user.lastName}`,
    materia:
      CONSTANTS.SUBJECTS[
        index % CONSTANTS.SUBJECTS.length
      ],
    precio: CONSTANTS.DEFAULT_PRICE,
    calificacion: CONSTANTS.DEFAULT_RATING,
    experiencia: `Docente de ${user.university}.`,
    correo: user.email,
    telefono: user.phone,
    imagen: user.image,
  }));
};