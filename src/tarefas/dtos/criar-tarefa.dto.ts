import { ApiProperty } from "@nestjs/swagger";
import { IsString, Length } from "class-validator";

export class CriarTarefaDTO {
    @ApiProperty({ description: "Título principal", minLength: 3, maxLength: 150 })
    @IsString({ message: "O título deve ser um texto" })
    @Length(3, 150, { message: "O título deve ter entre 3 - 150 caracteres" })
    titulo: string;

    @ApiProperty({ description: "Descrição detalhada da tarefa" })
    @IsString({ message: "A descrição deve ser um texto" })
    descricao: string;
}