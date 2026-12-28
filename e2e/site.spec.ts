import { test, expect, type Page } from '@playwright/test'

const form = (page: Page) => page.locator('#join form')
const submit = (page: Page) => page.getByRole('button', { name: /Отправить заявку/ })

async function fillValidForm(page: Page) {
  await page.locator('#name').fill('Роза')
  await page.locator('#email').fill('rosa@example.com')
  await page.locator('#age').fill('18')
  await page.locator('#level').selectOption('new')
  await page.locator('#adult').check()
  await page.locator('#consent').check()
}

test('главная показывает шесть секций и сведения о демо', async ({ page }) => {
  await page.goto('/')
  for (const id of ['hero', 'about', 'reasons', 'recruit', 'join', 'footer']) await expect(page.locator(`#${id}`)).toBeVisible()
  await expect(page.getByRole('heading', { name: /PONY PLAY VALENCIA/ })).toBeVisible()
  await expect(page.getByText('Валенсия, пора выходить из стойла!')).toBeVisible()
  await expect(page.getByText('Вымышленный клуб. Демонстрационный проект. Только для совершеннолетних (18+).')).toBeVisible()
  await expect(page.locator('#about article')).toHaveCount(3)
  await expect(page.locator('#reasons li')).toHaveCount(5)
  await expect(page.locator('#recruit-title')).toContainText('НАБОР ПОНИ!')
  await expect(page.locator('#recruit')).toContainText('Ищем новых участников')
  await expect(page.locator('#footer')).toContainText('Pony Play Valencia © 2026')
  await expect(page.getByText(/Заявка никуда не отправляется/)).toBeVisible()
})

test('клавиатура проходит ссылки и поля по порядку с видимым фокусом', async ({ page }) => {
  await page.goto('/')
  const order = [
    '.site-header .brand', '.nav-links a[href="#about"]', '.nav-links a[href="#reasons"]',
    '.nav-links a[href="#recruit"]', '.nav-join', '.hero-actions a[href="#join"]',
    '.hero-actions a[href="#about"]', '.recruit a[href="#join"]', '#name', '#email',
    '#age', '#level', '#comment', '#adult', '#consent', '.submit-button',
    '#footer .footer-brand', '#footer .back-top',
  ]
  for (const selector of order) {
    await page.keyboard.press('Tab')
    const target = page.locator(selector)
    await expect(target).toBeFocused()
    const indicator = await target.evaluate(element => {
      const style = getComputedStyle(element)
      return (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0) || style.boxShadow !== 'none'
    })
    expect(indicator, `Фокус не виден: ${selector}`).toBe(true)
  }
  await page.locator('.hero-actions a[href="#join"]').focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#join$/)
  await expect(page.locator('#join')).toBeInViewport()
  await expect(page.locator('#join')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.locator('#name')).toBeFocused()
})

for (const [link, target] of [
  ['.nav-links a[href="#about"]', '#about'],
  ['.nav-links a[href="#reasons"]', '#reasons'],
  ['.nav-links a[href="#recruit"]', '#recruit'],
  ['.recruit a[href="#join"]', '#join'],
  ['#footer .back-top', '#hero'],
]) {
  test(`ссылка ${link} переводит фокус и прокрутку к ${target}`, async ({ page }) => {
    await page.goto('/')
    await page.locator(link).click()
    await expect(page).toHaveURL(new RegExp(`${target}$`))
    await expect(page.locator(target)).toBeFocused()
    await expect(page.locator(target)).toBeInViewport()
  })
}

test('пустая форма показывает поля, уровни и отдельные согласия', async ({ page }) => {
  await page.goto('/#join')
  for (const id of ['name', 'email', 'age', 'level', 'comment', 'adult', 'consent']) {
    await expect(page.locator(`#${id}`)).toBeVisible()
  }
  await expect(page.locator('#name')).toHaveValue('')
  await expect(page.locator('#email')).toHaveValue('')
  await expect(page.locator('#age')).toHaveValue('')
  await expect(page.locator('#comment')).toHaveValue('')
  await expect(page.locator('#level')).toHaveValue('')
  await expect(page.locator('#level option')).toHaveText([
    'Выбери свой уровень', 'Новичок', 'Есть опыт', 'Опытный участник',
  ])
  await expect(page.locator('#adult')).not.toBeChecked()
  await expect(page.locator('#consent')).not.toBeChecked()
  await expect(form(page).getByRole('status')).toHaveCount(0)
})

