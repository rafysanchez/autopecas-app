export const formatCurrency = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export const stockLabel = (stock: number) => {
  if (stock === 0) return { label: 'Esgotado', tone: 'danger' as const }
  if (stock < 5) return { label: 'Poucas unidades', tone: 'warning' as const }
  return { label: 'Em estoque', tone: 'success' as const }
}
