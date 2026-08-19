import { IsBoolean, IsOptional, IsString, Length } from "class-validator";
import { CriarTarefaDTO } from "./criar-tarefa.dto";

export class AtualizarTarefaDTO implements Partial<CriarTarefaDTO> {
    @IsString({ message: "O título deve ser um texto" })
    @Length(3, 150, { message: "O título deve ter entre 3 - 150 caracteres" })
    @IsOptional()
    titulo?: string | undefined;

    @IsString({ message: "A descrição deve ser um texto" })
    @IsOptional()
    descricao?: string | undefined;

    @IsBoolean({message: "A finalização deve ser um boolean"})
    @IsOptional()
    finalizada?: boolean | undefined;
}