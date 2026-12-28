import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ApplicationForm from './ApplicationForm.vue'

describe('состояния формы', () => {
  it('показывает ошибки при пустой отправке и не показывает успех', async () => {
    const wrapper = mount(ApplicationForm)
    await wrapper.find('form').trigger('submit')
    expect(wrapper.text()).toContain('Укажи имя или псевдоним.')
    expect(wrapper.text()).toContain('Подтверди, что тебе уже исполнилось 18 лет.')
    expect(wrapper.text()).not.toContain('Иго-го!')
  })
  it('после исправления показывает только локальное подтверждение', async () => {
    const wrapper = mount(ApplicationForm)
    await wrapper.find('form').trigger('submit')
    await wrapper.find('#name').setValue('Роза')
    await wrapper.find('#email').setValue('rosa@example.com')
    await wrapper.find('#age').setValue('18')
    await wrapper.find('#level').setValue('new')
    await wrapper.find('#adult').setValue(true)
    await wrapper.find('#consent').setValue(true)
    await wrapper.find('form').trigger('submit')
    expect(wrapper.text()).toContain('Иго-го! Твоя заявка принята! Добро пожаловать в табун!')
    expect(wrapper.text()).toContain('Заявка никуда не отправлена')
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
  })
})
