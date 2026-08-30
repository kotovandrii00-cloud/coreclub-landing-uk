import "./styles.css";

const app = document.querySelector("#support-app");

app.innerHTML = `
  <main class="site-shell privacy-page support-page">
    <header class="topbar privacy-topbar">
      <a class="brand" href="./" aria-label="Core Club">
        <img src="./app-logo.jpeg" alt="" />
        <span>CORE CLUB</span>
      </a>
      <a class="top-cta" href="./">Головна</a>
    </header>

    <section class="privacy-hero support-hero">
      <p class="eyebrow"><span></span> підтримка Core Club</p>
      <h1>Підтримка Core Club</h1>
      <p>
        Потрібна допомога з Core Club? Напишіть нам, і ми допоможемо із застосунком,
        підпискою, даними, тренуваннями, харчуванням або ШІ-тренером.
      </p>
      <span>Зазвичай відповідаємо протягом 24-48 годин</span>
    </section>

    <section class="support-contact" aria-label="Контакти підтримки Core Club">
      <div>
        <span>Контакт підтримки</span>
        <a href="mailto:support@coreclubapp.com">support@coreclubapp.com</a>
      </div>
      <a class="primary-btn" href="mailto:support@coreclubapp.com">Написати в підтримку</a>
    </section>

    <section class="privacy-content support-content" aria-label="Допомога Core Club">
      <article>
        <h2>Що додати, щоб ми допомогли швидше</h2>
        <p>
          Опишіть, що сталося, на якому екрані ви були та що очікували побачити.
          Якщо можливо, додайте скриншот, модель пристрою та версію iOS.
        </p>
      </article>

      <article>
        <h2>З чим ми можемо допомогти</h2>
        <ul>
          <li>вхід, профіль, мова застосунку та налаштування;</li>
          <li>харчування, продукти, фото їжі, штрихкод і макроси;</li>
          <li>тренування, журнал, таймери й календар;</li>
          <li>вода, вага, фото тіла, звіти й Apple Health;</li>
          <li>підписка Premium і доступ до функцій;</li>
          <li>питання конфіденційності та видалення даних.</li>
        </ul>
      </article>
    </section>

    <footer class="site-footer">
      <span>CORE CLUB</span>
      <a href="./privacy.html">Політика конфіденційності</a>
      <a href="./">Головна</a>
      <span>© 2026 Core Club. Усі права захищено.</span>
    </footer>
  </main>
`;
