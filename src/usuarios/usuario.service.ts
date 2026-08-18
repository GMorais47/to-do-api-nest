import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { CriarUsuarioDTO } from "./dtos/criar-usuario.dto";
import * as bcrypt from "bcrypt";
import { FindOptionsWhere, Repository } from "typeorm";
import { UsuarioEntity } from "./usuario.entity";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class UsuarioService {

    constructor(
        @InjectRepository(UsuarioEntity)
        private readonly repository: Repository<UsuarioEntity>
    ) { }

    async getUsuario() {
        return this.repository.find({
            where: {
                status: true
            }
        })
    }

    async criar(dto: CriarUsuarioDTO): Promise<Omit<Usuario, "senha">> {

        const existe = await this.repository.exists({
            where: {
                email: dto.email.toLowerCase()
            }
        })

        if (existe) throw new ConflictException("E-mail já cadastrado.")

        const hash = await bcrypt.hash(dto.senha, await bcrypt.genSalt(12))

        const usuario = await this.repository.save(
            this.repository.create({
                nome: dto.nome,
                email: dto.email.toLowerCase(),
                senha: hash
            })
        )

        const { senha: _, ...temp } = usuario;

        return temp
    }

    async buscar(identificador: string): Promise<Usuario> {

        const where: FindOptionsWhere<UsuarioEntity> = isNaN(Number(identificador)) ?
            { email: identificador } : { id: Number(identificador) }

        const usuario = await this.repository.findOne({ where })

        if (!usuario) throw new NotFoundException("Usuário não encontrado")

        return usuario
    }
}