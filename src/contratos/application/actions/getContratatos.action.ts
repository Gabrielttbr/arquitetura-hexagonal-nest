import { Controller, Get, Inject } from '@nestjs/common';
import type { IGetContratosUseCase } from 'src/contratos/domain/ports/inbound/iget-contratos.usecase';
import { IGetContratosUseCase as symbol } from 'src/contratos/domain/ports/inbound/iget-contratos.usecase';

@Controller('get-contratos')
export class GetContratosAction {
  constructor(
    @Inject(symbol)
    private readonly getContratosUseCase: IGetContratosUseCase,
  ) {}
  @Get()
  getContratos() {
    return this.getContratosUseCase.get();
  }
}
