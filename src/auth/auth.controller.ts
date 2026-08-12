import { Controller, Post } from "@nestjs/common";

@Controller("/auth")
export class AuthController {

    @Post("/new")
    async criar() { }

    @Post()
    async login() { }
}