
import ejercicio1 from "../assets/imagenes/ej1.png"; //Para acceder a un nivel superior se usa '../'
import ejercicio2 from "../assets/imagenes/ej2.png";
import ejercicio3 from "../assets/imagenes/ej3.png";
import ejercicio4 from "../assets/imagenes/ej4.png";
import ejercicio5 from "../assets/imagenes/ej5.png";
import ejercicio6 from "../assets/imagenes/ej6.png";
import ejercicio7 from "../assets/imagenes/ej7.png";
import ejercicio8 from "../assets/imagenes/ej8.png";
import ejercicio9 from "../assets/imagenes/ej9.png";


export default [
  {
    titulo: "Workout routine 1",
    rutinas: [
      {
        ejercicio: "Flutter Kicks",
        img: ejercicio1,
        reps: 10,
      },
      {
        ejercicio: "Clamshel",
        img: ejercicio2,
        reps: 15,
      },
      {
        ejercicio: "Donkey Kicks",
        img: ejercicio3,
        reps: 12,
      },
    ],
  },
  {
    titulo: "Workout routine 2",
    rutinas: [
      {
        ejercicio: "Jumping Jacks",
        img: ejercicio4,
        reps: 15,
      },
      {
        ejercicio: "Shoulder Toner",
        img: ejercicio5,
        reps: 10,
      },
      {
        ejercicio: "Standing Leg Abductions",
        img: ejercicio6,
        reps: 12,
      },
    ],
  },
  {
    titulo: "Workout routine 3",
    rutinas: [
      {
        ejercicio: "Swimmers",
        img: ejercicio7,
        reps: 10,
      },
      {
        ejercicio: "Push Ups",
        img: ejercicio8,
        reps: 12,
      },
      {
        ejercicio: "Bench Press",
        img: ejercicio9,
        reps: 12,
      },
    ],
  }
];
