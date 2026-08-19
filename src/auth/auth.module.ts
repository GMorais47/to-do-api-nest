import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { UsuarioModule } from "src/usuarios/usuario.module";
import { JwtModule } from "@nestjs/jwt";
import { AuthService } from "./auth.service";
import { AuthGuard } from "./auth.guard";
import { APP_GUARD } from "@nestjs/core";

@Module({
    imports: [
        JwtModule.register({
            global: true,
            secret: "asdadafhalsdjkalsjd",
            signOptions: { expiresIn: "24h" }
        }),
        UsuarioModule
    ],
    controllers: [AuthController],
    providers: [
        AuthService,
        {
            provide: APP_GUARD,
            useClass: AuthGuard
        }
    ]
})
export class AuthModule { }