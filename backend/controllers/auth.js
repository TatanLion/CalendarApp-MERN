// !Importaciones
const bcrypt = require("bcryptjs");
// ?Modelos
const Usuario = require("../models/Usuario");
const { generarJWT } = require("../helpers/jwt");

// !Controladores
const crearUsuario = async (req, res) => {
  const { email, password } = req.body;

  try {
    let usuario = await Usuario.findOne({ email });
    // console.log(usuario);

    if (usuario) {
      return res.status(400).json({
        ok: false,
        msg: "Un usuario ya existe con ese correo",
      });
    }

    usuario = new Usuario(req.body);

    // Encriptar contraseña
    const salt = bcrypt.genSaltSync();
    usuario.password = bcrypt.hashSync(password, salt);

    // Generar JWT
    const token = await generarJWT(usuario.id, usuario.name);

    await usuario.save();

    res.status(201).json({
      ok: true,
      msg: "Usuario creado",
      uid: usuario.id,
      name: usuario.name,
      token,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      ok: false,
      msg: "Error al crear usuario, hable con el administrador",
    });
  }
};

const loginUsuario = async (req, res) => {
  const { email, password } = req.body;

  try {
    let usuario = await Usuario.findOne({ email });

    if (!usuario) {
      return res.status(400).json({
        ok: false,
        msg: "Usuario o contraseña incorrectos",
      });
    }

    // Verificar contraseña
    const validPassword = bcrypt.compareSync(password, usuario.password);
    if (!validPassword) {
      return res.status(400).json({
        ok: false,
        msg: "Usuario o contraseña incorrectos",
      });
    }

    // Generar JWT
    const token = await generarJWT(usuario.id, usuario.name);

    // Logear al usuario
    res.status(201).json({
      ok: true,
      msg: "Login exitoso",
      uid: usuario.id,
      name: usuario.name,
      token,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      ok: false,
      msg: "Error al loguear usuario, hable con el administrador",
    });
  }
};

const revalidarToken = async (req, res) => {

  const { uid, name } = req;

  // Generar un nuevo JWT y retornarlo en esta petición
  const token = await generarJWT(uid, name);

  res.json({
    ok: true,
    msg: "Token revalidado",
    token,
    uid,
    name
  });
};

module.exports = {
  crearUsuario,
  loginUsuario,
  revalidarToken,
};
