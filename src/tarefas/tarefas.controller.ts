import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { TarefaService } from "./tarefas.service";
import { Auth } from "src/auth/auth.decorator";
import { CriarTarefaDTO } from "./dtos/criar-tarefa.dto";
import { AtualizarTarefaDTO } from "./dtos/atualizar-tarefa.dto";

@Controller("/tarefas")
export class TarefaController {

    constructor(
        private readonly service: TarefaService
    ) { }

    @Get()
    async buscar(@Auth() auth: PayloadToken) {
        return await this.service.buscar(auth.id)
    }

    @Get('/:id')
    async buscarPeloID(@Auth() auth: PayloadToken, @Param('id') id: string) {
        return await this.service.buscarPeloID(auth.id, Number(id))
    }

    @Post()
    async criar(@Auth() auth: PayloadToken, @Body() dto: CriarTarefaDTO) {
        return await this.service.criar(auth.id, dto)
    }

    @Patch("/:id")
    async atualizar(@Auth() auth: PayloadToken, @Param('id') id: string, @Body() dto: AtualizarTarefaDTO) {
        return await this.service.atualizar(auth.id, Number(id), dto)
    }

    @Delete("/:id")
    async deletar(@Auth() auth: PayloadToken, @Param('id') id: string) {
        return await this.service.deletar(auth.id, Number(id))
    }
}