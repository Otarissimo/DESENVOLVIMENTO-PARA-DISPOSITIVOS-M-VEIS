// ──────────────────────────────────────────────────────────────
// index.ts – Demonstração das funções tipadas de arrayUtils.ts
// ──────────────────────────────────────────────────────────────
import { unique, groupBy, sumBy } from './arrayUtils';

// ── Interfaces ────────────────────────────────────────────────
// Define a estrutura esperada de cada objeto usado nos exemplos

interface Produto {
  nome: string;
  categoria: string;
  valor: number;
}

interface Usuario {
  nome: string;
  status: 'ativo' | 'inativo'; // union type: só aceita esses dois valores
}

interface EstoqueItem {
  item: string;
  quantidade: number;
}

// ── unique ────────────────────────────────────────────────────
// O TypeScript infere que unique<number> é usado automaticamente
const numeros: number[] = [1, 2, 2, 3, 4, 4, 5];
console.log('unique (números):', unique(numeros));
// Saída esperada: [1, 2, 3, 4, 5]

const frutas: string[] = ['maçã', 'banana', 'maçã', 'laranja', 'banana'];
console.log('unique (frutas):', unique(frutas));
// Saída esperada: ['maçã', 'banana', 'laranja']

// ── groupBy ───────────────────────────────────────────────────
// TypeScript garante que 'categoria' é uma chave válida de Produto
const produtos: Produto[] = [
  { nome: 'Camiseta', categoria: 'Roupa', valor: 59.9 },
  { nome: 'Calça', categoria: 'Roupa', valor: 119.9 },
  { nome: 'Notebook', categoria: 'Eletrônico', valor: 3499.0 },
  { nome: 'Tênis', categoria: 'Calçado', valor: 249.9 },
  { nome: 'Celular', categoria: 'Eletrônico', valor: 1899.0 },
];
console.log('groupBy (categoria):', groupBy(produtos, 'categoria'));

// TypeScript garante que 'status' é uma chave válida de Usuario
const usuarios: Usuario[] = [
  { nome: 'Ana', status: 'ativo' },
  { nome: 'Bruno', status: 'inativo' },
  { nome: 'Carla', status: 'ativo' },
];
console.log('groupBy (status):', groupBy(usuarios, 'status'));

// ── sumBy ─────────────────────────────────────────────────────
// TypeScript garante que 'valor' e 'quantidade' são chaves válidas
console.log('sumBy (valor dos produtos):', sumBy(produtos, 'valor'));
// Saída esperada: 5827.7

const estoque: EstoqueItem[] = [
  { item: 'Arroz', quantidade: 200 },
  { item: 'Feijão', quantidade: 150 },
  { item: 'Macarrão', quantidade: 80 },
];
console.log('sumBy (quantidade em estoque):', sumBy(estoque, 'quantidade'));
// Saída esperada: 430