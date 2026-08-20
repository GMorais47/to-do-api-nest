import { IsBoolean, IsOptional } from "class-validator";
import { CriarTarefaDTO } from "./criar-tarefa.dto";
import { ApiPropertyOptional, PartialType } from "@nestjs/swagger";

export class AtualizarTarefaDTO extends PartialType(CriarTarefaDTO) {

    @ApiPropertyOptional({ description: "Status da finalização da tarefa", type: "boolean" })
    @IsBoolean({ message: "A finalização deve ser um boolean" })
    @IsOptional()
    finalizada?: boolean | undefined;
}