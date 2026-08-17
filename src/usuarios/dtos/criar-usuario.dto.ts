import { IsEmail, IsString, Length, MaxLength } from "class-validator";

export class CriarUsuarioDTO implements Omit<Usuario, "id" | "status"> {
    @IsString({ message: "O nome deve ser um texto" })
    @Length(3, 150, { message: "O nome deve ter entre 3 e 150 caracteres" })
    nome: string;

    @IsEmail({}, { message: "O e-mail deve ser um e-mail válido" })
    @MaxLength(255, { message: "O e-mail deve ter no máximo 255 caracteres" })
    email: string;

    @IsString({ message: "A senha deve um texto" })
    senha: string;
}