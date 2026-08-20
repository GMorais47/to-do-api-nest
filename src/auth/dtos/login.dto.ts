import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString } from "class-validator";

export class LoginDTO {
    @ApiProperty({ description: "E-mail do usuário" })
    @IsEmail({}, { message: "Informe um e-mail válido" })
    email: string;

    @ApiProperty({ description: "Senha do usuário" })
    @IsString({ message: "A senha deve ser um texto." })
    senha: string;
}