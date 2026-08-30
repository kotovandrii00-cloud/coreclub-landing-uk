import * as THREE from "three";
import "./styles.css";

const screenshots = {
  home: {
    id: "home",
    image: "./screenshots-new/home.png",
    eyebrow: "Головна",
    title: "Один екран для всього дня",
    text: "Калорії, кроки, вода, вага, макроси й швидкий доступ до ШІ-тренера зібрані в одному спокійному дашборді.",
    functions: ["ціль калорій", "вода й кроки", "вага", "ШІ-тренер"],
  },
  addFood: {
    id: "addFood",
    image: "./screenshots-new/add-food.png",
    eyebrow: "Харчування",
    title: "Додавай їжу без зайвих кроків",
    text: "Записуй прийоми їжі за фото, штрихкодом, базою продуктів, грамами або вручну через калорії та макроси.",
    functions: ["фото їжі", "штрихкод", "база продуктів", "макроси вручну"],
  },
  workouts: {
    id: "workouts",
    image: "./screenshots-new/workout-journal.png",
    eyebrow: "Тренування",
    title: "Гнучкий журнал тренувань",
    text: "Записуй сесію вільною нотаткою, відстежуй відпочинок, використовуй секундомір або Tabata і зберігай тренування після завершення.",
    functions: ["вільна нотатка", "підходи", "таймер відпочинку", "історія"],
  },
  workoutJournal: {
    id: "workoutJournal",
    image: "./screenshots-new/workout-journal.png",
    eyebrow: "Таймери",
    title: "Відпочинок, секундомір і Tabata",
    text: "Таймер відпочинку, секундомір і Tabata залишаються всередині тренування, без перемикання між застосунками.",
    functions: ["таймер відпочинку", "секундомір", "Tabata", "зберегти тренування"],
  },
  calendar: {
    id: "calendar",
    image: "./screenshots-new/calendar.png",
    eyebrow: "Календар",
    title: "Твоя історія в кольорових точках",
    text: "Кожен день показує харчування, тренування, заміри та воду. Відкрий дату і побач, що справді відбулося.",
    functions: ["харчування", "тренування", "вода", "заміри"],
  },
  dayDetails: {
    id: "dayDetails",
    image: "./screenshots-new/profile.png",
    eyebrow: "Показники",
    title: "Дані миттєво перераховуються",
    text: "Змінюй ціль, активність, вагу, зріст або дані профілю, а Core Club оновить калорії, макроси, воду та кроки.",
    functions: ["ціль", "активність", "Apple Health", "профіль"],
  },
  body: {
    id: "body",
    image: "./screenshots-new/body-lab.png",
    eyebrow: "Тіло",
    title: "Вага, фото форми та ціль",
    text: "Фото тіла, результати аналізів, нотатки, рівень активності й ціль зберігаються поруч із тренуваннями та харчуванням.",
    functions: ["вага", "ціль", "фото тіла", "аналізи"],
  },
  trainer: {
    id: "trainer",
    image: "./screenshots-new/trainer.png",
    eyebrow: "ШІ-тренер",
    title: "Тренер, який відповідає ясно",
    text: "Питай про харчування, тренування, техніку, відновлення чи добавки та використовуй швидкі підказки, коли потрібен старт.",
    functions: ["журнал за 7 днів", "журнал за 30 днів", "тренування", "їжа й вода"],
  },
  report: {
    id: "report",
    image: "./screenshots-new/report.jpg",
    eyebrow: "Звіти",
    title: "Підсумки періоду без хаосу",
    text: "Середні калорії, білки, жири, вуглеводи, вода, тренування, фото прогресу та рекомендації зібрані в чистий звіт.",
    functions: ["середні значення", "вода", "вага", "рекомендації"],
  },
  infoTraining: {
    id: "infoTraining",
    image: "./screenshots-new/info-training.png",
    eyebrow: "База знань",
    title: "Тренувальні поради без шуму",
    text: "Короткі картки Core Club Base пояснюють прогресивне навантаження, обсяг і практичний вибір у тренуваннях.",
    functions: ["тренування", "обсяг", "прогресія", "ясні картки"],
  },
  infoFood: {
    id: "infoFood",
    image: "./screenshots-new/info-food.png",
    eyebrow: "Харчування",
    title: "Основи харчування, які можна застосувати",
    text: "Розберися з калоріями, білком і власною ціллю без випадкових порад, у яких легко загубитися.",
    functions: ["калорії", "білок", "цілі", "зниження жиру"],
  },
  infoSupplements: {
    id: "infoSupplements",
    image: "./screenshots-new/info-sportpit.png",
    eyebrow: "Добавки",
    title: "Спортпіт простими словами",
    text: "Протеїн, креатин та інші добавки подані як зрозумілі нотатки, а не стіна гучних обіцянок.",
    functions: ["протеїн", "креатин", "спортпіт", "ясність"],
  },
  infoRecovery: {
    id: "infoRecovery",
    image: "./screenshots-new/info-recovery.png",
    eyebrow: "Відновлення",
    title: "Відновлення залишається частиною плану",
    text: "Сон, крепатура й відпочинок враховуються як частина якості тренувань, а не як щось другорядне.",
    functions: ["сон", "крепатура", "відпочинок", "готовність"],
  },
};

