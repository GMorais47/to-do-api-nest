import { Module } from '@nestjs/common';
import { UsuarioModule } from './usuarios/usuario.module';
import { AuthModule } from './auth/auth.module';
import { TarefaModule } from './tarefas/tarefas.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "postgres",
      host: "localhost",
      port: 5432,
      username: "postgres",
      password: "postgres",
      database: "todoDB",
      autoLoadEntities: true,
      synchronize: true
    }),
    UsuarioModule,
    AuthModule,
    TarefaModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
