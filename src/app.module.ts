import { Module } from '@nestjs/common';
import { UsuarioModule } from './usuarios/usuarios.module';
import { AuthModule } from './auth/auth.module';
import { TarefaModule } from './tarefas/tarefas.module';

@Module({
  imports: [
    UsuarioModule,
    AuthModule,
    TarefaModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
