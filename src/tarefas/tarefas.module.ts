import { Module } from "@nestjs/common";
import { TarefaController } from "./tarefas.controller";
import { TarefaService } from "./tarefas.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TarefaEntity } from "./tarefas.entity";

@Module({
    imports: [TypeOrmModule.forFeature([TarefaEntity])],
    controllers: [TarefaController],
    providers: [TarefaService]
})
export class TarefaModule { }