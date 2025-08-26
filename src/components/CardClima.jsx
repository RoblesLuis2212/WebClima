import Formulario from "./Formulario";

const CardClima = () => {
  return (
    <section className="container text-center mt-3 border rounded border-white cardClima">
      <h2 className="text-center text-white mt-3 fs-1">Argentina</h2>
      <img
        src="https://cdn-icons-png.flaticon.com/512/3942/3942094.png"
        alt="logo clima"
        className="imgLogo"
      />
      <p>
        <strong className="fs-1 text-white">14°C</strong>
      </p>
      <Formulario></Formulario>
    </section>
  );
};

export default CardClima;