test('пустая заявка показывает ошибку у каждого обязательного поля', async ({ page }) => {
  await page.goto('/')
  await submit(page).click()
  for (const id of ['name', 'email', 'age', 'level', 'adult', 'consent']) {
    await expect(page.locator(`#${id}-error`)).toBeVisible()
    await expect(page.locator(`#${id}`)).toHaveAttribute('aria-invalid', 'true')
    await expect(page.locator(`#${id}`)).toHaveAttribute('aria-describedby', `${id}-error`)
  }
  await expect(form(page).getByRole('status')).toHaveCount(0)
})

for (const email of [
  'rosa@example..com', 'rosa@.example.com',
  'a@-example.com', 'a@example-.com',
  'a@x.-example.com', 'a@x.example-.com',
]) {
  test(`некорректный email ${email} не приводит к успеху`, async ({ page }) => {
    await page.goto('/')
    await fillValidForm(page)
    await page.locator('#email').fill(email)
    expect(await page.locator('#email').evaluate(element => (element as HTMLInputElement).validity.valid)).toBe(false)
    await submit(page).click()
    await expect(page.locator('#email-error')).toHaveText('Проверь формат email.')
    await expect(form(page).getByRole('alert')).toHaveCount(1)
    await expect(form(page).getByRole('status')).toHaveCount(0)
  })
}

test('исправленный email с дефисом внутри метки домена принимается', async ({ page }) => {
  await page.goto('/')
  await fillValidForm(page)
  await page.locator('#email').fill('a@x.-example.com')
  await submit(page).click()
  await expect(page.locator('#email-error')).toBeVisible()
  await expect(form(page).getByRole('status')).toHaveCount(0)
  await page.locator('#email').fill('a@x.my-example.es')
  expect(await page.locator('#email').evaluate(element => (element as HTMLInputElement).validity.valid)).toBe(true)
  await submit(page).click()
  await expect(page.locator('#email-error')).toHaveCount(0)
  await expect(form(page).getByRole('status')).toContainText('Иго-го! Твоя заявка принята!')
})

test('пустое имя при остальных корректных полях отклоняется', async ({ page }) => {
  await page.goto('/')
  await fillValidForm(page)
  await page.locator('#name').fill('   ')
  await submit(page).click()
  await expect(page.locator('#name-error')).toBeVisible()
  await expect(form(page).getByRole('alert')).toHaveCount(1)
  await expect(form(page).getByRole('status')).toHaveCount(0)
})

test('невыбранный уровень при остальных корректных полях отклоняется', async ({ page }) => {
  await page.goto('/')
  await page.locator('#name').fill('Роза')
  await page.locator('#email').fill('rosa@example.com')
  await page.locator('#age').fill('18')
  await page.locator('#adult').check()
  await page.locator('#consent').check()
  await submit(page).click()
  await expect(page.locator('#level-error')).toBeVisible()
  await expect(form(page).getByRole('alert')).toHaveCount(1)
  await expect(form(page).getByRole('status')).toHaveCount(0)
})

test('несовершеннолетний возраст отклоняется отдельно', async ({ page }) => {
  await page.goto('/')
  await fillValidForm(page)
  await page.locator('#age').fill('17')
  await submit(page).click()
  await expect(page.locator('#age-error')).toContainText('18+')
  await expect(form(page).getByRole('alert')).toHaveCount(1)
  await expect(form(page).getByRole('status')).toHaveCount(0)
})

