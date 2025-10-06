import React, { useEffect, useState } from "react";
import "./Api.css";

function Api() {
  const [paisSeleccionado, setPaisSeleccionado] = useState("argentina");
  const [paisData, setPaisData] = useState(null);
  const [foto, setFoto] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${paisSeleccionado}`)
      .then((res) => res.json())
      .then((data) => setPaisData(data[0]))
      .catch(() => setPaisData(null));

    const accessKey = "Q5KgigKRDa2gnMZ_40THg-oAto_yxjTf3vzljcC9aS4";

    fetch(
      `https://api.unsplash.com/search/photos?query=${paisSeleccionado}&per_page=1&client_id=${accessKey}`
    )
      .then((res) => res.json())
      .then((data) => setFoto(data.results[0]?.urls?.regular))
      .catch(() => setFoto(null));
  }, [paisSeleccionado]);

  // 🔹 Traducción de regiones
  const traducirRegion = (region) => {
    const regiones = {
      Americas: "América",
      Europe: "Europa",
      Africa: "África",
      Asia: "Asia",
      Oceania: "Oceanía",
      Antarctic: "Antártida",
    };
    return regiones[region] || region;
  };

  // 🔹 Traducción de idiomas comunes
  const traducirIdioma = (idioma) => {
    const idiomas = {
      Spanish: "Español",
      Portuguese: "Portugués",
      English: "Inglés",
      French: "Francés",
      Italian: "Italiano",
      German: "Alemán",
      Guarani: "Guaraní",
    };
    return idiomas[idioma] || idioma;
  };

  // 🔹 Regla especial para Argentina
  const idiomaFinal = () => {
    if (!paisData || !paisData.languages) return "";
    const idiomaOriginal = Object.values(paisData.languages)[0];
    if (paisData.name.common === "Argentina") return "Español";
    return traducirIdioma(idiomaOriginal);
  };

  return (
    <div className="api-page">
      <h1>Destinos disponibles en nuestro sistema 🌍</h1>
      <p className="subtitulo">
        Explorá información sobre distintos países donde se encuentran nuestros
        hoteles asociados.
      </p>

      <div className="selector">
        <label htmlFor="pais">Elegí un país: </label>
        <select
          id="pais"
          value={paisSeleccionado}
          onChange={(e) => setPaisSeleccionado(e.target.value)}
        >
          <option value="argentina">Argentina</option>
          <option value="brasil">Brasil</option>
          <option value="chile">Chile</option>
          <option value="mexico">México</option>
          <option value="españa">España</option>
          <option value="italia">Italia</option>
        </select>
      </div>

      {paisData ? (
        <div className="api-card">
          <img
            src={paisData.flags.svg}
            alt={`Bandera de ${paisData.name.common}`}
            className="api-img"
          />
          <h2>{paisData.translations.spa.common}</h2>
          <p>🌍 Región: {traducirRegion(paisData.region)}</p>
          <p>🏙️ Capital: {paisData.capital[0]}</p>
          <p>🗣️ Idioma: {idiomaFinal()}</p>
          <p>
            👥 Población:{" "}
            {paisData.population.toLocaleString("es-AR")}
          </p>
        </div>
      ) : (
        <p>Cargando información...</p>
      )}

      {foto && (
        <div className="foto-turistica">
          <h3>Vista de {paisData?.translations?.spa?.common}</h3>
          <img src={foto} alt="pais" />
        </div>
      )}
    </div>
  );
}

export default Api;
