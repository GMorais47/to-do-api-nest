import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "tb_usuario" })
export class UsuarioEntity implements Usuario {
    
    @PrimaryGeneratedColumn("increment")
    id: number;

    @Column({ length: 150, type: "varchar", nullable: false })
    nome: string;

    @Column({ length: 255, type: "varchar", nullable: false, unique: true })
    email: string;

    @Column({ type: "text", nullable: false })
    senha: string;

    @Column({ type: "boolean", default: true })
    status: boolean;
}