const heroScreens = [
  screenshots.addFood,
  screenshots.home,
  screenshots.trainer,
  screenshots.calendar,
];

const scrollScreens = [
  screenshots.home,
  screenshots.addFood,
  screenshots.workouts,
  screenshots.calendar,
  screenshots.dayDetails,
  screenshots.body,
  screenshots.trainer,
  screenshots.report,
  screenshots.infoTraining,
  screenshots.infoFood,
  screenshots.infoSupplements,
  screenshots.infoRecovery,
];

const features = [
  ["Розрахунок цілі", "Калорії, білки, жири, вуглеводи, вода й кроки перераховуються від твоєї цілі та стартових даних."],
  ["Харчування", "Записуй їжу за фото, штрихкодом, пошуком у базі, грамами або вручну через калорії та макроси."],
  ["Тренування", "Плани, журнал, нотатки, ваги, підходи, повторення й історія тренувань живуть в одному місці."],
  ["Таймери", "Таймер відпочинку, секундомір і Tabata вбудовані прямо у тренувальний потік."],
  ["Календар", "Кольорові точки показують, що було зроблено за день: харчування, вода, тренування й заміри."],
  ["Прогрес тіла", "Вага, фото форми, аналізи, ціль і активність роблять прогрес вимірюваним."],
  ["ШІ-тренер", "Швидкі відповіді про харчування, тренування, техніку, відновлення й добавки."],
  ["Звіти", "Підсумки періоду збирають середні калорії, білок, воду, зміну ваги, тренування й рекомендації."],
  ["Apple Health", "Вага та зріст можуть синхронізуватися автоматично, а дані оновлюються з Apple Health."],
  ["Профіль", "Premium, аватар, мова, стать, вік, зріст, вага й ціль залишаються в налаштуваннях."],
  ["Core Club Base", "Короткі картки про тренування, харчування, добавки й відновлення без зайвого наповнення."],
  ["Щоденна система", "Кожен день стає зрозумілим ланцюжком: їжа, вода, тренування, заміри й контроль цілі."],
];

const reviews = [
  {
    avatar: "avatar-a",
    name: "Данило",
    tag: "сила й харчування",
    quote: "Я перестав стрибати між трьома застосунками. Їжа, тренування й вода нарешті потрапляють в один день.",
  },
  {
    avatar: "avatar-b",
    name: "Емілія",
    tag: "період зниження ваги",
    quote: "Календар дуже чесний. Я бачу, де справді тримала режим, а де лише сподівалася, що тримаю.",
  },
  {
    avatar: "avatar-c",
    name: "Максим",
    tag: "набір м'язів",
    quote: "Журнал тренувань у вільних нотатках швидший за таблиці. Записав сесію, зберіг і пішов далі.",
  },
];

const app = document.querySelector("#app");

