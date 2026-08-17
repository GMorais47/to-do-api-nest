import { BadRequestException, HttpException, Injectable } from "@nestjs/common";
import { UsuarioService } from "src/usuarios/usuario.service";
import { LoginDTO } from "./dtos/login.dto";
import * as bcrypt from "bcrypt";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {

    constructor(
        private readonly usuarioService: UsuarioService,
        private readonly jwtService: JwtService
    ) { }

    async login(dto: LoginDTO) {

        try {
            const usuario = await this.usuarioService.buscar(dto.email);

            if (!usuario.status) throw new BadRequestException()

            const match = await bcrypt.compare(dto.senha, usuario.senha)

            if (!match) throw new BadRequestException()

            const payload: PayloadToken = {
                id: usuario.id
            }

            const token: string = this.jwtService.sign(payload)

            return token
        } catch (error) {
            if (error instanceof HttpException) throw new BadRequestException("Usuário/Senha inválidos")

            throw error
        }

    }
}