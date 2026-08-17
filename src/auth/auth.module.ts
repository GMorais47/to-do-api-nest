import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { UsuarioModule } from "src/usuarios/usuarios.module";
import { JwtModule } from "@nestjs/jwt";
import { AuthService } from "./auth.service";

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
    providers: [AuthService]
})
export class AuthModule { }