import { IsString, Length } from "class-validator";

export class CriarTarefaDTO {
    @IsString({ message: "O título deve ser um texto" })
    @Length(3, 150, { message: "O título deve ter entre 3 - 150 caracteres" })
    titulo: string;

    @IsString({ message: "A descrição deve ser um texto" })
    descricao: string;
}