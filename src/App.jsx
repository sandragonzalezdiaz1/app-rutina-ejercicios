import { useEffect, useState } from 'react';
import './App.css'
import trabajosData from "./data/rutinas.js";
import { Row, ImagenSeleccionada } from "./styled.js";

function App() {
  
  const [trabajoActual, setTrabajoActual] = useState(0);

  const [ejercicioActual, setEjercicioActual] = useState(0);

  const trabajo = trabajosData[trabajoActual]; // Almacenamos el primer trabajo

  const [contador, setContador] = useState(5);
  const [crono, setCrono] = useState(false); // Inicializamos el cronometro en false

  useEffect(() => {
    if(!crono) return; //Si el cronometro no está en marcha, salimos del useEffect

    const temporizador = setTimeout(() => {
      // Si el contador no ha llegado a 0, restamos 1
      if(contador > 0) setContador((prev) => prev-1); // Es lo mismo que contador-1 pero funciona de manera asincrona
    
      // Si ha llegado a 0, cambiamos la imagen y reiniciamos el contador 
      else {
        //Si la posicion de la imagen actual es menor que la ultima posicion de la imagen del array
        if(ejercicioActual < trabajo.rutinas.length - 1){
          setEjercicioActual((prev) => prev+1); // prev guarda la imagen actual
          setContador(5); // Reseteamos el contador

        } else { //Cuando llega a la ultima imagen
          setEjercicioActual(0);
          setContador(5);
        
        }
      }
     } , 1000); //Cada segundo comprueba si el contador ha llegado a 0

    return () => clearTimeout(temporizador); // Limpiamos el temporizador 
  }, [contador, crono, ejercicioActual, trabajo.rutinas.length, trabajoActual]);

  // Función para navegar al trabajo siguiente
  const siguienteTrabajo = () => {
    // En prev se guarda el trabajo actual
    setTrabajoActual((prev) => (prev + 1) % trabajosData.length); // % Rotacion circular: Cuando llegamos al ultimo elemento del array, vuelve al primero
    setEjercicioActual(0); // Reseteamos en el primer ejercicio
    setContador(5); // Reseteamos el contador para que empiece en 5
  }

  const anteriorTrabajo = () =>{
    setTrabajoActual((prev) =>(prev - 1 + trabajosData.length) % trabajosData.length);
    setEjercicioActual(0);
    setContador(5);
  }

  return (
    <div>
      <div className='titulo'>
      <button onClick={anteriorTrabajo}>⬅️</button>
      <h1>{trabajo.titulo}</h1>
      <button onClick={siguienteTrabajo}>➡️</button>
      </div>
      <div className='botones'>
        <button onClick={() => setCrono(true)} disabled={crono}>Start routine</button>
       {/* <button onClick={() => setCrono(false)}>Pausa</button> */}
        <button onClick={() => setCrono(!crono)}>{crono ? "Pause" : "Continue"}</button>
      </div>
      <h2>Time: {contador} seconds</h2>
      <Row>
        {trabajo.rutinas.map((ej,indice) => <img src={ej.img} onClick={() => setEjercicioActual(indice)} alt={`Exercise ${indice + 1}`}/>
        )}
      </Row>
      <ImagenSeleccionada>
          <img src={trabajo.rutinas[ejercicioActual].img} alt="Selected exercise" />
          <div className='info-descripcion'>
          <h3>{trabajo.rutinas[ejercicioActual].ejercicio}</h3>
          <p>Repetitions: {trabajo.rutinas[ejercicioActual].reps}</p>
          </div>
      </ImagenSeleccionada>
    </div>
  )
}

export default App
