interface Tarefa { 
    readonly id: number;
    readonly usuarioID: number;
    titulo: string;
    descricao: string;
    finalizada: boolean;
}