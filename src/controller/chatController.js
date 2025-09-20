import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';
import * as chatRepo from '../repository/chatRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();


endpoints.post('/chat/:sala', autenticador, async (req, resp) => {
    let salaId = req.params.sala;
    let usuarioId = req.user.id;
    let mensagem = req.body.mensagem;

    let VerifUsuario = await salaPermissaoRepo.verificarPermissaoSala(salaId, usuarioId);

    if(!VerifUsuario || VerifUsuario.length === 0){
        resp.send({erro: "Usuário não tem permissão"})
    }
    else{
        await chatRepo.inserirMensagem(usuarioId, salaId, mensagem);
    
        resp.send({mensagem: "Mensagem enviada com sucesso :)"})
    }

});


endpoints.get('/chat/:sala', autenticador, async (req, resp) => {
    let salaId = req.params.sala;
    let usuarioId = req.user.id;

    let VerifUsuario = await salaPermissaoRepo.verificarPermissaoSala(salaId, usuarioId);

    if(!VerifUsuario || VerifUsuario.length === 0){
        resp.status(401).send({erro: "Usuário não tem permissão"})
    }
    else{
        let mensagens = await chatRepo.listarMensagensPorSala(salaId);
        resp.send(mensagens)
    }


});

export default endpoints;