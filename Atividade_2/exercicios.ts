/*
=================================================
EXERCÍCIO 1 - Interfaces e Métodos de Array
=================================================

Conceitos utilizados:
- Interface: define a estrutura obrigatória de um livro.
- filter(): seleciona apenas os livros disponíveis.
- map(): transforma os objetos Livro em uma lista de títulos.
*/

interface Livro {
  titulo: string;
  autor: string;
  ano: number;
  disponivel: boolean;
}

const biblioteca: Livro[] = [
  {
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    ano: 1899,
    disponivel: true,
  },
  {
    titulo: "O Hobbit",
    autor: "J.R.R. Tolkien",
    ano: 1937,
    disponivel: false,
  },
  {
    titulo: "1984",
    autor: "George Orwell",
    ano: 1949,
    disponivel: true,
  },
];

// Filtra os livros disponíveis e retorna apenas seus títulos.
function listarTitulosDisponiveis(livros: Livro[]): string[] {
  return livros
    .filter((livro) => livro.disponivel)
    .map((livro) => livro.titulo);
}

console.log("Exercício 1:");
console.log(listarTitulosDisponiveis(biblioteca));


/*
=================================================
EXERCÍCIO 2 - União de Tipos
=================================================

Conceitos utilizados:
- Union Types: permite que Resultado represente mais de um formato.
- Type Narrowing: ao verificar r.tipo, o TypeScript identifica
  automaticamente qual estrutura está sendo utilizada.
*/

type Sucesso = {
  tipo: "sucesso";
  dados: string[];
};

type Erro = {
  tipo: "erro";
  mensagem: string;
};

type Resultado = Sucesso | Erro;

function exibirResultado(r: Resultado): void {
  if (r.tipo === "sucesso") {
    console.log("Dados encontrados:", r.dados);
  } else {
    console.log("Erro:", r.mensagem);
  }
}

const resultadoSucesso: Resultado = {
  tipo: "sucesso",
  dados: ["Ana", "Pedro", "Lucas"],
};

const resultadoErro: Resultado = {
  tipo: "erro",
  mensagem: "Não foi possível carregar os dados.",
};

console.log("\nExercício 2:");
exibirResultado(resultadoSucesso);
exibirResultado(resultadoErro);


/*
=================================================
EXERCÍCIO 3 - Utility Types
=================================================

Conceitos utilizados:
- Omit: remove propriedades de um tipo existente.
- Partial: torna todas as propriedades opcionais.
- Readonly: impede modificações após a criação do objeto.
*/

interface Usuario {
  id: number;
  nome: string;
  email: string;
  senha: string;
}

type UsuarioSemSenha = Omit<Usuario, "senha">;

type UsuarioAtualizacao = Partial<Usuario>;

type UsuarioSomenteLeitura = Readonly<Usuario>;

function exibirPerfil(u: UsuarioSemSenha): void {
  console.log("Perfil:");
  console.log(`ID: ${u.id}`);
  console.log(`Nome: ${u.nome}`);
  console.log(`Email: ${u.email}`);
}

function atualizarUsuario(
  id: number,
  dados: UsuarioAtualizacao
): void {
  console.log(`Atualizando usuário ${id}`);
  console.log("Dados recebidos:", dados);
}

const usuario: UsuarioSemSenha = {
  id: 1,
  nome: "Carlos",
  email: "carlos@email.com",
};

console.log("\nExercício 3:");
exibirPerfil(usuario);

atualizarUsuario(1, {
  nome: "Carlos Silva",
});

const usuarioReadonly: UsuarioSomenteLeitura = {
  id: 2,
  nome: "Maria",
  email: "maria@email.com",
  senha: "123456",
};

// A alteração abaixo geraria erro de compilação.
// usuarioReadonly.nome = "Novo Nome";


/*
=================================================
EXERCÍCIO 4 - Generics
=================================================

Conceitos utilizados:
- Generics: permitem criar funções reutilizáveis mantendo
  a segurança de tipos.

O tipo T é definido automaticamente pelo TypeScript com base
na lista recebida pela função.
*/

function obterPrimeiro<T>(lista: T[]): T {
  return lista[0];
}

const nomes = ["João", "Maria", "Ana"];
const primeiroNome = obterPrimeiro(nomes);

const numeros = [10, 20, 30];
const primeiroNumero = obterPrimeiro(numeros);

interface Produto {
  nome: string;
  preco: number;
}

const produtos: Produto[] = [
  {
    nome: "Notebook",
    preco: 3500,
  },
  {
    nome: "Mouse",
    preco: 100,
  },
];

const primeiroProduto = obterPrimeiro(produtos);

console.log("\nExercício 4:");
console.log(primeiroNome);
console.log(primeiroNumero);
console.log(primeiroProduto);


/*
=================================================
EXERCÍCIO 5 - Tipagem de Props
=================================================

Conceitos utilizados:
- Interface para definir a estrutura das props.
- Propriedade opcional (?) já apresentada anteriormente.
- Valor padrão através da desestruturação de parâmetros.
*/

interface PropsBotao {
  titulo: string;
  ativo?: boolean;
}

function renderizarBotao({
  titulo,
  ativo = true,
}: PropsBotao): string {
  return ativo ? `[ ${titulo} ]` : `( ${titulo} )`;
}

console.log("\nExercício 5:");
console.log(renderizarBotao({ titulo: "Salvar" }));
console.log(renderizarBotao({ titulo: "Excluir", ativo: false }));
console.log(renderizarBotao({ titulo: "Enviar", ativo: true }));


/*
=================================================
CONCLUSÃO
=================================================

Os exercícios demonstram os principais recursos do TypeScript:

- Interfaces para definir contratos de objetos.
- Tipagem explícita em variáveis, parâmetros e retornos.
- Métodos de array com segurança de tipos.
- Union Types e Type Narrowing para trabalhar com múltiplos formatos.
- Utility Types para reutilizar e adaptar tipos existentes.
- Generics para criar funções reutilizáveis.
- Tipagem de propriedades (props) em funções.

O principal objetivo desses recursos é aumentar a segurança do código,
permitindo que muitos erros sejam identificados durante a compilação,
antes mesmo da execução da aplicação.
*/