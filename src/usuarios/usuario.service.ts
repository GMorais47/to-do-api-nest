import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { CriarUsuarioDTO } from "./dtos/criar-usuario.dto";
import * as bcrypt from "bcrypt";
import { FindOptionsWhere, Not, Repository } from "typeorm";
import { UsuarioEntity } from "./usuario.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { AtualizarUsuarioDTO } from "./dtos/atualizar-usuario.dto";

@Injectable()
export class UsuarioService {

    constructor(
        @InjectRepository(UsuarioEntity)
        private readonly repository: Repository<UsuarioEntity>
    ) { }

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

    async atualizar(id: number, dto: AtualizarUsuarioDTO): Promise<Omit<Usuario, "senha">> {
        let usuario = await this.buscar(String(id))

        if (dto.email) {
            const existe = await this.repository.exists({
                where: {
                    id: Not(usuario.id),
                    email: dto.email
                }
            })

            if (existe) throw new ConflictException("E-mail já cadastrado.")
        }

        usuario = {
            id: usuario.id,
            nome: dto.nome || usuario.nome,
            email: dto.email || usuario.email,
            senha: dto.senha ?
                await bcrypt.hash(dto.senha, await bcrypt.genSalt(12))
                : usuario.senha,
            status: dto.status !== undefined ? dto.status : usuario.status
        }

        await this.repository.save(usuario)

        const { senha: _, ...temp } = usuario
        return temp
    }

    async delete(id: number): Promise<void> {
        const usuario = await this.buscar(String(id))

        await this.repository.delete(usuario)
    }
}