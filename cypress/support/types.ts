export interface Usuario {
  nome: string;
  email: string;
  senha: string;
}

export interface UsuarioInvalido {
  email: string;
  senha: string;
}

export interface ContaInexistente {
  numero: string;
  digito: string;
}

export interface MassaUsuarios {
  contaOrigem: Usuario;
  contaDestino: Usuario;
  contaSemSaldo: Usuario;
  usuarioInvalido: UsuarioInvalido;
  contaInexistente: ContaInexistente;
}

export interface DadosContaCriada {
  numero: string;
  digito: string;
  contaCompleta: string;
  mensagem: string;
}

export interface ContaCriada extends Usuario, DadosContaCriada {}

export interface OpcoesCriarConta {
  comSaldo?: boolean;
}

export interface DadosFormularioCadastro {
  email: string;
  nome: string;
  senha: string;
  confirmacaoSenha?: string;
}

export interface DadosCadastro extends DadosFormularioCadastro {
  comSaldo?: boolean;
}

export interface DadosHomeEsperados {
  nome?: string;
  contaCompleta?: string;
  saldo?: string;
}

export interface DadosTransferencia {
  numero?: string | number;
  digito?: string | number;
  valor?: string | number;
  descricao?: string;
}

export type CorTransacao = 'verde' | 'vermelho';

export interface DadosTransacaoExtrato {
  indice: number;
  tipo?: string;
  descricao?: string;
  valor?: string;
  tipoCor?: CorTransacao;
}
