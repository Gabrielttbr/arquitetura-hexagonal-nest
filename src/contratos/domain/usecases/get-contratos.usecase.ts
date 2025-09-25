import { Inject, Injectable } from '@nestjs/common';
import { IGetContratosUseCase } from '../ports/inbound/iget-contratos.usecase';
import type { IContratoRepository } from '../ports/outbound/icontrato.repository';
import { IContratoRepository as symbol } from '../ports/outbound/icontrato.repository';

@Injectable()
export class getContratosUseCase implements IGetContratosUseCase {
  constructor(
    @Inject(symbol)
    private readonly contratoRepository: IContratoRepository,
  ) {}

  get(): string {
    return this.contratoRepository.getAll();
  }
}
