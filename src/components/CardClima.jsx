import Formulario from "./Formulario";
import { useState, useEffect } from "react";

const CardClima = () => {
  const [datosClima, setDatosClima] = useState({});

  const consultarAPI = async (ubicacion, pais) => {
    try {
      const respuesta = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${ubicacion},${pais}&appid=a25d41c8b3b1f06792ab32c12180e93d`
      );
      if (respuesta.status === 200) {
        const datos = await respuesta.json();
        setDatosClima(datos);
        console.log(datos);
      }
      console.log(respuesta);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <>
      <section className="container text-center mt-3 border rounded border-white cardClima">
        <h2 className="text-center text-white mt-3 fs-1">
          {datosClima && datosClima.name
            ? datosClima.name
            : "Esperando resultados..."}
        </h2>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3942/3942094.png"
          alt="logo clima"
          className="imgLogo"
        />
        <p>
          <strong className="fs-1 text-white">
            {datosClima.main
              ? `${Math.round(datosClima.main.temp - 273.5)}°C`
              : "0°C"}
          </strong>
        </p>
        <Formulario onBuscar={consultarAPI}></Formulario>
      </section>
    </>
  );
};

export default CardClima;
