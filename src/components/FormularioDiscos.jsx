import { useState } from "react";

/**
 * FormularioDiscos (CONTROLADO)
 */

const discoInfo = {
  nombre: "",
  artista: "", // grupo o intérprete
  anio: "",
  genero: "", // rock , progressive , punk , trash
  localizacion: "", // ES-001AA
  prestado: false, // boolean, por defecto false
};

const validarDisco = (data) => {
  const errores = {};

  // nombre: obligatorio y min 5
  if (!data.nombre.trim()) errores.nombre = "El nombre es obligatorio.";
  else if (data.nombre.trim().length < 5)
    errores.nombre = "Debe tener al menos 5 caracteres.";

  // artista/grupo: obligatorio y min 5
  if (!data.artista.trim())
    errores.artista = "El grupo/intérprete es obligatorio.";
  else if (data.artista.trim().length < 5)
    errores.artista = "Debe tener al menos 5 caracteres.";

  // año: 4 numéricos
  if (!/^\d{4}$/.test(data.anio.trim()))
    errores.anio = "El año debe tener 4 números (ej: 1999).";

  // tipo música: obligatorio
  if (!data.genero) errores.genero = "Selecciona un tipo de música.";

  // localización: ES-001AA (ES-  3 dígitos  2 letras mayúsculas)
  if (!/^ES-\d{3}[A-Z]{2}$/.test(data.localizacion.trim()))
    errores.localizacion = "Formato: ES-001AA (AA en mayúscula).";

  return errores;
};

function FormularioDiscos() {
  const [discoData, setDiscoData] = useState(discoInfo);
  const [discoErrores, setDiscoErrores] = useState({});

  const handleDiscoChange = (e) => {
    const { id, type, value, checked } = e.target;

    setDiscoData((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    }));

    // limpiar error en tiempo real si corrige
    if (discoErrores[id]) {
      setDiscoErrores((prev) => ({
        ...prev,
        [id]: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errores = validarDisco(discoData);
    setDiscoErrores(errores);

    if (Object.keys(errores).length === 0) {
      console.log("Nuevo disco:", discoData);
      setDiscoData(discoInfo);
    } else {
      console.log("Errores de validación:", errores);
    }
  };

  return (
    <section className="bg-white p-6 rounded-xl shadow-xl max-w-xl mx-auto w-full">
      <h3 className="text-2xl font-bold mb-6 border-b pb-2">
        Formulario Discos (Controlado)
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Nombre */}
        <div>
          <label htmlFor="nombre" className="block text-sm font-semibold">
            Nombre del disco
          </label>
          <input
            id="nombre"
            type="text"
            value={discoData.nombre}
            onChange={handleDiscoChange}
            required
            className={`mt-1 block w-full p-2 border ${
              discoErrores.nombre ? "border-red-600" : "border-gray-300"
            } rounded-md`}
            aria-invalid={!!discoErrores.nombre}
            aria-describedby={
              discoErrores.nombre ? "error-nombre-disco" : undefined
            }
          />
          {discoErrores.nombre && (
            <p id="error-nombre-disco" className="mt-1 text-sm text-red-600">
              {discoErrores.nombre}
            </p>
          )}
        </div>

        {/* Grupo / intérprete */}
        <div>
          <label htmlFor="artista" className="block text-sm font-semibold">
            Grupo / intérprete
          </label>
          <input
            id="artista"
            type="text"
            value={discoData.artista}
            onChange={handleDiscoChange}
            required
            className={`mt-1 block w-full p-2 border ${
              discoErrores.artista ? "border-red-600" : "border-gray-300"
            } rounded-md`}
            aria-invalid={!!discoErrores.artista}
            aria-describedby={
              discoErrores.artista ? "error-artista-disco" : undefined
            }
          />
          {discoErrores.artista && (
            <p id="error-artista-disco" className="mt-1 text-sm text-red-600">
              {discoErrores.artista}
            </p>
          )}
        </div>

        {/* Año */}
        <div>
          <label htmlFor="anio" className="block text-sm font-semibold">
            Año de publicación
          </label>
          <input
            id="anio"
            type="text"
            inputMode="numeric"
            value={discoData.anio}
            onChange={handleDiscoChange}
            required
            className={`mt-1 block w-full p-2 border ${
              discoErrores.anio ? "border-red-600" : "border-gray-300"
            } rounded-md`}
            aria-invalid={!!discoErrores.anio}
            aria-describedby={
              discoErrores.anio ? "error-anio-disco" : undefined
            }
          />
          {discoErrores.anio && (
            <p id="error-anio-disco" className="mt-1 text-sm text-red-600">
              {discoErrores.anio}
            </p>
          )}
        </div>

        {/* Tipo música */}
        <div>
          <label htmlFor="genero" className="block text-sm font-semibold">
            Tipo de música
          </label>
          <select
            id="genero"
            value={discoData.genero}
            onChange={handleDiscoChange}
            required
            className={`mt-1 block w-full p-2 border ${
              discoErrores.genero ? "border-red-600" : "border-gray-300"
            } rounded-md`}
            aria-invalid={!!discoErrores.genero}
            aria-describedby={
              discoErrores.genero ? "error-genero-disco" : undefined
            }
          >
            <option value="">Selecciona…</option>
            <option value="rock">rock</option>
            <option value="progressive">progressive</option>
            <option value="punk">punk</option>
            <option value="trash">trash</option>
          </select>

          {discoErrores.genero && (
            <p id="error-genero-disco" className="mt-1 text-sm text-red-600">
              {discoErrores.genero}
            </p>
          )}
        </div>

        {/* Localización */}
        <div>
          <label htmlFor="localizacion" className="block text-sm font-semibold">
            Localización (ES-001AA)
          </label>
          <input
            id="localizacion"
            type="text"
            value={discoData.localizacion}
            onChange={handleDiscoChange}
            required
            className={`mt-1 block w-full p-2 border ${
              discoErrores.localizacion ? "border-red-600" : "border-gray-300"
            } rounded-md`}
            aria-invalid={!!discoErrores.localizacion}
            aria-describedby={
              discoErrores.localizacion ? "error-localizacion-disco" : undefined
            }
          />
          {discoErrores.localizacion && (
            <p
              id="error-localizacion-disco"
              className="mt-1 text-sm text-red-600"
            >
              {discoErrores.localizacion}
            </p>
          )}
        </div>

        {/* Prestado */}
        <div className="flex items-center gap-2">
          <input
            id="prestado"
            type="checkbox"
            checked={discoData.prestado}
            onChange={handleDiscoChange}
          />
          <label htmlFor="prestado" className="text-sm font-semibold">
            Prestado
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-2 px-4 rounded-md font-medium bg-amber-900 text-white hover:bg-amber-950 transition"
          disabled={Object.values(discoErrores).some((e) => e)}
        >
          Guardar
        </button>
      </form>
    </section>
  );
}

export default FormularioDiscos;
