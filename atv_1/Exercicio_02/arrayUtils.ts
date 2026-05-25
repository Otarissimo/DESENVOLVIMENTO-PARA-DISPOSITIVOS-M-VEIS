// ──────────────────────────────────────────────────────────────
// arrayUtils.ts – Versão TypeScript das funções utilitárias
// ──────────────────────────────────────────────────────────────

// unique: recebe um array de qualquer tipo T e retorna um novo
// array sem valores duplicados, usando o Set internamente.
// O genérico <T> garante que o tipo de entrada e saída sejam iguais.
export const unique = <T>(arr: T[]): T[] => [...new Set(arr)];

// Tipo do objeto retornado por groupBy:
// as chaves são strings e os valores são arrays do tipo T
type GroupedResult<T> = Record<string, T[]>;

// groupBy: agrupa os elementos de um array pelo valor de uma
// propriedade (key). O genérico T extends object garante que
// só aceitamos arrays de objetos. O keyof T restringe a chave
// a uma propriedade existente no objeto.
export const groupBy = <T extends object>(
  arr: T[],
  key: keyof T
): GroupedResult<T> =>
  arr.reduce<GroupedResult<T>>((acc, obj) => {
    // Converte o valor da chave para string para usá-lo como índice
    const groupKey = String(obj[key]);
    // Se o grupo ainda não existe, cria um array vazio
    acc[groupKey] = acc[groupKey] || [];
    acc[groupKey].push(obj);
    return acc;
  }, {});

// sumBy: soma os valores numéricos de uma propriedade específica
// nos objetos do array. keyof T restringe a chave a uma propriedade
// existente em T. O ?? garante que undefined/null virem 0.
export const sumBy = <T extends object>(arr: T[], key: keyof T): number =>
  arr.reduce<number>((total, obj) => {
    const value = obj[key];
    // Verifica se o valor é numérico antes de somar
    return total + (typeof value === 'number' ? value : 0);
  }, 0);