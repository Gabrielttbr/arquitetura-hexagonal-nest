export interface IContratoRepository {
  getAll(): string;
}

export const IContratoRepository = Symbol('IContratoRepository');
