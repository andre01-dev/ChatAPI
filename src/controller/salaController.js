import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaRepo from '../repository/salaRepository.js';
import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();


endpoints.post('/sala', autenticador, async (req, resp) => {
    let nome = req.body.nome;
    let criador_id = req.user.id;
    let aprovado = true

    let id = await salaRepo.inserirSala(nome, criador_id)

    await salaPermissaoRepo.inserirPermissao(id, criador_id, aprovado)

    resp.send({mensagem: `Sala criada com sucesso! ID: ${id}`});
    
});


export default endpoints;