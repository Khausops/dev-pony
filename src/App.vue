<script setup lang="ts">
import ApplicationForm from './ApplicationForm.vue'

const clubCards = [
  { icon: '♞', number: '01', title: 'Наш табун', text: 'Дружелюбное сообщество единомышленников. Здесь всегда найдётся место для тебя.' },
  { icon: '♡', number: '02', title: 'Новые знакомства', text: 'Встречи, общение и тематические мероприятия в солнечной Валенсии.' },
  { icon: '✳', number: '03', title: 'Безопасное пространство', text: 'Уважение личных границ, добровольность и взаимное согласие — без исключений.' },
]
const reasons = [
  { icon: '✦', title: 'Новые знакомства', text: 'Свои люди в Валенсии' },
  { icon: '☼', title: 'Тематические встречи', text: 'Повод выйти из дома' },
  { icon: '♡', title: 'Дружелюбная атмосфера', text: 'Здесь рады каждому' },
  { icon: '✳', title: 'Никакого осуждения', text: 'Только уважение' },
  { icon: '♞', title: 'Быть собой', text: 'Без лишних масок' },
]
</script>

<template>
  <div class="site-wrap">
    <header class="site-header">
      <nav
        class="container nav"
        aria-label="Основная навигация"
      >
        <a
          class="brand"
          href="#hero"
          aria-label="Pony Play Valencia — наверх"
        ><span
          class="brand-mark"
          aria-hidden="true"
        >♞</span><span>PONY PLAY <b>VALENCIA</b></span></a>
        <div class="nav-links">
          <a href="#about">О клубе</a><a href="#reasons">Почему мы</a><a href="#recruit">Набор</a>
        </div>
        <a
          class="nav-join"
          href="#join"
        >Присоединиться <span aria-hidden="true">↗</span></a>
      </nav>
    </header>

    <main>
      <section
        id="hero"
        tabindex="-1"
        class="hero"
        aria-labelledby="hero-title"
      >
        <div
          class="hero-glow hero-glow-a"
          aria-hidden="true"
        /><div
          class="hero-glow hero-glow-b"
          aria-hidden="true"
        />
        <div class="container hero-grid">
          <div class="hero-copy">
            <div class="pill">
              <span class="pill-dot" /> ВАЛЕНСИЯ · СООБЩЕСТВО 18+
            </div>
            <h1 id="hero-title">
              PONY PLAY<br><span>VALENCIA</span><span
                class="hero-star"
                aria-hidden="true"
              >✳</span>
            </h1>
            <p class="hero-lead">
              Валенсия, пора <br>выходить из стойла!
            </p>
            <p class="hero-description">
              Самый розовый клуб города открывает двери для новых участников. Любишь необычные знакомства, тематические встречи и хорошую компанию? Тогда тебе к нам!
            </p>
            <div class="hero-actions">
              <a
                class="button button-primary"
                href="#join"
              >Вступить в табун <span aria-hidden="true">↗</span></a><a
                class="button button-outline"
                href="#about"
              >Узнать больше <span aria-hidden="true">↓</span></a>
            </div>
            <div class="hero-micro">
              <span class="micro-line" /> НОВЫЕ ДРУЗЬЯ. НОВЫЕ ИСТОРИИ. ТВОЙ ТАБУН.
            </div>
          </div>
          <div
            class="hero-art"
            aria-label="Иллюстрация розового пони"
            role="img"
          >
            <div class="art-orbit orbit-outer" /><div class="art-orbit orbit-inner" />
            <span
              class="art-spark spark-one"
              aria-hidden="true"
            >✦</span><span
              class="art-spark spark-two"
              aria-hidden="true"
            >✳</span><span
              class="art-spark spark-three"
              aria-hidden="true"
            >✦</span>
            <svg
              class="pony-art"
              viewBox="0 0 480 490"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs><linearGradient
                id="pony"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              ><stop stop-color="#FF99C7" /><stop
                offset="1"
                stop-color="#FF4FA3"
              /></linearGradient><linearGradient
                id="mane"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              ><stop stop-color="#A855F7" /><stop
                offset="1"
                stop-color="#EC49A2"
              /></linearGradient><filter id="shadow"><feDropShadow
                dx="0"
                dy="18"
                stdDeviation="17"
                flood-color="#B42778"
                flood-opacity=".2"
              /></filter></defs>
              <g filter="url(#shadow)"><path
                                         d="M126 327c-33 10-53 40-48 72 22-24 47-27 79-13 22 10 43 2 50-16z"
                                         fill="#A855F7"
                                       /><path
                                         d="M155 274c-22-20-45-14-61 7 28-4 38 11 44 31z"
                                         fill="#E85AA9"
                                       />
                <path
                  d="M170 241c-28 25-43 62-34 101 9 37 39 61 74 61h89c38 0 64-24 67-59 5-49-33-83-86-94z"
                  fill="url(#pony)"
                  stroke="#9E306F"
                  stroke-width="8"
                  stroke-linejoin="round"
                />
                <path
                  d="M193 375v63q0 17 17 17h22q14 0 14-16v-45m72-16v60q0 17 16 17h20q15 0 15-16v-87"
                  fill="#F56DAE"
                  stroke="#9E306F"
                  stroke-width="8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M331 261c49-9 85-45 89-92 3-32-12-52-38-61-23-8-58 1-82 21l-51 46-54 50c-24 23-26 57-3 81 30 33 91 17 139-45z"
                  fill="url(#pony)"
                  stroke="#9E306F"
                  stroke-width="8"
                  stroke-linejoin="round"
                />
                <path
                  d="M328 135c-4-48 4-77 21-83 20-6 39 26 44 61"
                  fill="#FF9CC9"
                  stroke="#9E306F"
                  stroke-width="8"
                  stroke-linejoin="round"
                /><path
                  d="M351 108c0-16 1-29 5-35 7 5 13 14 16 27z"
                  fill="#FBC9E2"
                />
                <path
                  d="M275 165c-17-48 2-84 37-107-5 25 4 38 20 47-7 32-27 57-57 60z"
                  fill="url(#mane)"
                  stroke="#783B9C"
                  stroke-width="7"
                  stroke-linejoin="round"
                /><path
                  d="M291 174c-35-2-58 19-61 47 20-13 38-9 55 6z"
                  fill="#A855F7"
                  stroke="#783B9C"
                  stroke-width="6"
                />
                <path
                  d="M362 169c8-12 21-12 30-2"
                  fill="none"
                  stroke="#62234E"
                  stroke-width="7"
                  stroke-linecap="round"
                /><circle
                  cx="404"
                  cy="208"
                  r="8"
                  fill="#A52D6D"
                /><ellipse
                  cx="369"
                  cy="215"
                  rx="17"
                  ry="10"
                  fill="#FE8BC1"
                  opacity=".8"
                />
                <path
                  d="M266 299c-12 7-20 14-21 25m5-66c-13 3-23 13-27 22"
                  fill="none"
                  stroke="#F9B6D7"
                  stroke-width="7"
                  stroke-linecap="round"
                /><path
                  d="M405 232c-16 17-38 17-52 7"
                  fill="none"
                  stroke="#9E306F"
                  stroke-width="6"
                  stroke-linecap="round"
                />
                <path
                  d="M187 367l45 2m86 7 45-3"
                  stroke="#9E306F"
                  stroke-width="7"
                  stroke-linecap="round"
                /></g>
            </svg>
            <div class="art-sticker">
              <span>GOOD VIBES<br>ONLY</span><span aria-hidden="true">♥</span>
            </div>
            <div class="art-caption">
              EST. IN IMAGINATION <span>✦</span> VALENCIA
            </div>
          </div>
        </div>
        <div class="hero-bottom container">
          <span>СКРОЛЛЬ ВНИЗ, ТАМ ИНТЕРЕСНО</span><span aria-hidden="true">↓</span>
        </div>
      </section>

      <section
        id="about"
        tabindex="-1"
        class="about section-pad"
        aria-labelledby="about-title"
      >
        <div class="container">
          <div class="section-heading">
            <div>
              <span class="eyebrow">01 / ЗНАКОМИМСЯ</span><h2 id="about-title">
                У каждого пони<br>должно быть <em>своё стойло!</em>
              </h2>
            </div><p class="section-aside">
              Хорошая компания начинается с простого «привет». И, может быть, немного с подков.
            </p>
          </div>
          <div class="about-description">
            <p>Pony Play Valencia — уютное сообщество взрослых людей, которые умеют отдыхать необычно. Мы любим тематические встречи, интересные знакомства и хорошее настроение.</p><p>Неважно, опытный ты пони или только присматриваешься к подковам — у нас найдётся место для каждого!</p>
          </div>
          <div class="club-cards">
            <article
              v-for="card in clubCards"
              :key="card.number"
              class="club-card"
            >
              <span class="card-index">{{ card.number }} / 03</span><div
                class="card-icon"
                aria-hidden="true"
              >
                {{ card.icon }}
              </div><h3>{{ card.title }}</h3><p>{{ card.text }}</p><span
                class="card-arrow"
                aria-hidden="true"
              >↗</span>
            </article>
          </div>
        </div>
      </section>

      <section
        id="reasons"
        tabindex="-1"
        class="reasons section-pad"
        aria-labelledby="reasons-title"
      >
        <div class="container">
          <div class="center-heading">
            <span class="eyebrow">02 / НАШИ ПЛЮСЫ</span><h2 id="reasons-title">
              Пять причин<br><em>присоединиться к табуну</em>
            </h2><p>Всё очень просто: вместе веселее. Но если нужны аргументы — вот целых пять.</p>
          </div><ol class="reasons-grid">
            <li
              v-for="(reason, index) in reasons"
              :key="reason.title"
              class="reason-card"
            >
              <span class="reason-number">0{{ index + 1 }}</span><span
                class="reason-icon"
                aria-hidden="true"
              >{{ reason.icon }}</span><h3>{{ reason.title }}</h3><p>{{ reason.text }}</p>
            </li>
          </ol>
        </div>
      </section>

      <section
        id="recruit"
        tabindex="-1"
        class="recruit section-pad"
        aria-labelledby="recruit-title"
      >
        <div class="container">
          <div class="recruit-panel">
            <span
              class="recruit-deco deco-left"
              aria-hidden="true"
            >✳</span><span
              class="recruit-deco deco-right"
              aria-hidden="true"
            >✦</span><div class="recruit-content">
              <span class="eyebrow eyebrow-light">03 / ПРИЁМ ОТКРЫТ</span><h2 id="recruit-title">
                ВНИМАНИЕ!<br>ОБЪЯВЛЕН<br><i>НАБОР ПОНИ!</i>
              </h2><p>Наш табун активно расширяется! Ищем новых участников, готовых к знакомствам, общению и незабываемым встречам.</p><p class="recruit-small">
                Опыт не требуется. Хорошее настроение приветствуется. Подковы выдаются по желанию!
              </p><a
                class="button button-white"
                href="#join"
              >ХОЧУ В ТАБУН! <span aria-hidden="true">↗</span></a>
            </div><div
              class="recruit-graphic"
              aria-hidden="true"
            >
              <div class="recruit-circle">
                <span>♞</span>
              </div><div class="recruit-ribbon">
                WELCOME TO THE HERD · WELCOME TO THE HERD ·
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="join"
        tabindex="-1"
        class="join section-pad"
        aria-labelledby="join-title"
      >
        <div class="container">
          <ApplicationForm />
        </div>
      </section>
    </main>
    <footer
      id="footer"
      tabindex="-1"
      class="footer"
    >
      <div class="container">
        <div class="footer-main">
          <div>
            <a
              class="brand footer-brand"
              href="#hero"
            ><span
              class="brand-mark"
              aria-hidden="true"
            >♞</span><span>PONY PLAY <b>VALENCIA</b></span></a><p>Сделано с любовью к пони и Валенсии.</p>
          </div><a
            href="#hero"
            class="back-top"
          >Наверх ↑</a>
        </div><div class="footer-bottom">
          <span>Pony Play Valencia © 2026</span><span>Вымышленный клуб. Демонстрационный проект. Только для совершеннолетних (18+).</span>
        </div>
      </div>
    </footer>
  </div>
</template>
