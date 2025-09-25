export interface IGetContratosUseCase {
  get(): string;
}

export const IGetContratosUseCase = Symbol('IGetContratosUseCase');
