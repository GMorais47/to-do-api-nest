import { Body, Controller, Post } from "@nestjs/common";
import { LoginDTO } from "./dtos/login.dto";
import { AuthService } from "./auth.service";

@Controller("/auth")
export class AuthController {

    constructor(
        private readonly service: AuthService
    ) { }

    @Post()
    async login(@Body() dto: LoginDTO) {
        const token = await this.service.login(dto)
        return { token }
    }
}