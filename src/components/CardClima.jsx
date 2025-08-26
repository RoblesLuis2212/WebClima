import Formulario from "./Formulario";

const CardClima = () => {
  return (
    <section className="container text-center mt-5 border border-black">
      <img
        src="https://cdn-icons-png.flaticon.com/512/3942/3942094.png"
        alt="logo clima"
        className="imgLogo"
      />
      <Formulario></Formulario>
    </section>
  );
};

export default CardClima;
