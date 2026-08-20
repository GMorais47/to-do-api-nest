import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { TarefaService } from "./tarefas.service";
import { Auth } from "src/auth/auth.decorator";
import { CriarTarefaDTO } from "./dtos/criar-tarefa.dto";
import { AtualizarTarefaDTO } from "./dtos/atualizar-tarefa.dto";
import { ApiBearerAuth, ApiOperation, ApiParam } from "@nestjs/swagger";

@Controller("/tarefas")
@ApiBearerAuth()
export class TarefaController {

    constructor(
        private readonly service: TarefaService
    ) { }

    @Get()
    @ApiOperation({ summary: "Busca todas as tarefas" })
    async buscar(@Auth() auth: PayloadToken) {
        return await this.service.buscar(auth.id)
    }

    @Get('/:id')
    @ApiParam({ name: "id", description: "ID da tarefa" })
    @ApiOperation({ summary: "Busca uma tarefa pelo ID" })
    async buscarPeloID(@Auth() auth: PayloadToken, @Param('id', ParseIntPipe) id: number) {
        return await this.service.buscarPeloID(auth.id, id)
    }

    @Post()
    @ApiOperation({ summary: "Cria uma nova tarefa", description: "Realiza a criação de uma nova tarefa com o status 'finalizada' como 'false' e atribui ao usuário autenticado" })
    async criar(@Auth() auth: PayloadToken, @Body() dto: CriarTarefaDTO) {
        return await this.service.criar(auth.id, dto)
    }

    @Patch("/:id")
    @ApiParam({ name: "id", description: "ID da tarefa" })
    @ApiOperation({ summary: "Atualiza a tarefa pelo ID" })
    async atualizar(@Auth() auth: PayloadToken, @Param('id', ParseIntPipe) id: number, @Body() dto: AtualizarTarefaDTO) {
        return await this.service.atualizar(auth.id, id, dto)
    }

    @Delete("/:id")
    @ApiParam({ name: "id", description: "ID da tarefa" })
    @ApiOperation({ summary: "Deleta a tarefa pelo ID" })
    async deletar(@Auth() auth: PayloadToken, @Param('id', ParseIntPipe) id: number) {
        return await this.service.deletar(auth.id, id)
    }
}