import { Module } from '@nestjs/common';
import { ContratosModule } from './contratos/contratos.module';
import { GetContratosAction } from './contratos/application/actions/getContratatos.action';
import { IGetContratosUseCase } from './contratos/domain/ports/inbound/iget-contratos.usecase';
import { getContratosUseCase } from './contratos/domain/usecases/get-contratos.usecase';
import { ContratoRepository } from './contratos/infrastructure/adapters/databases/contrato.repository';
import { IContratoRepository } from './contratos/domain/ports/outbound/icontrato.repository';

@Module({
  imports: [ContratosModule],
  controllers: [GetContratosAction],
  providers: [
    {
      provide: IGetContratosUseCase,
      useClass: getContratosUseCase,
    },
    {
      provide: IContratoRepository,
      useClass: ContratoRepository,
    },
  ],
})
export class AppModule {}
