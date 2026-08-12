import { Controller, Delete, Get, Patch } from "@nestjs/common";

@Controller("/usuarios")
export class UsuarioController {
    @Patch("/me")
    async atualizar() { }

    @Delete("/me")
    async deletar() { }
}