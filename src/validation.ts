export interface ApplicationValues {
  name: string
  email: string
  age: string
  level: string
  comment: string
  adult: boolean
  consent: boolean
}

export type ApplicationErrors = Partial<Record<keyof ApplicationValues, string>>

export function validateApplication(values: ApplicationValues): ApplicationErrors {
  const errors: ApplicationErrors = {}
  if (!values.name.trim()) errors.name = 'Укажи имя или псевдоним.'
  if (!values.email.trim()) errors.email = 'Укажи email.'
  else if (!/^[^\s@]+@(?:[^\s@.-](?:[^\s@.]*[^\s@.-])?\.)+[^\s@.-](?:[^\s@.]*[^\s@.-])?$/.test(values.email.trim())) errors.email = 'Проверь формат email.'
  if (!values.age.trim()) errors.age = 'Укажи возраст.'
  else if (!/^\d+$/.test(values.age.trim()) || Number(values.age) < 18 || !Number.isSafeInteger(Number(values.age))) {
    errors.age = 'Участвовать могут только совершеннолетние (18+).'
  }
  if (!['new', 'some', 'experienced'].includes(values.level)) errors.level = 'Выбери уровень знакомства.'
  if (!values.adult) errors.adult = 'Подтверди, что тебе уже исполнилось 18 лет.'
  if (!values.consent) errors.consent = 'Подтверди согласие для демонстрационной формы.'
  return errors
}
