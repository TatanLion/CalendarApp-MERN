const Evento = require("../models/Evento");

//@ Obtener eventos
const obtenerEventos = async (req, res) => {

  try {
    //* Populate: me permite traer información de una colección relacionada
    const eventos = await Evento.find().populate("user", "name");
    res.status(200).json({
      ok: true,
      eventos,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      ok: false,
      msg: "Error al obtener eventos, comuníquese con el administrador",
    });
  }

  res.json({
    ok: true,
    eventos,
  });
};

//@ Crear evento
const crearEvento = async (req, res) => {

  const evento = new Evento(req.body);

  try {
    //* Obtenemos el uid del usuario que hizo la petición a través del middleware validarJWT
    evento.user = req.uid;
    
    const eventoGuardado = await evento.save();

    res.status(201).json({
      ok: true,
      evento: eventoGuardado,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      ok: false,
      msg: "Error al guardar evento, comuníquese con el administrador",
    });
  }

};

//@ Actualizar evento
const actualizarEvento = async (req, res) => {

  const eventoId = req.params.id;
  const uid = req.uid;
  
  try {

    const evento = await Evento.findById(eventoId);

    if (!evento) {
      return res.status(404).json({
        ok: false,
        msg: "Evento no existe por ese id",
      });
    }
    // *Verificar si el usuario que edita el evento es el mismo que lo creó
    if (evento.user.toString() !== uid) {
      return res.status(401).json({
        ok: false,
        msg: "No tiene privilegio de editar este evento",
      });
    }
    // *Agregamos el uid del usuario ya que este no viene en el body de la petición y lo necesitamos para actualizar el evento
    const nuevoEvento = {
      ...req.body,
      user: uid,
    };

    //* { new: true } es para que me retorne el evento actualizado y no el evento anterior a la actualización
    const eventoActualizado = await Evento.findByIdAndUpdate(eventoId, nuevoEvento, { new: true });

    res.status(200).json({
      ok: true,
      evento: eventoActualizado,
    });

  }catch (error) {
    console.log(error);
    res.status(500).json({
      ok: false,
      msg: "Error al actualizar evento, comuníquese con el administrador",
    });
  }
};

//@ Eliminar evento
const eliminarEvento = async (req, res) => {

  const eventoId = req.params.id;
  const uid = req.uid;

  try {
    const evento = await Evento.findById(eventoId);
    if (!evento) {
      return res.status(404).json({
        ok: false,
        msg: "Evento no existe por ese id",
      });
    }
    // *Verificar si el usuario que elimina el evento es el mismo que lo creó
    if (evento.user.toString() !== uid) {
      return res.status(401).json({
        ok: false,
        msg: "No tiene privilegio de eliminar este evento",
      });
    }

    await Evento.findByIdAndDelete(eventoId);

    res.json({
      ok: true,
      msg: "Evento eliminado correctamente",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      ok: false,
      msg: "Error al eliminar evento, comuníquese con el administrador",
    });
  }
};


module.exports = {
  obtenerEventos,
  crearEvento,
  actualizarEvento,
  eliminarEvento,
};