app.innerHTML = `
  <main class="site-shell">
    <header class="topbar" data-animate>
      <a class="brand" href="#hero" aria-label="Core Club">
        <img src="./app-logo.jpeg" alt="" />
        <span>CORE CLUB</span>
      </a>
      <nav class="nav-links" aria-label="Розділи">
        <a href="#features">Можливості</a>
        <a href="#globe">10 000+</a>
        <a href="#screens">Екрани</a>
        <a href="#reviews">Відгуки</a>
      </nav>
      <a class="top-cta" href="#download">Завантажити</a>
    </header>

    <section class="hero" id="hero">
      <div class="hero-copy" data-animate>
        <p class="eyebrow"><span></span> фітнес-система на щодень</p>
        <h1>CORE CLUB</h1>
        <p class="hero-lead">
          Харчування, тренування, вода, показники тіла, календар, звіти й ШІ-тренер в одному темному інтерфейсі, який хочеться відкривати щодня.
        </p>
        <div class="hero-actions">
          <a class="primary-btn" href="#download">Завантажити застосунок</a>
          <a class="ghost-btn" href="#screens">Переглянути екрани</a>
        </div>
        <div class="hero-metrics" aria-label="Ключові факти">
          <div><strong>10 000+</strong><span>користувачів</span></div>
          <div><strong>24/7</strong><span>ШІ-тренер</span></div>
          <div><strong>1</strong><span>щоденна система</span></div>
        </div>
        <p class="motivation-line">Тілу не потрібен ідеальний понеділок. Йому потрібен наступний закритий день.</p>
      </div>

      <div class="hero-stage" data-animate>
        <div class="phone-deck" aria-label="3D-екрани застосунку Core Club">
          ${heroScreens.map((screen, index) => phoneMarkup(screen, `hero-phone hero-phone-${index + 1}`, index)).join("")}
        </div>
      </div>
    </section>

    <section class="ticker" aria-label="Мотиваційна стрічка">
      <div>
        <span>CORE CLUB</span>
        <span>тримай фокус</span>
        <span>записуй точно</span>
        <span>тренуйся розумніше</span>
        <span>закривай день</span>
        <span>повертайся до цілі</span>
        <span>CORE CLUB</span>
        <span>прогрес любить систему</span>
      </div>
    </section>

    <section class="benefit-band" aria-label="Що отримують користувачі" data-animate>
      <div>
        <span>01</span>
        <strong>Знай свою ціль</strong>
        <p>Калорії, макроси, вода й кроки стають конкретним планом на день.</p>
      </div>
      <div>
        <span>02</span>
        <strong>Зберігай деталі</strong>
        <p>Тренування, харчування, заміри й нотатки зберігаються у твоєму календарі.</p>
      </div>
      <div>
        <span>03</span>
        <strong>Бач прогрес чітко</strong>
        <p>Звіти показують, що справді змінює форму, а що є лише шумом.</p>
      </div>
    </section>

    <section class="globe-section" id="globe">
      <div class="globe-copy">
        <p class="eyebrow"><span></span> світ Core Club</p>
        <h2>Понад 10 000 користувачів будують свою систему разом</h2>
        <div class="globe-stats">
          <div><strong>12 480</strong><span>активні зараз</span></div>
          <div><strong>4</strong><span>ключові дії</span></div>
          <div><strong>щодня</strong><span>їжа, вода, зал, прогрес</span></div>
        </div>
        <p class="globe-note">Кожна точка - ще одна виконана дія.</p>
      </div>
      <div class="globe-wrap">
        <canvas id="globeCanvas" aria-label="3D-глобус Core Club, що повільно обертається з активними точками користувачів"></canvas>
      </div>
    </section>

    <section class="feature-section" id="features">
      <div class="section-heading" data-animate>
        <p class="eyebrow"><span></span> повний набір</p>
        <h2>Усі ключові інструменти без перевантаженого інтерфейсу</h2>
      </div>
      <div class="feature-grid">
        ${features.map((item, index) => `
          <article class="feature-card" data-animate style="--delay: ${index % 4}">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <h3>${item[0]}</h3>
            <p>${item[1]}</p>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="screens-section" id="screens">
      <div class="sticky-device" aria-label="3D-телефон з екранами, які змінюються під час прокрутки">
        <div class="device-shadow"></div>
        ${scrollScreens.map((screen, index) => phoneMarkup(screen, `screen-phone ${index === 0 ? "is-active" : ""}`, index)).join("")}
      </div>
      <div class="screen-copy">
        <div class="section-heading">
          <p class="eyebrow"><span></span> інтерактивний огляд</p>
          <h2>Гортай вниз, і телефон змінюватиме екран під задачу</h2>
        </div>
        ${scrollScreens.map((screen, index) => `
          <article class="screen-step ${index === 0 ? "is-current" : ""}" data-screen-index="${index}">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <p>${screen.eyebrow}</p>
            <h3>${screen.title}</h3>
            <strong>${screen.text}</strong>
            <ul>
              ${screen.functions.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="coach-section" data-animate>
      <div>
        <p class="eyebrow"><span></span> ШІ-тренер</p>
        <h2>Коли потрібна відповідь, а не ще одна вкладка</h2>
        <p>
          Питай про харчування, техніку, тренування, відновлення або добавки. Core Club перетворює питання на наступний практичний крок.
        </p>
      </div>
      <div class="coach-phone">
        ${phoneMarkup(screenshots.trainer, "coach-device", 0)}
      </div>
    </section>

    <section class="reviews-section" id="reviews">
      <div class="section-heading" data-animate>
        <p class="eyebrow"><span></span> відгуки</p>
        <h2>Люди залишаються, коли застосунок не заважає рухатися</h2>
      </div>
      <div class="review-grid">
        ${reviews.map((review, index) => `
          <article class="review-card" data-animate style="--delay: ${index}">
            <div class="avatar-sprite ${review.avatar}" aria-hidden="true"></div>
            <p>${review.quote}</p>
            <strong>${review.name}</strong>
            <span>${review.tag}</span>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="download-section" id="download" data-animate>
      <img src="./app-logo.jpeg" alt="Логотип Core Club" />
      <h2>Завантаж Core Club і перетвори фітнес на одну систему</h2>
      <p>Відкрий застосунок, постав ціль і почни закривати день: харчування, вода, тренування, заміри та прогрес.</p>
      <a class="primary-btn" href="https://apps.apple.com/" target="_blank" rel="noreferrer">Завантажити в App Store</a>
    </section>

    <footer class="site-footer">
      <span>CORE CLUB</span>
      <a href="./support.html">Підтримка</a>
      <a href="./privacy.html">Політика конфіденційності</a>
      <span>© 2026 Core Club. Усі права захищено.</span>
    </footer>
  </main>
`;

function phoneMarkup(screen, className, index = 0) {
  return `
    <figure class="phone ${className}" style="--phone-index: ${index}">
      <div class="phone-frame">
        <div class="phone-side left"></div>
        <div class="phone-side right"></div>
        <div class="phone-speaker"></div>
        <img src="${screen.image}" alt="${screen.title}" />
      </div>
    </figure>
  `;
}

const animatedItems = document.querySelectorAll("[data-animate]");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.14 }
);
animatedItems.forEach((item) => revealObserver.observe(item));

const screenPhones = [...document.querySelectorAll(".screen-phone")];
const steps = [...document.querySelectorAll(".screen-step")];
const stepObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeIndex = Number(entry.target.dataset.screenIndex);
      screenPhones.forEach((phone, index) => {
        phone.classList.toggle("is-active", index === activeIndex);
        phone.classList.toggle("is-before", index < activeIndex);
        phone.classList.toggle("is-after", index > activeIndex);
      });
      steps.forEach((step, index) => step.classList.toggle("is-current", index === activeIndex));
    });
  },
  { rootMargin: "-38% 0px -38% 0px", threshold: 0.1 }
);
steps.forEach((step) => stepObserver.observe(step));

const deck = document.querySelector(".phone-deck");
if (deck) {
  deck.addEventListener("pointermove", (event) => {
    const rect = deck.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    deck.style.setProperty("--tilt-y", `${x * 10}deg`);
    deck.style.setProperty("--tilt-x", `${y * -8}deg`);
  });
  deck.addEventListener("pointerleave", () => {
    deck.style.setProperty("--tilt-y", "0deg");
    deck.style.setProperty("--tilt-x", "0deg");
  });
}

initGlobe();

function initGlobe() {
  const canvas = document.querySelector("#globeCanvas");
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0, 4.75);

  const globe = new THREE.Group();
  globe.rotation.x = -0.1;
  scene.add(globe);

  const texture = new THREE.TextureLoader().load("./earth-texture.jpg");
  texture.colorSpace = THREE.SRGBColorSpace;

  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.45, 96, 96),
    new THREE.MeshStandardMaterial({
      map: texture,
      color: 0x6b7890,
      roughness: 0.92,
      metalness: 0.02,
      emissive: 0x01060b,
      emissiveIntensity: 0.12,
    })
  );
  globe.add(sphere);

  const staticPoints = createUserPointCloud();
  globe.add(staticPoints);

  const halo = createHaloTexture();
  const activeSprites = createUserSprites(halo);
  activeSprites.forEach((sprite) => globe.add(sprite));

  const stars = createStars();
  scene.add(stars);

  scene.add(new THREE.AmbientLight(0xffffff, 1.05));

  const key = new THREE.DirectionalLight(0xffffff, 2.05);
  key.position.set(-4.2, 2.6, 5);
  scene.add(key);

  const orange = new THREE.PointLight(0xff6b35, 10, 7);
  orange.position.set(-2.3, -1.4, 2.2);
  scene.add(orange);

  const blue = new THREE.PointLight(0x2a8dff, 12, 7);
  blue.position.set(2.5, 0.8, 2.2);
  scene.add(blue);

  let targetRotationX = -0.1;
  let targetRotationY = 0;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;

  canvas.addEventListener("pointerdown", (event) => {
    isDragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    targetRotationY += dx * 0.005;
    targetRotationX = clamp(targetRotationX + dy * 0.003, -0.55, 0.55);
  });

  canvas.addEventListener("pointerup", () => {
    isDragging = false;
  });

  canvas.addEventListener("pointercancel", () => {
    isDragging = false;
  });

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const size = Math.max(300, Math.min(rect.width, rect.height || rect.width));
    renderer.setSize(size, size, false);
    camera.aspect = 1;
    camera.updateProjectionMatrix();
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clock = new THREE.Clock();

  function animate() {
    const elapsed = clock.getElapsedTime();
    if (!prefersReducedMotion) {
      targetRotationY += isDragging ? 0 : 0.00085;
      stars.rotation.y += 0.0002;
      activeSprites.forEach((sprite) => {
        const pulse = 0.55 + Math.sin(elapsed * sprite.userData.speed + sprite.userData.phase) * 0.35;
        sprite.material.opacity = 0.32 + pulse * 0.58;
        sprite.scale.setScalar(sprite.userData.baseScale * (0.75 + pulse * 0.55));
      });
    }

    globe.rotation.x += (targetRotationX - globe.rotation.x) * 0.07;
    globe.rotation.y += (targetRotationY - globe.rotation.y) * 0.07;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener("resize", resize);
  animate();
}

function createUserPointCloud() {
  const count = 900;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const orange = new THREE.Color(0xff6b35);
  const green = new THREE.Color(0x35f27b);
  const blue = new THREE.Color(0x2a8dff);

  for (let i = 0; i < count; i += 1) {
    const city = cityCoordinates()[i % cityCoordinates().length];
    const point = latLonToVector3(
      city[0] + (Math.random() - 0.5) * 22,
      city[1] + (Math.random() - 0.5) * 34,
      1.49 + Math.random() * 0.018
    );
    positions[i * 3] = point.x;
    positions[i * 3 + 1] = point.y;
    positions[i * 3 + 2] = point.z;

    const color = i % 6 === 0 ? green : i % 8 === 0 ? blue : orange;
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size: 0.021,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
}

function createUserSprites(texture) {
  const colors = [0xff6b35, 0x35f27b, 0x2a8dff, 0xffd45a];
  return cityCoordinates().flatMap((city, cityIndex) => {
    const amount = cityIndex % 3 === 0 ? 5 : 3;
    return Array.from({ length: amount }, (_, dotIndex) => {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: texture,
          color: colors[(cityIndex + dotIndex) % colors.length],
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          opacity: 0.82,
        })
      );
      sprite.position.copy(
        latLonToVector3(
          city[0] + (Math.random() - 0.5) * 14,
          city[1] + (Math.random() - 0.5) * 20,
          1.525
        )
      );
      sprite.userData.phase = cityIndex * 0.7 + dotIndex * 1.9;
      sprite.userData.speed = 1.1 + ((cityIndex + dotIndex) % 5) * 0.22;
      sprite.userData.baseScale = dotIndex === 0 ? 0.09 : 0.055;
      sprite.scale.setScalar(sprite.userData.baseScale);
      return sprite;
    });
  });
}

function createStars() {
  const count = 420;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const radius = 4.9 + Math.random() * 2.7;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi);
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size: 0.01,
      color: 0xffffff,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    })
  );
}

function createHaloTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.2, "rgba(255,255,255,.92)");
  gradient.addColorStop(0.5, "rgba(255,255,255,.25)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 96, 96);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function cityCoordinates() {
  return [
    [40.7, -74.0], [34.0, -118.2], [43.7, -79.4], [19.4, -99.1],
    [-23.5, -46.6], [-34.6, -58.4], [-12.0, -77.0], [4.7, -74.1],
    [51.5, -0.1], [48.9, 2.3], [52.5, 13.4], [40.4, -3.7],
    [41.9, 12.5], [55.8, 37.6], [50.4, 30.5], [41.0, 28.9],
    [30.0, 31.2], [6.5, 3.4], [-1.3, 36.8], [-33.9, 18.4],
    [25.2, 55.3], [28.6, 77.2], [19.1, 72.9], [13.7, 100.5],
    [1.3, 103.8], [-6.2, 106.8], [39.9, 116.4], [31.2, 121.5],
    [35.7, 139.7], [37.6, 127.0], [-33.9, 151.2], [-37.8, 144.9],
    [59.3, 18.1], [45.4, 9.2], [35.7, 51.4], [24.7, 46.7],
    [52.2, 21.0], [59.9, 30.3], [60.1, 24.9], [53.3, -6.2],
    [14.6, 121.0], [22.3, 114.1], [21.0, 105.8], [3.1, 101.7],
    [-26.2, 28.0], [33.6, -7.6], [36.8, 10.2], [32.8, 35.0],
    [56.9, 24.1], [44.8, 20.4], [42.4, 19.3], [39.9, 32.8],
  ];
}

function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
