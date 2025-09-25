import { IContratoRepository } from 'src/contratos/domain/ports/outbound/icontrato.repository';

export class ContratoRepository implements IContratoRepository {
  getAll(): string {
    return 'Dados dos contratos do banco de dados';
  }
}
