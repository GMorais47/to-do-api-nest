import { Injectable, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";
import { TarefaEntity } from "./tarefas.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { CriarTarefaDTO } from "./dtos/criar-tarefa.dto";
import { AtualizarTarefaDTO } from "./dtos/atualizar-tarefa.dto";

@Injectable()
export class TarefaService {

    constructor(
        @InjectRepository(TarefaEntity)
        private readonly repository: Repository<TarefaEntity>
    ) { }

    async buscar(usuarioID: number): Promise<Array<Omit<Tarefa, "descricao" | "usuarioID">>> {

        const tarefas = await this.repository.find({
            where: {
                usuarioID
            },
            select: { id: true, titulo: true, finalizada: true }
        })

        return tarefas
    }

    async buscarPeloID(usuarioID: number, id: number): Promise<Omit<Tarefa, "usuarioID">> {
        const tarefa = await this.repository.findOne({
            where: {
                id, usuarioID
            },
            select: { id: true, titulo: true, descricao: true, finalizada: true }
        })

        if (!tarefa) throw new NotFoundException("Tarefa não encontrada")

        return tarefa
    }

    async criar(usuarioID: number, dto: CriarTarefaDTO): Promise<Omit<Tarefa, "usuarioID">> {

        const { usuarioID: _, ...tarefa } = await this.repository.save(
            this.repository.create({
                usuarioID,
                titulo: dto.titulo,
                descricao: dto.descricao
            }))

        return tarefa
    }

    async atualizar(usuarioID: number, id: number, dto: AtualizarTarefaDTO): Promise<Omit<Tarefa, "usuarioID">> {
        let tarefa = await this.buscarPeloID(usuarioID, id)

        tarefa = {
            id: tarefa.id,
            titulo: dto.titulo || tarefa.titulo,
            descricao: dto.descricao || tarefa.descricao,
            finalizada: dto.finalizada !== undefined ? dto.finalizada : tarefa.finalizada
        }

        await this.repository.update({ id: tarefa.id }, tarefa)

        return tarefa
    }

    async deletar(usuarioID: number, id: number): Promise<Omit<Tarefa, "usuarioID">> {
        const tarefa = await this.buscarPeloID(usuarioID, id)

        await this.repository.delete(tarefa)

        return tarefa
    }
}