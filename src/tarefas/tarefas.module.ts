import { Module } from "@nestjs/common";
import { TarefaController } from "./tarefas.controller";

@Module({
    controllers: [TarefaController]
})
export class TarefaModule { }