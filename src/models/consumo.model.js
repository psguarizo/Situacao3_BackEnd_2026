const con = require("../config/db");

const cadastrar = async (dados) => {
    const campos = ["usuarioId","local","equipamento","consumoKwh","mesReferencia","status"];
    const valores = campos.map(campo => dados[campo]);

    const [resultado] = await con.query(
        "INSERT INTO `consumo` (`usuarioId`, `local`, `equipamento`, `consumoKwh`, `mesReferencia`, `status`) VALUES (?, ?, ?, ?, ?, ?)",
        valores
    );

    return { id: resultado.insertId };
};

const listar = async () => {
    const [resultado] = await con.query(
        "SELECT `id`, `usuarioId`, `local`, `equipamento`, `consumoKwh`, `mesReferencia`, `status` FROM `consumo`"
    );
    return resultado;
};

const alterar = async (dados, id) => {
    const campos = ["usuarioId","local","equipamento","consumoKwh","mesReferencia","status"];
    const valores = campos.filter(campo => dados[campo] !== undefined);

    if (!valores.length) return { affectedRows: 0 };

    const set = valores.map(campo => "`" + campo + "` = ?").join(", ");
    const parametros = valores.map(campo => dados[campo]);
    parametros.push(id);

    const [resultado] = await con.query(
        "UPDATE `consumo` SET " + set + " WHERE `id` = ?",
        parametros
    );

    return resultado;
};

const excluir = async (id) => {
    const [resultado] = await con.query(
        "DELETE FROM `consumo` WHERE `id` = ?",
        [id]
    );

    return resultado;
};

module.exports = { cadastrar, listar, alterar, excluir };
