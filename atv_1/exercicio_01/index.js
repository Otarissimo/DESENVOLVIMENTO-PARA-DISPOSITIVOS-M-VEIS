// ─────────────────────────────────────────────────────────────
// index.js – Demonstração das funções de arrayUtils.js
// ─────────────────────────────────────────────────────────────
import { unique, groupBy, sumBy } from './arrayUtils.js';

// ── unique ────────────────────────────────────────────────────
// Remove duplicatas de um array de números
const numeros = [1, 2, 2, 3, 4, 4, 5];
console.log('unique (números):', unique(numeros));
// Saída esperada: [1, 2, 3, 4, 5]

// Remove duplicatas de um array de strings
const frutas = ['maçã', 'banana', 'maçã', 'laranja', 'banana'];
console.log('unique (frutas):', unique(frutas));
// Saída esperada: ['maçã', 'banana', 'laranja']

// ── groupBy ───────────────────────────────────────────────────
// Agrupa produtos pela categoria
const produtos = [
  { nome: 'Camiseta', categoria: 'Roupa' },
  { nome: 'Calça', categoria: 'Roupa' },
  { nome: 'Notebook', categoria: 'Eletrônico' },
  { nome: 'Tênis', categoria: 'Calçado' },
  { nome: 'Celular', categoria: 'Eletrônico' },
];
console.log('groupBy (categoria):', groupBy(produtos, 'categoria'));
// Saída esperada: { Roupa: [...], Eletrônico: [...], Calçado: [...] }

// Agrupa pessoas pelo status ativo/inativo
const usuarios = [
  { nome: 'Ana', status: 'ativo' },
  { nome: 'Bruno', status: 'inativo' },
  { nome: 'Carla', status: 'ativo' },
];
console.log('groupBy (status):', groupBy(usuarios, 'status'));
// Saída esperada: { ativo: [...], inativo: [...] }

// ── sumBy ─────────────────────────────────────────────────────
// Soma o valor total de pedidos
const pedidos = [
  { produto: 'Livro', valor: 45.9 },
  { produto: 'Caderno', valor: 18.5 },
  { produto: 'Caneta', valor: 3.75 },
];
console.log('sumBy (valor dos pedidos):', sumBy(pedidos, 'valor'));
// Saída esperada: 68.15

// Soma as quantidades em estoque
const estoque = [
  { item: 'Arroz', quantidade: 200 },
  { item: 'Feijão', quantidade: 150 },
  { item: 'Macarrão', quantidade: 80 },
];
console.log('sumBy (quantidade em estoque):', sumBy(estoque, 'quantidade'));
// Saída esperada: 430