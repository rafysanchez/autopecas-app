import type { Report } from '../types'

export const reports: Report = {
  revenueByMonth: [
    { month: 'Jan', value: 82000 },
    { month: 'Fev', value: 91000 },
    { month: 'Mar', value: 74000 },
    { month: 'Abr', value: 88000 },
    { month: 'Mai', value: 99000 },
    { month: 'Jun', value: 105000 },
  ],
  ordersByDay: [
    { day: 'Seg', value: 32 },
    { day: 'Ter', value: 45 },
    { day: 'Qua', value: 41 },
    { day: 'Qui', value: 50 },
    { day: 'Sex', value: 58 },
    { day: 'Sáb', value: 26 },
    { day: 'Dom', value: 18 },
  ],
}
