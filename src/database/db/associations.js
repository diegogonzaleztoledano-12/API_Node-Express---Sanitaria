const Usuario = require("../models/Usuario");
const Muestra = require("../models/Muestra");
const Cassete = require("../models/Cassete");

Usuario.hasMany(Cassete, { foreignKey: "usuarioId" });
Cassete.belongsTo(Usuario, { foreignKey: "usuarioId" });

Cassete.hasMany(Muestra, { foreignKey: "casseteId" });
Muestra.belongsTo(Cassete, { foreignKey: "casseteId" });

