import { Body, Controller, Delete, Patch, Post, Res } from "@nestjs/common";
import { CriarUsuarioDTO } from "./dtos/criar-usuario.dto";
import { UsuarioService } from "./usuario.service";
import { Public } from "src/auth/auth.guard";
import { Auth } from "src/auth/auth.decorator";
import { AtualizarUsuarioDTO } from "./dtos/atualizar-usuario.dto";
import type { Response } from "express";
import { ApiBearerAuth, ApiOperation } from "@nestjs/swagger";

@Controller("/usuarios")
export class UsuarioController {

    constructor(
        private readonly service: UsuarioService
    ) { }

    @Post()
    @Public()
    @ApiOperation({ summary: "Criar usuário" })
    async criar(@Body() dto: CriarUsuarioDTO) {
        return await this.service.criar(dto)
    }

    @Patch()
    @ApiBearerAuth()
    @ApiOperation({ summary: "Atualizar usuário" })
    async atualizar(@Auth() auth: PayloadToken, @Body() dto: AtualizarUsuarioDTO) {
        return await this.service.atualizar(auth.id, dto)
    }

    @Delete()
    @ApiBearerAuth()
    @ApiOperation({ summary: "Deletar usuário" })
    async deletar(@Auth() auth: PayloadToken, @Res() res: Response) {
        await this.service.delete(auth.id)
        res.sendStatus(204)
    }
}