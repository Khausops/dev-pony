<script setup lang="ts">
import { reactive, ref } from 'vue'
import { validateApplication, type ApplicationErrors, type ApplicationValues } from './validation'

const values = reactive<ApplicationValues>({
  name: '', email: '', age: '', level: '', comment: '', adult: false, consent: false,
})
const errors = ref<ApplicationErrors>({})
const accepted = ref(false)

function submit() {
  accepted.value = false
  errors.value = validateApplication(values)
  if (Object.keys(errors.value).length === 0) accepted.value = true
}

function edit() {
  accepted.value = false
}
</script>

<template>
  <div class="form-shell">
    <div class="form-intro">
      <span class="eyebrow">04 / ПРИСОЕДИНИТЬСЯ</span>
      <h2 id="join-title">
        Запишись в наш <em>табун</em>
      </h2>
      <p>Пара слов о себе — и наш воображаемый табун уже рад знакомству.</p>
      <div class="demo-note">
        <span aria-hidden="true">✳</span> Это демонстрационная форма. Заявка никуда не отправляется, данные не сохраняются и не обрабатываются сервером.
      </div>
    </div>
    <form
      class="application-card"
      novalidate
      @submit.prevent="submit"
      @input="edit"
      @change="edit"
    >
      <div class="form-top">
        <span>НОВЫЙ УЧАСТНИК</span><span aria-hidden="true">✦ ✦ ✦</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label for="name">Имя или псевдоним <span aria-hidden="true">*</span></label>
          <input
            id="name"
            v-model="values.name"
            type="text"
            autocomplete="nickname"
            placeholder="Как тебя называть?"
            :aria-invalid="!!errors.name"
            :aria-describedby="errors.name ? 'name-error' : undefined"
          >
          <p
            v-if="errors.name"
            id="name-error"
            class="error"
            role="alert"
          >
            {{ errors.name }}
          </p>
        </div>
        <div class="field">
          <label for="email">Email <span aria-hidden="true">*</span></label>
          <input
            id="email"
            v-model="values.email"
            type="email"
            autocomplete="email"
            placeholder="you@example.com"
            :aria-invalid="!!errors.email"
            :aria-describedby="errors.email ? 'email-error' : undefined"
          >
          <p
            v-if="errors.email"
            id="email-error"
            class="error"
            role="alert"
          >
            {{ errors.email }}
          </p>
        </div>
        <div class="field">
          <label for="age">Возраст <span aria-hidden="true">*</span></label>
          <input
            id="age"
            v-model="values.age"
            type="text"
            inputmode="numeric"
            placeholder="18+"
            :aria-invalid="!!errors.age"
            :aria-describedby="errors.age ? 'age-error' : undefined"
          >
          <p
            v-if="errors.age"
            id="age-error"
            class="error"
            role="alert"
          >
            {{ errors.age }}
          </p>
        </div>
        <div class="field">
          <label for="level">Уровень знакомства с Pony Play <span aria-hidden="true">*</span></label>
          <select
            id="level"
            v-model="values.level"
            :aria-invalid="!!errors.level"
            :aria-describedby="errors.level ? 'level-error' : undefined"
          >
            <option
              value=""
              disabled
            >
              Выбери свой уровень
            </option>
            <option value="new">
              Новичок
            </option>
            <option value="some">
              Есть опыт
            </option>
            <option value="experienced">
              Опытный участник
            </option>
          </select>
          <p
            v-if="errors.level"
            id="level-error"
            class="error"
            role="alert"
          >
            {{ errors.level }}
          </p>
        </div>
        <div class="field wide">
          <label for="comment">Короткий комментарий <span class="optional">(необязательно)</span></label>
          <textarea
            id="comment"
            v-model="values.comment"
            rows="3"
            placeholder="Расскажи немного о себе, если хочется..."
          />
        </div>
      </div>
      <div class="agreements">
        <div class="check-row">
          <label for="adult"><input
            id="adult"
            v-model="values.adult"
            type="checkbox"
            :aria-invalid="!!errors.adult"
            :aria-describedby="errors.adult ? 'adult-error' : undefined"
          ><span>Мне исполнилось 18 лет, я совершеннолетний(-ая) <strong>*</strong></span></label><p
            v-if="errors.adult"
            id="adult-error"
            class="error"
            role="alert"
          >
            {{ errors.adult }}
          </p>
        </div>
        <div class="check-row">
          <label for="consent"><input
            id="consent"
            v-model="values.consent"
            type="checkbox"
            :aria-invalid="!!errors.consent"
            :aria-describedby="errors.consent ? 'consent-error' : undefined"
          ><span>Согласен(-на) на обработку данных в демонстрационной форме <strong>*</strong></span></label><p
            v-if="errors.consent"
            id="consent-error"
            class="error"
            role="alert"
          >
            {{ errors.consent }}
          </p>
        </div>
      </div>
      <button
        class="button button-primary submit-button"
        type="submit"
      >
        Отправить заявку <span aria-hidden="true">♞</span>
      </button>
      <p
        v-if="accepted"
        class="success"
        role="status"
      >
        Иго-го! Твоя заявка принята! Добро пожаловать в табун! <small>Заявка никуда не отправлена — это только демонстрация.</small>
      </p>
      <p class="form-footnote">
        * Обязательные поля · Только для взрослых (18+)
      </p>
    </form>
  </div>
</template>