test('отсутствие подтверждения 18+ отклоняется при остальных корректных полях', async ({ page }) => {
  await page.goto('/')
  await fillValidForm(page)
  await page.locator('#adult').uncheck()
  await submit(page).click()
  await expect(page.locator('#adult-error')).toBeVisible()
  await expect(form(page).getByRole('alert')).toHaveCount(1)
  await expect(form(page).getByRole('status')).toHaveCount(0)
})

test('отсутствие согласия отклоняется при остальных корректных полях', async ({ page }) => {
  await page.goto('/')
  await fillValidForm(page)
  await page.locator('#consent').uncheck()
  await submit(page).click()
  await expect(page.locator('#consent-error')).toBeVisible()
  await expect(form(page).getByRole('alert')).toHaveCount(1)
  await expect(form(page).getByRole('status')).toHaveCount(0)
})

test('успех остаётся локальным: никакие запросы не передают введённые данные', async ({ page }) => {
  const outgoing: { method: string, url: string, body: string }[] = []
  page.on('request', request => outgoing.push({ method: request.method(), url: request.url(), body: request.postData() ?? '' }))
  await page.goto('/')
  await fillValidForm(page)
  await page.locator('#name').fill('PrivateName472')
  await page.locator('#email').fill('private472@example.com')
  await page.locator('#comment').fill('PrivateComment472')
  const beforeSubmit = outgoing.length
  await submit(page).click()
  await expect(form(page).getByRole('status')).toContainText('Иго-го! Твоя заявка принята! Добро пожаловать в табун!')
  await expect(form(page).getByRole('status')).toContainText('Заявка никуда не отправлена')
  expect(outgoing.slice(beforeSubmit)).toEqual([])
  for (const request of outgoing) {
    const payload = decodeURIComponent(request.url) + request.body
    expect(payload).not.toMatch(/PrivateName472|private472@example\.com|PrivateComment472/)
  }
  const stored = await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])
  expect(stored).toEqual([0, 0, ''])
  await page.locator('#name').fill('Другое имя')
  await expect(form(page).getByRole('status')).toHaveCount(0)
  await page.reload()
  await expect(page.locator('#name')).toHaveValue('')
  await expect(page.locator('#email')).toHaveValue('')
  await expect(page.locator('#comment')).toHaveValue('')
  await expect(form(page).getByRole('status')).toHaveCount(0)
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])).toEqual([0, 0, ''])
})

test('на мобильном экране содержимое секций и форма читаемы без горизонтального скролла', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  for (const id of ['hero', 'about', 'reasons', 'recruit', 'join', 'footer']) {
    const section = page.locator(`#${id}`)
    await section.scrollIntoViewIfNeeded()
    await expect(section).toBeVisible()
    await expect(section).toContainText(/\S/)
  }
  for (const selector of ['#hero-title', '#about-title', '#reasons-title', '#recruit-title', '#join-title', '#name', '#email', '#age', '#level', '#comment', '.submit-button']) {
    const element = page.locator(selector)
    await element.scrollIntoViewIfNeeded()
    await expect(element).toBeVisible()
    const metrics = await element.evaluate(node => {
      const rect = node.getBoundingClientRect()
      const style = getComputedStyle(node)
      return { left: rect.left, right: rect.right, fontSize: parseFloat(style.fontSize) }
    })
    expect(metrics.left, selector).toBeGreaterThanOrEqual(0)
    expect(metrics.right, selector).toBeLessThanOrEqual(375)
    expect(metrics.fontSize, selector).toBeGreaterThanOrEqual(12)
  }
})

test('уменьшенное движение выключает прокрутку, анимацию и переходы', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto')
  for (const selector of ['.spark-one', '.spark-two', '.button-primary', '.club-card', '.field input']) {
    const durations = await page.locator(selector).first().evaluate(element => {
      const style = getComputedStyle(element)
      return [style.animationDuration, style.transitionDuration].flatMap(value => value.split(',').map(duration => parseFloat(duration)))
    })
    for (const duration of durations) expect(duration, selector).toBeLessThanOrEqual(0.001)
  }
})
