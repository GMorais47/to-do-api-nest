import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { CriarUsuarioDTO } from "./dtos/criar-usuario.dto";
import * as bcrypt from "bcrypt";

@Injectable()
export class UsuarioService {
    private usuarios: Array<Usuario> = []

    getUsuario() {
        return this.usuarios.filter(({ status, id }) => status && id > 10)
    }

    async criar(dto: CriarUsuarioDTO): Promise<Omit<Usuario, "senha">> {

        const existe = this.usuarios
            .find(({ email }) => email === dto.email)

        if (existe) throw new ConflictException("E-mail já cadastrado.")

        const hash = await bcrypt.hash(dto.senha, await bcrypt.genSalt(12))

        let usuario: Usuario = {
            id: this.usuarios.length + 1,
            nome: dto.nome,
            email: dto.email,
            senha: hash,
            status: true
        }

        this.usuarios.push(usuario)

        const { senha: _, ...temp } = usuario;

        return temp
    }

    async buscar(identificador: string): Promise<Usuario> {
        const usuario = this.usuarios.find(({ id, email }) => {
            if (isNaN(Number(identificador))) return email === identificador
            return id === Number(identificador)
        })

        if (!usuario) throw new NotFoundException("Usuário não encontrado")

        return usuario
    }
}