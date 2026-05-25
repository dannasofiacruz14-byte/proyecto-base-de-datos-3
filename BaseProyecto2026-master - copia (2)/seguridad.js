
const crypto = require('crypto');


function generarSalt() {
    return crypto.randomBytes(32).toString('hex');
}


function generarHash(password, salt) {
    const combinacion = password + salt;
    return crypto.createHash('sha256').update(combinacion).digest('hex');
}



function verificarContrasena(passwordIngresada, saltGuardado, hashGuardado) {
    const nuevoHash = generarHash(passwordIngresada, saltGuardado);
    return nuevoHash === hashGuardado;
}

module.exports = {
    generarSalt,
    generarHash,
    verificarContrasena
};