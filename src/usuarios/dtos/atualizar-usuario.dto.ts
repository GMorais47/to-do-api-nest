import { IsBoolean, IsOptional } from "class-validator";
import { CriarUsuarioDTO } from "./criar-usuario.dto";
import { ApiPropertyOptional, PartialType } from "@nestjs/swagger";

export class AtualizarUsuarioDTO extends PartialType(CriarUsuarioDTO) {
    @ApiPropertyOptional({ description: "Define o status de acesso ao sistema", type: "boolean" })
    @IsBoolean({ message: "O status deve ser um boolean" })
    @IsOptional()
    status?: boolean | undefined;
}   