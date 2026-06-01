"use strict";
/*
=================================================
EXERCÍCIO 1 - Interfaces e Métodos de Array
=================================================
*/
// Lista de livros da biblioteca
const biblioteca = [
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
// Filtra apenas livros disponíveis e retorna seus títulos
function listarTitulosDisponiveis(livros) {
    return livros
        .filter((livro) => livro.disponivel)
        .map((livro) => livro.titulo);
}
console.log("Exercício 1:");
console.log(listarTitulosDisponiveis(biblioteca));
// Verifica o tipo retornado e exibe a informação correta
function exibirResultado(r) {
    if (r.tipo === "sucesso") {
        console.log("Dados encontrados:", r.dados);
    }
    else {
        console.log("Erro:", r.mensagem);
    }
}
const resultadoSucesso = {
    tipo: "sucesso",
    dados: ["Ana", "Pedro", "Lucas"],
};
const resultadoErro = {
    tipo: "erro",
    mensagem: "Não foi possível carregar os dados.",
};
console.log("\nExercício 2:");
exibirResultado(resultadoSucesso);
exibirResultado(resultadoErro);
// Exibe informações públicas do usuário
function exibirPerfil(u) {
    console.log("Perfil:");
    console.log(`ID: ${u.id}`);
    console.log(`Nome: ${u.nome}`);
    console.log(`Email: ${u.email}`);
}
// Simula atualização de usuário
function atualizarUsuario(id, dados) {
    console.log(`Atualizando usuário ${id}`);
    console.log("Dados recebidos:", dados);
}
const usuario = {
    id: 1,
    nome: "Carlos",
    email: "carlos@email.com",
};
console.log("\nExercício 3:");
exibirPerfil(usuario);
atualizarUsuario(1, {
    nome: "Carlos Silva",
});
const usuarioReadonly = {
    id: 2,
    nome: "Maria",
    email: "maria@email.com",
    senha: "123456",
};
// A linha abaixo geraria erro de compilação
// usuarioReadonly.nome = "Novo Nome";
/*
=================================================
EXERCÍCIO 4 - Generics
=================================================
*/
// Função genérica que retorna o primeiro elemento da lista
function obterPrimeiro(lista) {
    return lista[0];
}
const nomes = ["João", "Maria", "Ana"];
const primeiroNome = obterPrimeiro(nomes);
const numeros = [10, 20, 30];
const primeiroNumero = obterPrimeiro(numeros);
const produtos = [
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
// Simula a renderização de um botão
function renderizarBotao({ titulo, ativo = true, }) {
    return ativo ? `[ ${titulo} ]` : `( ${titulo} )`;
}
console.log("\nExercício 5:");
console.log(renderizarBotao({ titulo: "Salvar" }));
console.log(renderizarBotao({ titulo: "Excluir", ativo: false }));
console.log(renderizarBotao({ titulo: "Enviar", ativo: true }));
/*
=================================================
EXPLICAÇÃO GERAL DOS CONCEITOS
=================================================

1. INTERFACES
As interfaces definem a estrutura que um objeto deve possuir.
Elas ajudam o TypeScript a verificar se todos os atributos
necessários foram informados corretamente.

Exemplo:
interface Livro {
  titulo: string;
  autor: string;
}

-------------------------------------------------

2. MÉTODOS DE ARRAY

filter()
Percorre uma lista e retorna apenas os elementos que
atendem a uma condição.

map()
Transforma cada elemento da lista em outro valor.

Exemplo:
livros
  .filter(l => l.disponivel)
  .map(l => l.titulo)

-------------------------------------------------

3. UNION TYPES

Permitem que uma variável possua mais de um tipo.

Exemplo:
type Resultado = Sucesso | Erro;

Nesse caso um resultado pode ser um objeto de sucesso
ou um objeto de erro.

-------------------------------------------------

4. TYPE NARROWING

É o refinamento de tipos.

Quando verificamos:

if (r.tipo === "sucesso")

o TypeScript entende automaticamente que naquele bloco
r é do tipo Sucesso.

-------------------------------------------------

5. UTILITY TYPES

Omit<T, K>
Remove propriedades de um tipo.

Partial<T>
Transforma todas as propriedades em opcionais.

Readonly<T>
Impede alterações após a criação do objeto.

-------------------------------------------------

6. GENERICS

Permitem criar funções reutilizáveis sem perder
a segurança de tipos.

Exemplo:

function obterPrimeiro<T>(lista: T[]): T

A função funciona com strings, números, objetos
ou qualquer outro tipo.

-------------------------------------------------

7. PROPS

São dados passados para funções ou componentes.

A interface PropsBotao garante que a função receba
um título e opcionalmente um estado ativo.

=================================================
FIM DO ARQUIVO
=================================================
*/ 
