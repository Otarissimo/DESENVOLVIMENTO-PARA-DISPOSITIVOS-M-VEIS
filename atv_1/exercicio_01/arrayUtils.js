// ─────────────────────────────────────────────
// arrayUtils.js – Funções utilitárias de array
// ─────────────────────────────────────────────

// unique: remove valores duplicados de um array
// Utiliza o objeto Set, que só armazena valores únicos,
// e o spread operator (...) para converter de volta para array.
// Exemplo: unique([1, 2, 2]) → [1, 2]
export const unique = arr => [...new Set(arr)];

// groupBy: agrupa os objetos de um array pela chave informada
// Usa reduce para construir um objeto onde cada chave é um valor
// encontrado na propriedade indicada, e o valor é um array com
// todos os objetos que possuem aquele valor.
// Exemplo: groupBy([{tipo:'A'},{tipo:'B'}], 'tipo') → { A: [...], B: [...] }
export const groupBy = (arr, key) =>
  arr.reduce((acc, obj) => {
    (acc[obj[key]] = acc[obj[key]] || []).push(obj);
    return acc;
  }, {});

// sumBy: soma os valores de uma propriedade específica em todos os objetos
// Usa reduce para acumular a soma; o operador ?? garante que valores
// nulos ou undefined sejam tratados como 0.
// Exemplo: sumBy([{valor:10},{valor:5}], 'valor') → 15
export const sumBy = (arr, key) =>
  arr.reduce((total, obj) => total + (obj[key] ?? 0), 0);