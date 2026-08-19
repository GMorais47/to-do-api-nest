import { CanActivate, ExecutionContext, Injectable, SetMetadata, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { Request } from "express";
import { UsuarioService } from "src/usuarios/usuario.service";

export const IS_PUBLIC_KEY = "isPublic";
export const Public = () => SetMetadata(IS_PUBLIC_KEY,  true)

@Injectable()
export class AuthGuard implements CanActivate {

    constructor(
        private readonly jwtService: JwtService,
        private readonly usuarioService: UsuarioService,
        private reflector: Reflector
    ) { }

    async canActivate(context: ExecutionContext) {
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass()
        ])

        if(isPublic) return true

        const request: Request = context.switchToHttp().getRequest()
        const [type, token] = request.headers.authorization?.split(' ') || [];

        try {

            if (type !== "Bearer" || !token) throw new UnauthorizedException()

            const payload: PayloadToken = await this.jwtService.verify(token)

            const usuario = await this.usuarioService.buscar(String(payload.id))

            if (!usuario.status) throw new UnauthorizedException()

            request['user'] = payload
            return true
        } catch (error) {
            throw new UnauthorizedException("Acesso negado!")
        }
    }
}