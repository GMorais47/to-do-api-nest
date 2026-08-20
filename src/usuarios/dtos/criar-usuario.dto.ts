import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, Length, MaxLength } from "class-validator";

export class CriarUsuarioDTO implements Omit<Usuario, "id" | "status"> {
    @ApiProperty({ description: "Nome do usuário", maxLength: 150, minLength: 3 })
    @IsString({ message: "O nome deve ser um texto" })
    @Length(3, 150, { message: "O nome deve ter entre 3 e 150 caracteres" })
    nome: string;

    @ApiProperty({ description: "E-mail do usuário", maxLength: 255 })
    @IsEmail({}, { message: "O e-mail deve ser um e-mail válido" })
    @MaxLength(255, { message: "O e-mail deve ter no máximo 255 caracteres" })
    email: string;

    @ApiProperty({ description: "Senha de acesso ao sistema" })
    @IsString({ message: "A senha deve um texto" })
    senha: string;
}