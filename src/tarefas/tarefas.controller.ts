import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";

@Controller("/tarefas")
export class TarefaController {

    @Get()
    async buscar() { }

    @Get('/:id')
    async buscarPeloID(@Param('id') id: string) { }

    @Post()
    async criar(@Body() dto: any) { }

    @Patch("/:id")
    async atualizar(@Param('id') id: string, @Body() dto: any) { }

    @Delete("/:id")
    async deletar(@Param('id') id: string) { }
}