import { Body, Controller, Delete, Patch, Post } from "@nestjs/common";
import { CriarUsuarioDTO } from "./dtos/criar-usuario.dto";
import { UsuarioService } from "./usuario.service";
import { Public } from "src/auth/auth.guard";

@Controller("/usuarios")
export class UsuarioController {

    constructor(
        private readonly service: UsuarioService
    ) { }

    @Post()
    @Public()
    async criar(@Body() dto: CriarUsuarioDTO) {
        return await this.service.criar(dto)
    }

    @Patch()
    async atualizar(@Body() dto: any) { }

    @Delete()
    async deletar() { }
}