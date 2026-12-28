import { describe, expect, it } from 'vitest'
import { validateApplication, type ApplicationValues } from './validation'

const valid: ApplicationValues = {
  name: 'Роза', email: 'rosa@example.com', age: '18', level: 'new',
  comment: '', adult: true, consent: true,
}

describe('демонстрационная заявка', () => {
  it('принимает корректную заявку с возрастом 18 и необязательным пустым комментарием', () => {
    expect(validateApplication(valid)).toEqual({})
  })
  it('отклоняет все пустые обязательные поля и неподтверждённые согласия', () => {
    const errors = validateApplication({ name: ' ', email: '', age: '', level: '', comment: '', adult: false, consent: false })
    expect(Object.keys(errors).sort()).toEqual(['adult', 'age', 'consent', 'email', 'level', 'name'])
  })
  it.each(['invalid', 'a@', '@x.es', 'a b@x.es', 'a@x', 'rosa@example..com', 'rosa@.example.com', 'rosa@example.com.'])('отклоняет некорректный email %s', (email) => {
    expect(validateApplication({ ...valid, email }).email).toBeTruthy()
  })
  it.each(['a@-example.com', 'a@example-.com', 'a@x.-example.com', 'a@x.example-.com'])('отклоняет email с дефисом на границе метки домена %s', (email) => {
    expect(validateApplication({ ...valid, email }).email).toBeTruthy()
  })
  it.each(['a@x.es', 'a@my-example.com', 'a@x.my-example.es'])('принимает корректную метку домена %s', (email) => {
    expect(validateApplication({ ...valid, email }).email).toBeUndefined()
  })
  it.each(['17', '0', '-1', '18.5', 'не знаю', '9007199254740992'])('отклоняет возраст %s', (age) => {
    expect(validateApplication({ ...valid, age }).age).toBeTruthy()
  })
  it('отклоняет отсутствие одного согласия, не показывая успешное состояние', () => {
    expect(validateApplication({ ...valid, consent: false })).toHaveProperty('consent')
    expect(validateApplication({ ...valid, adult: false })).toHaveProperty('adult')
  })
  it('после исправления ошибок возвращает пустые ошибки', () => {
    expect(validateApplication({ ...valid, email: 'bad' })).toHaveProperty('email')
    expect(validateApplication(valid)).toEqual({})
  })
})
