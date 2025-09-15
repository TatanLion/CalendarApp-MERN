/*
  * Rutas de mi aplicación
  host + /api/events
*/

const { Router } = require("express");
const { check } = require("express-validator");
const { validarJWT } = require("../middlewares/validar-jwt");
const { validarCampos } = require("../middlewares/validar-campos");
const {
  obtenerEventos,
  crearEvento,
  actualizarEvento,
  eliminarEvento,
} = require("../controllers/events");
const { isDate } = require("../helpers/isDate");

const router = Router();

// Podemos usar el middleware para todas las rutas de este archivo de esta manera
router.use(validarJWT);

//@ Obtener eventos
router.get("/", obtenerEventos);

//@ Crear evento
router.post(
  "/",
  [
    check("title", "El título es obligatorio").not().isEmpty(),
    check("start", "La fecha de inicio es obligatoria").custom(isDate),
    check("end", "La fecha de fin es obligatoria").custom(isDate),
    validarCampos,
  ],
  crearEvento
);

//@ Actualizar evento
router.put(
  "/:id", 
  [
    check("title", "El título es obligatorio").not().isEmpty(),
    check("start", "La fecha de inicio es obligatoria").custom(isDate),
    check("end", "La fecha de fin es obligatoria").custom(isDate),
    validarCampos,
  ],
  actualizarEvento
);

//@ Borrar evento
router.delete("/:id", eliminarEvento);

module.exports = router;
