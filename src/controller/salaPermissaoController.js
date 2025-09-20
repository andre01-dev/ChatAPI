import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';
import * as salaRepo from '../repository/salaRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();



endpoints.post('/sala/:sala/entrar', autenticador, async (req, resp) => {
    let usuarioLogado = req.user.id;
    let SalaId = req.params.sala;
    let aprovado = false;

    let registros = await salaPermissaoRepo.inserirPermissao(SalaId, usuarioLogado, aprovado);
    resp.send({mensagem: `✅ Entrada na sala ${SalaId} realizada com sucesso!`})

});


endpoints.post('/sala/:sala/aprovar/:usuario', autenticador, async (req, resp) => {

    let sala_id = req.params.sala;
    let usuario_id = req.params.usuario;
    let usuarioLogado = req.user.id;

    const sala = await salaRepo.buscarSalaPorId(sala_id);

    if (sala.usuario_id !== usuarioLogado) {
        resp.status(401).send({ erro: "❌ Apenas o criador da sala pode aprovar" });
    }
    else{
        await salaPermissaoRepo.aprovarPermissao(sala.id, usuario_id);
        resp.send({ mensagem: "✅ Usuário aprovado com sucesso" });
    }

});

export default endpoints;