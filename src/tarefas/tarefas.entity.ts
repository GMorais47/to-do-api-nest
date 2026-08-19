import { UsuarioEntity } from "src/usuarios/usuario.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "tb_tarefas" })
export class TarefaEntity implements Tarefa {
    @PrimaryGeneratedColumn("increment")
    id: number;

    @Column({ name: "usuario_id", type: "integer" })
    usuarioID: number;

    @ManyToOne(() => UsuarioEntity, { onDelete: "CASCADE" })
    @JoinColumn({ name: "usuario_id" })
    usuario: UsuarioEntity;

    @Column({ type: "varchar", length: 150 })
    titulo: string;

    @Column({ type: "text" })
    descricao: string;

    @Column({ type: "boolean", default: false })
    finalizada: boolean;
}