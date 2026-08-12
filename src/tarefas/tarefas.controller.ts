import { Controller, Delete, Get, Patch, Post } from "@nestjs/common";

@Controller("/tarefas")
export class TarefaController {

    @Get()
    async buscar() { }

    @Get('/:id')
    async buscarPeloID() { }

    @Post()
    async criar() { }

    @Patch("/:id")
    async atualizar() { }

    @Delete("/:id")
    async deletar() { }
}