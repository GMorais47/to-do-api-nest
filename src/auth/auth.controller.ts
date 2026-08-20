import { Body, Controller, Post } from "@nestjs/common";
import { LoginDTO } from "./dtos/login.dto";
import { AuthService } from "./auth.service";
import { Public } from "./auth.guard";
import { ApiOperation } from "@nestjs/swagger";

@Controller("/auth")
export class AuthController {

    constructor(
        private readonly service: AuthService
    ) { }

    @Post()
    @Public()
    @ApiOperation({ summary: "Realiza a autenticação" })
    async login(@Body() dto: LoginDTO) {
        const token = await this.service.login(dto)
        return { token }
    }
}