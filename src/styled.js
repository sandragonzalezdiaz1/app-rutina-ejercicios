import styled from "styled-components";

export const Row = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr); /* Muestra 3 imagenes en fila */
    gap: 20px; /*Espaciado entre imagenes */
    max-width: 500px;
    margin: auto;

    img {
        width: 100%;
        height: 200px;
        transition: tranform 0.3s; /* Añade una animación suave */
        cursor: pointer;

    }

    img:hover {
        transform: scale(1.1); /* Aumenta el tamaño de la imagen al pasar el raton */
    }


`;

export const ImagenSeleccionada = styled.div`

    display: flex;
    flex-direction: column; /* Los elementos se disponen en columnas */
    justify-content: center;
    align-items: center;
    margin-top: 20px;

    img {
        width: 20%;
        border: 3px solid rgba(190, 23, 104, 1);
        border-radius: 10px;
    }

    .info-descripcion h3{
        font-size: 20px;
        margin: 5px 0;

    }

    .info-descripcion p{
        font-size: 16px;
        margin: 3px 0;
    }


`;