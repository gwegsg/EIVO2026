
// ==================== ДАННЫЕ УСЛУГ ====================
const services = [
  {
    tag: 'Маркетинг',
    title: 'Стратегический маркетинг',
    bg: 'url("content/strategy-hero-bg.gif") center/cover no-repeat',
    content: `
  <div class="service-page-wrapper">
    <div class="service-container">
      
      <!-- ИНТРО -->
      <div class="service-detail-intro">
        <p class="service-detail-lead">Превращаем хаотичные действия в чёткий план, который приносит прибыль</p>
      </div>
      
      <!-- ПРОСТЫМИ СЛОВАМИ -->
      <div class="service-simple-block-v2">
        <div class="simple-content-wrapper">
          <div class="simple-left">
            <div class="simple-left-bg"></div>
            <div class="simple-left-overlay"></div>
            <h2>Что такое стратегический маркетинг <span class="highlight-text">простыми словами</span>?</h2>
          </div>
          <div class="simple-right">
            <p class="simple-lead">Представьте, что ваш <strong>бизнес — это корабль.</strong> Можно плыть по течению, надеясь на удачу. А можно взять в руки карту, компас и проложить точный маршрут к цели, учитывая погоду, течения и рифы.</p>
            <p><strong>Стратегический маркетинг — это ваша карта и компас.</strong> Мы изучаем рынок, ваших клиентов и конкурентов, чтобы понять: <strong>куда двигаться, как обойти препятствия и как прийти к прибыли быстрее конкурентов.</strong></p>
          </div>
        </div>
      </div>
      
      <!-- ДЛЯ КОГО ЭТО -->
      <div class="service-for-whom">
        <h2>Вам точно нужна стратегия если:</h2>
        <div class="for-whom-grid">
          <div class="for-whom-item">
            <div class="fw-icon">
              <img src="content/icon-dice.png" alt="Действуете наугад" class="fw-icon-img" />
            </div>
            <h3>Действуете наугад</h3>
            <p>Пробуете разные каналы продвижения, но не понимаете, что реально приносит результат</p>
          </div>
          <div class="for-whom-item">
            <div class="fw-icon">
              <img src="content/icon-chart.png" alt="Продажи стоят на месте" class="fw-icon-img" />
            </div>
            <h3>Продажи стоят на месте</h3>
            <p>Вкладываете деньги в рекламу, но она работает нестабильно или не окупается</p>
          </div>
          <div class="for-whom-item">
            <div class="fw-icon">
              <img src="content/icon-target.png" alt="Хотите масштабироваться" class="fw-icon-img" />
            </div>
            <h3>Хотите масштабироваться</h3>
            <p>Чувствуете, что выросли из текущей модели и готовы к рывку, но не знаете с чего начать</p>
          </div>
          <div class="for-whom-item">
            <div class="fw-icon">
              <img src="content/icon-run.png" alt="Конкуренты обходят" class="fw-icon-img" />
            </div>
            <h3>Конкуренты обходят</h3>
            <p>Видите, что другие растут быстрее, и хотите понять, в чём их секрет</p>
          </div>
        </div>
      </div>
      
      <!-- КАК ЭТО РАБОТАЕТ (в точности как на скриншоте) -->
      <div class="service-process-v4">
        <h2 class="process-v4-title">Как мы превращаем хаос в результат</h2>
        <div class="process-v4-grid">
          <div class="process-v4-col">
            <div class="process-v4-num-wrapper">
              <span class="process-v4-num">01</span>
            </div>
            <h3 class="process-v4-heading">АУДИТ И ИССЛЕДОВАНИЕ</h3>
            <p class="process-v4-text">Изучаем ваш бизнес изнутри: что уже работает, а где вы теряете деньги. Анализируем конкурентов</p>
          </div>
          <div class="process-v4-col">
            <div class="process-v4-num-wrapper">
              <span class="process-v4-num">02</span>
            </div>
            <h3 class="process-v4-heading">РАЗРАБОТКА СТРАТЕГИИ</h3>
            <p class="process-v4-text">Формулируем уникальное позиционирование. Создаём пошаговый план на 12 месяцев с KPI</p>
          </div>
          <div class="process-v4-col">
            <div class="process-v4-num-wrapper">
              <span class="process-v4-num">03</span>
            </div>
            <h3 class="process-v4-heading">ВНЕДРЕНИЕ И ТЕСТЫ</h3>
            <p class="process-v4-text">Запускаем приоритетные гипотезы. Тестируем каналы с минимальным бюджетом</p>
          </div>
          <div class="process-v4-col">
            <div class="process-v4-num-wrapper">
              <span class="process-v4-num">04</span>
            </div>
            <h3 class="process-v4-heading">МАСШТАБИРОВАНИЕ</h3>
            <p class="process-v4-text">Увеличиваем бюджеты на эффективных каналах. Корректируем курс на основе данных</p>
          </div>
        </div>
      </div>
      
      <!-- СРАВНЕНИЕ БЫЛО/СТАЛО -->
      <div class="service-compare">
        <h2 class="compare-title">Что изменится после внедрения стратегии</h2>
        <div class="compare-grid">
          <div class="compare-card">
            <h3 class="compare-subtitle">Было</h3>
            <ul class="compare-list">
              <li>Интуитивные решения «на глазок»</li>
              <li>Непонятно, на кого настраивать рекламу</li>
              <li>Бюджет тратится на всё подряд</li>
              <li>Нет понимания, что приносит прибыль</li>
              <li>Конкуренты кажутся недосягаемыми</li>
            </ul>
          </div>
          <div class="compare-card">
            <h3 class="compare-subtitle">Стало</h3>
            <ul class="compare-list">
              <li>Решения на основе данных и аналитики</li>
              <li>Точное попадание в целевую аудиторию</li>
              <li>Бюджет направлен на эффективные каналы</li>
              <li>Прозрачная отчётность по каждому рублю</li>
              <li>Чёткий план, как обойти конкурентов</li>
            </ul>
          </div>
        </div>
      </div>
      
      <!-- ЧТО ВЫ ПОЛУЧИТЕ (фоновые карточки) -->
      <div class="service-deliverables">
        <h2>Что вы получите по итогам работы</h2>
        <div class="deliverables-grid">
          <div class="deliverable-card">
            <div class="deliverable-bg" style="background-image: url('content/deliverable-1.png')"></div>
            <div class="deliverable-overlay"></div>
            <div class="deliverable-content">
              <h3>Анализ рынка и конкурентов</h3>
              <p>Полный отчёт на 30+ страниц: кто ваши конкуренты, как они привлекают клиентов и где их слабые места</p>
            </div>
          </div>
          <div class="deliverable-card">
            <div class="deliverable-bg" style="background-image: url('content/deliverable-2.png')"></div>
            <div class="deliverable-overlay"></div>
            <div class="deliverable-content">
              <h3>Портреты целевой аудитории</h3>
              <p>Детальное описание ваших клиентов: возраст, доход, боли, страхи, желания. Поймёте, с кем говорить</p>
            </div>
          </div>
          <div class="deliverable-card">
            <div class="deliverable-bg" style="background-image: url('content/deliverable-3.png')"></div>
            <div class="deliverable-overlay"></div>
            <div class="deliverable-content">
              <h3>Уникальное позиционирование</h3>
              <p>Чёткая формулировка, почему клиент должен выбрать именно вас</p>
            </div>
          </div>
          <div class="deliverable-card">
            <div class="deliverable-bg" style="background-image: url('content/deliverable-4.png')"></div>
            <div class="deliverable-overlay"></div>
            <div class="deliverable-content">
              <h3>План действий на 12 месяцев</h3>
              <p>Помесячный календарь: что делаем, какой бюджет нужен, каких результатов ждём</p>
            </div>
          </div>
          <div class="deliverable-card">
            <div class="deliverable-bg" style="background-image: url('content/deliverable-5.png')"></div>
            <div class="deliverable-overlay"></div>
            <div class="deliverable-content">
              <h3>Система KPI и отчётности</h3>
              <p>Вы будете видеть: сколько лидов пришло, по какой цене, какой канал сработал лучше</p>
            </div>
          </div>
          <div class="deliverable-card">
            <div class="deliverable-bg" style="background-image: url('content/deliverable-6.png')"></div>
            <div class="deliverable-overlay"></div>
            <div class="deliverable-content">
              <h3>Дорожная карта внедрения</h3>
              <p>Детальная инструкция: что запускать в первую неделю, что в первый месяц</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- РЕЗУЛЬТАТЫ В ЦИФРАХ -->
      <div class="service-highlights-section">
        <div class="highlights-grid">
          <div class="highlight-stat-card">
            <div class="hs-num">+180%</div>
            <div class="hs-label">средний рост выручки</div>
            <div class="hs-note">за 6 месяцев работы</div>
          </div>
          <div class="highlight-stat-card">
            <div class="hs-num">3x</div>
            <div class="hs-label">рост узнаваемости</div>
            <div class="hs-note">по данным опросов</div>
          </div>
          <div class="highlight-stat-card">
            <div class="hs-num">14 дней</div>
            <div class="hs-label">до готовой стратегии</div>
            <div class="hs-note">от брифа до презентации</div>
          </div>
        </div>
      </div>
      
      <!-- ПРИМЕР ИЗ ЖИЗНИ (в стиле отзыва с маркетплейса) -->
      <div class="service-example">
        <h2>Что говорят клиенты</h2>
        <div class="example-review-card">
          <div class="review-header">
            <div class="reviewer-avatar">АК</div>
            <div class="reviewer-info">
              <h3 class="reviewer-name">Алексей Крылов</h3>
              <p class="reviewer-title">CEO, Luxe Store</p>
            </div>
            <div class="review-rating">
              <span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span>
              <span class="rating-label">5.0</span>
            </div>
          </div>
          <div class="review-body">
            <div class="review-quote-icon">“</div>
            <p class="review-text">До работы с EIVO мы запускали рекламу интуитивно. Тратили около 500 000 ₽ в месяц, но не понимали, что именно приносит продажи. После аудита выяснилось, что 70% бюджета уходило на нецелевую аудиторию. Мы перераспределили бюджет, сфокусировались на трёх ключевых каналах и <strong>увеличили выручку на 340% за 6 месяцев</strong> при том же рекламном бюджете.</p>
          </div>
          <div class="review-footer">
            <span class="review-date">Проект завершён: декабрь 2024</span>
            <button class="review-link" onclick="showCase(0);">Читать кейс полностью</button>
          </div>
        </div>
      </div>
      
      <!-- FAQ (аккордеон) -->
      <div class="service-faq">
        <h2>Часто задаваемые вопросы</h2>
        <div class="faq-accordion">
          <div class="faq-accordion-item">
            <div class="faq-accordion-header">
              <h3 class="faq-question">Сколько времени занимает разработка стратегии?</h3>
              <span class="faq-toggle">
                <img src="content/icon-plus.png" alt="+" class="faq-toggle-icon">
              </span>
            </div>
            <div class="faq-accordion-content">
              <div class="faq-accordion-content-inner">
                <p>В среднем 14 дней с момента получения всех данных. В этот срок входит: аудит, исследование, разработка и презентация стратегии.</p>
              </div>
            </div>
          </div>
          <div class="faq-accordion-item">
            <div class="faq-accordion-header">
              <h3 class="faq-question">А если у нас уже есть отдел маркетинга?</h3>
              <span class="faq-toggle">
                <img src="content/icon-plus.png" alt="+" class="faq-toggle-icon">
              </span>
            </div>
            <div class="faq-accordion-content">
              <div class="faq-accordion-content-inner">
                <p>Отлично! Мы не заменяем ваш отдел, а даём ему чёткий вектор движения. Наша стратегия станет руководством к действию для вашей команды.</p>
              </div>
            </div>
          </div>
          <div class="faq-accordion-item">
            <div class="faq-accordion-header">
              <h3 class="faq-question">Что нужно от нас для старта?</h3>
              <span class="faq-toggle">
                <img src="content/icon-plus.png" alt="+" class="faq-toggle-icon">
              </span>
            </div>
            <div class="faq-accordion-content">
              <div class="faq-accordion-content-inner">
                <p>Доступ к текущей аналитике (Яндекс.Метрика, Google Analytics, рекламные кабинеты) и 1-2 часа вашего времени на глубинное интервью.</p>
              </div>
            </div>
          </div>
          <div class="faq-accordion-item">
            <div class="faq-accordion-header">
              <h3 class="faq-question">Какие гарантии вы даёте?</h3>
              <span class="faq-toggle">
                <img src="content/icon-plus.png" alt="+" class="faq-toggle-icon">
              </span>
            </div>
            <div class="faq-accordion-content">
              <div class="faq-accordion-content-inner">
                <p>Мы гарантируем, что стратегия будет основана на данных, а не на догадках. Результат зависит от её внедрения. Мы можем сопровождать внедрение — тогда фиксируем KPI в договоре.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- CTA -->
      <div class="service-cta">
        <div class="service-container">
          <h2>Готовы перестать гадать и начать зарабатывать по плану?</h2>
          <p>Оставьте заявку на бесплатный 30-минутный аудит вашей текущей ситуации</p>
          <button class="service-cta-btn" onclick="scrollToSection('contact'); showMain();">записаться на аудит</button>
          <p class="cta-note">Это ни к чему не обязывает. Мы просто посмотрим, что можно улучшить</p>
        </div>
      </div>
    </div>
  </div>
  `
  },
  {
    tag: 'Брендинг',
    title: 'Брендинг и айдентика',
    bg: 'url("content/branding-hero-bg.gif") center/cover no-repeat',
    content: `
  <div class="service-page-wrapper">
    <div class="service-container">
      
      <!-- ИНТРО (уникальный двухколоночный) -->
      <div class="branding-intro">
        <div class="branding-intro-left">
          <h1 class="branding-headline">Бренд — это<br>не логотип</h1>
          <p class="branding-subheadline">Это характер, голос и обещание, которое выделяет вас среди конкурентов</p>
          <div class="branding-stats-row">
            <div class="stat-item">
              <span class="stat-number">89%</span>
              <span class="stat-label">потребителей остаются лояльны брендам с близкими ценностями</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">×3</span>
              <span class="stat-label">быстрее растут компании с сильным брендом</span>
            </div>
          </div>
        </div>
        <div class="branding-intro-right">
          <div class="branding-quote-card">
            <div class="quote-author-photo">
              <img src="content/david-aaker.jpg" alt="Дэвид Аакер" />
            </div>
            <p class="branding-quote-text">«Бренд — это не просто логотип. Это обещание, которое вы даёте клиенту каждый день.»</p>
            <p class="branding-quote-author">Дэвид Аакер, гуру брендинга</p>
          </div>
        </div>
      </div>
      
      <!-- ГАЛЕРЕЯ СТИЛЕЙ -->
      <div class="styles-grid">
            <div class="style-question-text">
              <h1 class="style-question">Какой ваш стиль?</h1>
             <p>Выберите подходящий для Вас</p>
            </div>
        <div class="style-card" style="background-image: url('content/style-minimal.jpg')">
          <div class="style-overlay"></div>
          <h3>Минимализм</h3>
          <p>Чистота, ясность, премиальность</p>
        </div>
        <div class="style-card" style="background-image: url('content/style-bold.jpg')">
          <div class="style-overlay"></div>
          <h3>Смелый и яркий</h3>
          <p>Энергия, дерзость, запоминаемость</p>
        </div>
        <div class="style-card" style="background-image: url('content/style-classic.jpg')">
          <div class="style-overlay"></div>
          <h3>Элегантная классика</h3>
          <p>Наследие, доверие, статус</p>
        </div>
        <div class="style-card" style="background-image: url('content/style-playful.jpg')">
          <div class="style-overlay"></div>
          <h3>Игривый и дружелюбный</h3>
          <p>Открытость, радость, доступность</p>
        </div>
        <div class="style-card" style="background-image: url('content/style-eco.jpg')">
          <div class="style-overlay"></div>
          <h3>Эко-минимализм</h3>
        <p>Природа, гармония, осознанность</p>
        </div>
      </div>
      
      <!-- ДЛЯ КОГО ЭТО -->
      <div class="service-for-whom">
        <h2>Когда пора заняться брендингом?</h2>
        <div class="for-whom-grid">
          <div class="for-whom-item">
            <div class="fw-icon"><img src="content/icon-startup.png" alt="Стартап" class="fw-icon-img"></div>
            <h3>Вы только начинаете</h3>
            <p>Сформируйте правильное первое впечатление, чтобы сразу занять своё место на рынке</p>
          </div>
          <div class="for-whom-item">
            <div class="fw-icon"><img src="content/icon-scale.png" alt="Масштабирование" class="fw-icon-img"></div>
            <h3>Готовитесь к росту</h3>
            <p>Приводите бренд в порядок перед выходом на новые рынки или привлечением инвестиций</p>
          </div>
          <div class="for-whom-item">
            <div class="fw-icon"><img src="content/icon-tired.png" alt="Устарел" class="fw-icon-img"></div>
            <h3>Визуал устарел</h3>
            <p>Освежите образ, чтобы идти в ногу со временем и аудиторией</p>
          </div>
          <div class="for-whom-item">
            <div class="fw-icon"><img src="content/icon-different.png" alt="Копируют" class="fw-icon-img"></div>
            <h3>Вас копируют</h3>
            <p>Создайте уникальный стиль, который невозможно повторить</p>
          </div>
        </div>
      </div>
      
      <!-- ПРОЦЕСС (в виде временной шкалы) -->
      <div class="branding-timeline">
        <h2>Путь к вашему новому бренду</h2>
        <div class="timeline-vertical">
          <div class="timeline-step">
            <div class="step-marker">01</div>
            <div class="step-content">
              <h3>Анализ и стратегия</h3>
              <p>Изучаем рынок, аудиторию и конкурентов. Определяем позиционирование и ценности бренда</p>
            </div>
          </div>
          <div class="timeline-step">
            <div class="step-marker">02</div>
            <div class="step-content">
              <h3>Концепция и эскизы</h3>
              <p>Предлагаем 2-3 визуальные концепции. Вы выбираете направление, которое резонирует</p>
            </div>
          </div>
          <div class="timeline-step">
            <div class="step-marker">03</div>
            <div class="step-content">
              <h3>Детальная разработка</h3>
              <p>Создаём логотип, подбираем шрифты и цвета, рисуем фирменную графику</p>
            </div>
          </div>
          <div class="timeline-step">
            <div class="step-marker">04</div>
            <div class="step-content">
              <h3>Гайдлайн и внедрение</h3>
              <p>Формируем брендбук и помогаем внедрить новый стиль на всех носителях</p>
            </div>
          </div>
        </div>
      </div>
      
    <!-- СЛАЙДЕР ДО/ПОСЛЕ -->
        <div class="branding-compare-slider">
        <h2>Реальные примеры преображения</h2>
      <div class="slider-container">
      <div class="slider-arrow slider-prev" id="sliderPrev">
        <img src="content/arrow-icon.png" alt="←" class="slider-arrow-icon" />
      </div>
      <div class="slider-main" id="sliderSlide">
      <div class="compare-item">
        <div class="compare-images">
          <div class="before"><img src="content/case-brand-before-1.jpg" alt="До"><span>Было</span></div>
          <div class="after"><img src="content/case-brand-after-1.jpg" alt="После"><span>Стало</span></div>
        </div>
         <p class="compare-caption" id="sliderCaption">Проект для IT-стартапа: от шаблонного логотипа к запоминающейся айдентике</p>
        </div>
      </div>
      <div class="slider-arrow slider-next" id="sliderNext">
      <img src="content/arrow-icon.png" alt="→" class="slider-arrow-icon" />
      </div>
    </div>
   </div>

      <!-- ЧТО ВЫ ПОЛУЧИТЕ -->
      <div class="service-deliverables">
        <h2>Что входит в разработку</h2>
        <div class="deliverables-grid">
          <div class="deliverable-card">
            <div class="deliverable-bg" style="background-image: url('content/deliverable-brand-1.jpg')"></div>
            <div class="deliverable-overlay"></div>
            <div class="deliverable-content">
              <h3>Платформа бренда</h3>
              <p>Миссия, видение, ценности и характер вашего бренда, оформленные в стратегический документ</p>
            </div>
          </div>
          <div class="deliverable-card">
            <div class="deliverable-bg" style="background-image: url('content/deliverable-brand-2.jpg')"></div>
            <div class="deliverable-overlay"></div>
            <div class="deliverable-content">
              <h3>Логотип и знак</h3>
              <p>Основная версия, субзнак, монохромные варианты. Векторные файлы для любого использования</p>
            </div>
          </div>
          <div class="deliverable-card">
            <div class="deliverable-bg" style="background-image: url('content/deliverable-brand-3.jpg')"></div>
            <div class="deliverable-overlay"></div>
            <div class="deliverable-content">
              <h3>Фирменный стиль</h3>
              <p>Палитра, типографика, паттерны, иконки. Всё, что делает бренд узнаваемым</p>
            </div>
          </div>
          <div class="deliverable-card">
            <div class="deliverable-bg" style="background-image: url('content/deliverable-brand-4.jpg')"></div>
            <div class="deliverable-overlay"></div>
            <div class="deliverable-content">
              <h3>Брендбук</h3>
              <p>Подробное руководство с правилами использования айдентики на всех носителях</p>
            </div>
          </div>
          <div class="deliverable-card">
            <div class="deliverable-bg" style="background-image: url('content/deliverable-brand-5.jpg')"></div>
            <div class="deliverable-overlay"></div>
            <div class="deliverable-content">
              <h3>Дизайн носителей</h3>
              <p>Визитки, бланки, презентации, оформление соцсетей. Всё для старта</p>
            </div>
          </div>
          <div class="deliverable-card">
            <div class="deliverable-bg" style="background-image: url('content/deliverable-brand-6.jpg')"></div>
            <div class="deliverable-overlay"></div>
            <div class="deliverable-content">
              <h3>Рекомендации</h3>
              <p>Как использовать новый стиль в рекламе, на сайте и в коммуникациях</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- РЕЗУЛЬТАТЫ -->
      <div class="service-highlights-section">
        <div class="highlights-grid">
          <div class="highlight-stat-card">
            <div class="hs-num">+65%</div>
            <div class="hs-label">рост доверия к бренду</div>
            <div class="hs-note">по данным опросов клиентов</div>
          </div>
          <div class="highlight-stat-card">
            <div class="hs-num">30 дней</div>
            <div class="hs-label">средний срок разработки</div>
            <div class="hs-note">от брифа до гайдлайна</div>
          </div>
          <div class="highlight-stat-card">
            <div class="hs-num">∞</div>
            <div class="hs-label">правок включено</div>
            <div class="hs-note">пока не получим идеал</div>
          </div>
        </div>
      </div>
      
<!-- ОТЗЫВ -->
<div class="service-example">
  <h2>Клиенты о работе с нами</h2>
  <div class="example-review-card">
    <div class="review-header">
      <div class="reviewer-avatar">
       MK
      </div>
      <div class="reviewer-info">
        <h3 class="reviewer-name">Мария Соколова</h3>
        <p class="reviewer-title">основатель PayFlow</p>
      </div>
      <div class="review-rating">
        <span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span>
        <span class="rating-label">5.0</span>
      </div>
    </div>
    <div class="review-body">
      <div class="review-quote-icon">“</div>
      <p class="review-text">«EIVO не просто нарисовали логотип, они помогли нам понять, кто мы и зачем. Новый бренд стал фундаментом для роста. За год мы выросли в 3 раза.»</p>
    </div>
    <div class="review-footer">
      <span class="review-date">Проект завершён: 2024</span>
      <button class="review-link" onclick="showCase(3);">Читать кейс</button>
    </div>
  </div>
</div>
      
<!-- FAQ (аккордеон) -->
<div class="service-faq">
  <h2>Часто спрашивают</h2>
  <div class="faq-accordion">
    <div class="faq-accordion-item">
      <div class="faq-accordion-header">
        <h3 class="faq-question">Можно ли оставить старый логотип?</h3>
        <span class="faq-toggle">
          <img src="content/icon-plus.png" alt="+" class="faq-toggle-icon">
        </span>
      </div>
      <div class="faq-accordion-content">
        <div class="faq-accordion-content-inner">
          <p>Да, мы можем провести редизайн, сохранив узнаваемые элементы, но осовременив их.</p>
        </div>
      </div>
    </div>
    <div class="faq-accordion-item">
      <div class="faq-accordion-header">
        <h3 class="faq-question">Что делать, если у нас нет ценностей?</h3>
        <span class="faq-toggle">
          <img src="content/icon-plus.png" alt="+" class="faq-toggle-icon">
        </span>
      </div>
      <div class="faq-accordion-content">
        <div class="faq-accordion-content-inner">
          <p>Мы поможем их сформулировать. Проведём стратегическую сессию и выявим ДНК вашей компании.</p>
        </div>
      </div>
    </div>
    <div class="faq-accordion-item">
      <div class="faq-accordion-header">
        <h3 class="faq-question">Как долго действует брендбук?</h3>
        <span class="faq-toggle">
          <img src="content/icon-plus.png" alt="+" class="faq-toggle-icon">
        </span>
      </div>
      <div class="faq-accordion-content">
        <div class="faq-accordion-content-inner">
          <p>Хороший брендбук актуален 3-5 лет. Потом мы рекомендуем провести аудит и обновить стиль.</p>
        </div>
      </div>
    </div>
    <div class="faq-accordion-item">
      <div class="faq-accordion-header">
        <h3 class="faq-question">Вы работаете с регионами?</h3>
        <span class="faq-toggle">
          <img src="content/icon-plus.png" alt="+" class="faq-toggle-icon">
        </span>
      </div>
      <div class="faq-accordion-content">
        <div class="faq-accordion-content-inner">
          <p>Да, мы работаем онлайн по всей России и миру. Качество от этого не страдает.</p>
        </div>
      </div>
    </div>
  </div>
</div>
    
    <!-- CTA -->
    <div class="service-cta branding-cta">
      <div class="service-container">
        <h2>Создадим бренд, который влюбляет в себя с первого взгляда</h2>
        <p>Оставьте заявку — проведём бесплатный аудит вашего текущего визуала и дадим рекомендации</p>
        <button class="service-cta-btn" onclick="scrollToSection('contact'); showMain();">обсудить проект</button>
        <p class="cta-note">Это бесплатно и ни к чему не обязывает</p>
      </div>
    </div>
  </div>
  `
  },
  {
    tag: 'Соцсети',
    title: 'SMM и контент',
    bg: 'url("content/smm-hero-bg.gif") center/cover no-repeat',
    content: `<div class="service-page-wrapper smm-page">
    <div class="service-container">
      <div class="service-detail-intro">
        <p class="service-detail-lead">Превращаем соцсети в канал продаж: стратегия, контент и реклама, которые растят аудиторию и приносят заявки</p>
      </div>
      <div class="smm-intro">
        <div class="smm-intro-left">
          <h2 class="smm-headline">Соцсети — это не<br><span>лента ради ленты</span></h2>
          <p class="smm-subheadline">Каждый пост, сторис и рилс работают на узнаваемость, доверие и конверсию. Мы выстраиваем систему, а не хаотичный постинг.</p>
          <div class="smm-stats-row">
            <div class="smm-stat-item"><span class="smm-stat-num">78%</span><span class="smm-stat-label">покупателей принимают решение после контента в соцсетях</span></div>
            <div class="smm-stat-item"><span class="smm-stat-num">×8</span><span class="smm-stat-label">средний рост вовлечённости у наших клиентов</span></div>
          </div>
        </div>
        <div class="smm-intro-right">
          <div class="smm-feed-card">
            <div class="smm-feed-header">
              <div class="smm-feed-avatar">G</div>
              <div class="smm-feed-meta"><strong>grano_restaurant</strong><span>Москва · Итальянская кухня</span></div>
            </div>
            <div class="smm-feed-image" style="background-image: url('content/case-3.jpg')"></div>
            <div class="smm-feed-actions"><span>♥</span><span>💬</span><span>↗</span></div>
            <p class="smm-feed-caption"><strong>grano_restaurant</strong> Ужин, который хочется пересматривать. Бронируйте стол по ссылке в профиле →</p>
            <div class="smm-feed-metrics"><span><b>12.4k</b> лайков</span><span><b>+847</b> подписчиков за неделю</span></div>
          </div>
        </div>
      </div>
      <div class="smm-platforms">
        <h2>Где мы ведём ваш бренд</h2>
        <p class="smm-section-sub">Подбираем площадки под аудиторию и цели — не распыляемся на всё подряд</p>
        <div class="platforms-grid">
          <div class="platform-card platform-ig"><div class="platform-icon"><img src="content/platform-ig.png" alt="Instagram" /></div><h3>Instagram</h3><p>Рилс, сторис, визуал и таргет на охват и бронирования</p></div>
          <div class="platform-card platform-tg"><div class="platform-icon"><img src="content/platform-tg.png" alt="Telegram" /></div><h3>Telegram</h3><p>Каналы, чаты и рассылки для лояльной аудитории</p></div>
          <div class="platform-card platform-vk"><div class="platform-icon"><img src="content/platform-vk.png" alt="ВКонтакте" /></div><h3>ВКонтакте</h3><p>Комьюнити, клипы и реклама для широкого охвата в РФ</p></div>
          <div class="platform-card platform-yt"><div class="platform-icon"><img src="content/platform-yt.png" alt="YouTube" /></div><h3>YouTube</h3><p>Длинный контент, экспертность и SEO внутри площадки</p></div>
          <div class="platform-card platform-tt"><div class="platform-icon"><img src="content/platform-tt.png" alt="TikTok" /></div><h3>TikTok</h3><p>Виральные форматы и быстрый рост узнаваемости</p></div>
          <div class="platform-card platform-li"><div class="platform-icon"><img src="content/platform-li.png" alt="LinkedIn" /></div><h3>LinkedIn</h3><p>B2B-контент, лидогенерация и личный бренд экспертов</p></div>
        </div>
      </div>
      <div class="service-simple-block-v2 smm-simple-block">
        <div class="simple-content-wrapper">
          <div class="simple-left">
            <div class="simple-left-bg smm-simple-bg"></div>
            <div class="simple-left-overlay"></div>
            <h2>Что такое SMM <span class="highlight-text">простыми словами</span>?</h2>
          </div>
          <div class="simple-right">
            <p class="simple-lead">Представьте <strong>ваш бренд на вечеринке.</strong> Можно стоять в углу и ждать, пока к вам подойдут. А можно рассказывать истории, которые запоминаются.</p>
            <p><strong>SMM — это ваш голос в соцсетях.</strong> Мы разрабатываем, что говорить, кому и как часто, создаём визуал и запускаем рекламу, чтобы подписчики становились клиентами.</p>
          </div>
        </div>
      </div>
      <div class="smm-formats">
        <h2>Форматы контента, которые мы делаем</h2>
        <div class="formats-grid">
          <div class="format-chip"><span class="format-icon"><img src="content/format-photo.png" alt="Фото и карусели" /></span><div><h4>Фото и карусели</h4><p>Продукт, интерьер, команда</p></div></div>
          <div class="format-chip"><span class="format-icon"><img src="content/format-reels.png" alt="Reels и Shorts" /></span><div><h4>Reels и Shorts</h4><p>Видео с хуком в первые 2 секунды</p></div></div>
          <div class="format-chip"><span class="format-icon"><img src="content/format-stories.png" alt="Stories" /></span><div><h4>Stories</h4><p>Опросы, акции и прямые эфиры</p></div></div>
          <div class="format-chip"><span class="format-icon"><img src="content/format-text.png" alt="Тексты" /></span><div><h4>Тексты</h4><p>Подписи, которые читают до конца</p></div></div>
          <div class="format-chip"><span class="format-icon"><img src="content/format-target.png" alt="Таргет" /></span><div><h4>Таргет</h4><p>Реклама на охват и конверсии</p></div></div>
          <div class="format-chip"><span class="format-icon"><img src="content/format-collab.png" alt="Коллаборации" /></span><div><h4>Коллаборации</h4><p>Блогеры и совместные эфиры</p></div></div>
        </div>
      </div>
      <div class="service-for-whom">
        <h2>SMM нужен вам, если:</h2>
        <div class="for-whom-grid">
          <div class="for-whom-item"><div class="fw-icon"><img src="content/icon-chart.png" alt="" class="fw-icon-img"></div><h3>Аккаунт «мёртвый»</h3><p>Публикуете редко, охваты падают</p></div>
          <div class="for-whom-item"><div class="fw-icon"><img src="content/icon-dice.png" alt="" class="fw-icon-img"></div><h3>Нет системы</h3><p>Контент без рубрик и линии бренда</p></div>
          <div class="for-whom-item"><div class="fw-icon"><img src="content/icon-target.png" alt="" class="fw-icon-img"></div><h3>Нужны продажи</h3><p>Заявки и бронирования из соцсетей</p></div>
          <div class="for-whom-item"><div class="fw-icon"><img src="content/icon-run.png" alt="" class="fw-icon-img"></div><h3>Конкуренты впереди</h3><p>У соседей активнее лента и ER</p></div>
        </div>
      </div>
      <div class="service-process-v4 smm-process">
        <h2 class="process-v4-title">Как мы ведём ваши соцсети</h2>
        <div class="process-v4-grid">
          <div class="process-v4-col"><div class="process-v4-num-wrapper"><span class="process-v4-num">01</span></div><h3 class="process-v4-heading">АУДИТ И СТРАТЕГИЯ</h3><p class="process-v4-text">Разбираем аккаунты, конкурентов и ЦА. Формируем tone of voice</p></div>
          <div class="process-v4-col"><div class="process-v4-num-wrapper"><span class="process-v4-num">02</span></div><h3 class="process-v4-heading">КОНТЕНТ-ПЛАН</h3><p class="process-v4-text">Календарь на месяц: посты, сторис, рилс и реклама</p></div>
          <div class="process-v4-col"><div class="process-v4-num-wrapper"><span class="process-v4-num">03</span></div><h3 class="process-v4-heading">ПРОИЗВОДСТВО</h3><p class="process-v4-text">Съёмка, монтаж, тексты, публикации и модерация</p></div>
          <div class="process-v4-col"><div class="process-v4-num-wrapper"><span class="process-v4-num">04</span></div><h3 class="process-v4-heading">РЕКЛАМА И РОСТ</h3><p class="process-v4-text">Таргет, тесты креативов и масштабирование</p></div>
        </div>
      </div>
      <div class="service-compare">
        <h2 class="compare-title">Что меняется после работы с EIVO</h2>
        <div class="compare-grid">
          <div class="compare-card"><h3 class="compare-subtitle">Было</h3><ul class="compare-list"><li>Случайные посты без стиля</li><li>Охваты падают, ER ниже 1%</li><li>Нет связи контента и продаж</li><li>Реклама без гипотез</li><li>Нет отчётности</li></ul></div>
          <div class="compare-card"><h3 class="compare-subtitle">Стало</h3><ul class="compare-list"><li>Узнаваемый визуал и голос</li><li>Рост подписчиков и ER</li><li>Контент ведёт к заявкам</li><li>Таргет с оптимизацией</li><li>Ежемесячный отчёт KPI</li></ul></div>
        </div>
      </div>
      <div class="service-deliverables">
        <h2>Что входит в ведение</h2>
        <div class="deliverables-grid">
          <div class="deliverable-card"><div class="deliverable-bg" style="background-image: url('content/deliverable-1.png')"></div><div class="deliverable-overlay"></div><div class="deliverable-content"><h3>Контент-стратегия</h3><p>Рубрикатор, tone of voice и KPI на 3 месяца</p></div></div>
          <div class="deliverable-card"><div class="deliverable-bg" style="background-image: url('content/deliverable-2.png')"></div><div class="deliverable-overlay"></div><div class="deliverable-content"><h3>Контент-план</h3><p>Календарь публикаций с темами и дедлайнами</p></div></div>
          <div class="deliverable-card"><div class="deliverable-bg" style="background-image: url('content/deliverable-3.png')"></div><div class="deliverable-overlay"></div><div class="deliverable-content"><h3>Производство</h3><p>Фото, видео и дизайн постов под ключ</p></div></div>
          <div class="deliverable-card"><div class="deliverable-bg" style="background-image: url('content/deliverable-4.png')"></div><div class="deliverable-overlay"></div><div class="deliverable-content"><h3>Ведение аккаунтов</h3><p>Публикации, модерация и Direct</p></div></div>
          <div class="deliverable-card"><div class="deliverable-bg" style="background-image: url('content/deliverable-5.png')"></div><div class="deliverable-overlay"></div><div class="deliverable-content"><h3>Таргет</h3><p>Настройка, креативы и A/B-тесты</p></div></div>
          <div class="deliverable-card"><div class="deliverable-bg" style="background-image: url('content/deliverable-6.png')"></div><div class="deliverable-overlay"></div><div class="deliverable-content"><h3>Аналитика</h3><p>Охваты, ER и стоимость лида в дашборде</p></div></div>
        </div>
      </div>
      <div class="service-highlights-section">
        <div class="highlights-grid">
          <div class="highlight-stat-card"><div class="hs-num">×8</div><div class="hs-label">рост вовлечённости</div><div class="hs-note">за первые 3 месяца</div></div>
          <div class="highlight-stat-card"><div class="hs-num">+50k</div><div class="hs-label">подписчиков</div><div class="hs-note">средний прирост</div></div>
          <div class="highlight-stat-card"><div class="hs-num">4.2%</div><div class="hs-label">средний ER</div><div class="hs-note">при отрасли 1–2%</div></div>
        </div>
      </div>
      <div class="service-example">
        <h2>Результат на практике</h2>
        <div class="example-review-card">
          <div class="review-header">
            <div class="reviewer-avatar">ДП</div>
            <div class="reviewer-info"><h3 class="reviewer-name">Дмитрий Петров</h3><p class="reviewer-title">Основатель, Grano</p></div>
            <div class="review-rating"><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="rating-label">5.0</span></div>
          </div>
          <div class="review-body"><div class="review-quote-icon">"</div><p class="review-text">Наш Instagram вырос с 5 000 до <strong>100 000 подписчиков за 3 месяца</strong>. EIVO выстроили визуал и рубрики — контент стал продавать бронирования.</p></div>
          <div class="review-footer"><span class="review-date">Проект завершён: 2024</span><button class="review-link" onclick="showCase(2);">Читать кейс Grano</button></div>
        </div>
      </div>
      <div class="service-faq">
        <h2>Часто спрашивают про SMM</h2>
        <div class="faq-accordion">
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Сколько постов в месяц?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>От 12 постов и 20 сторис до ежедневного контента — фиксируем в плане до старта.</p></div></div></div>
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Нужно ли нам снимать?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Не обязательно — организуем съёмку сами или работаем с вашими материалами.</p></div></div></div>
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Когда первые результаты?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Охваты — через 2–4 недели, рост заявок — с 2–3 месяца.</p></div></div></div>
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Бюджет на рекламу входит?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Нет, таргет оплачивается отдельно в кабинет. Помогаем тратить эффективно.</p></div></div></div>
        </div>
      </div>
      <div class="service-cta smm-cta">
        <div class="service-container">
          <h2>Готовы превратить соцсети в канал продаж?</h2>
          <p>Оставьте заявку — проведём бесплатный аудит аккаунтов</p>
          <button class="service-cta-btn" onclick="scrollToSection('contact'); showMain();">получить аудит соцсетей</button>
          <p class="cta-note">Разберём 2–3 точки роста за 30 минут — без обязательств</p>
        </div>
      </div>
    </div>
  </div>`
  },
  {
    tag: 'SEO и реклама',
    title: 'SEO и контекстная реклама',
    bg: 'url("content/seo-hero-bg.gif") center/cover no-repeat',
    content: `<div class="service-page-wrapper seo-page">
    <div class="service-container">
      <div class="service-detail-intro">
        <p class="service-detail-lead">Выводим сайт в поиск и запускаем рекламу так, чтобы трафик превращался в заявки, звонки и продажи.</p>
      </div>

      <div class="seo-intro">
        <div class="seo-intro-left">
          <div class="seo-kicker">Поиск · реклама · заявки</div>
          <h2 class="seo-headline">Помогаем клиентам найти вас раньше конкурентов</h2>
          <p class="seo-subheadline">SEO усиливает сайт в поиске, контекст быстро приводит горячий спрос, а аналитика показывает, какие запросы превращаются в заявки.</p>
          <div class="seo-intro-points">
            <span>Рост позиций</span>
            <span>Чистая семантика</span>
            <span>Контроль CPL</span>
          </div>
          <div class="seo-stats-row">
            <div class="seo-stat-item"><span class="seo-stat-num">+220%</span><span class="seo-stat-label">рост органического трафика после системной SEO-работы</span></div>
            <div class="seo-stat-item"><span class="seo-stat-num">-40%</span><span class="seo-stat-label">снижение цены клика за счёт чистки кампаний</span></div>
          </div>
        </div>
        <div class="seo-intro-right">
          <div class="seo-dashboard-card">
            <div class="seo-dashboard-top">
              <div>
                <span>Поисковая видимость</span>
                <strong>Динамика роста за 90 дней</strong>
              </div>
              <em>+24%</em>
            </div>
            <div class="seo-dashboard-main">
              <div>
                <p>Органический трафик</p>
                <b>18 400</b>
              </div>
              <span>за последние 90 дней</span>
            </div>
            <div class="seo-graph">
              <svg viewBox="0 0 420 170" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="seoLineGradient" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stop-color="#F0A090" />
                    <stop offset="100%" stop-color="#C45840" />
                  </linearGradient>
                  <linearGradient id="seoAreaGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stop-color="#F0A090" stop-opacity="0.32" />
                    <stop offset="100%" stop-color="#F0A090" stop-opacity="0" />
                  </linearGradient>
                </defs>
                <path class="seo-graph-area" d="M0 130 C55 118 70 96 118 104 C162 112 178 74 222 82 C268 90 292 46 336 52 C372 56 390 30 420 24 L420 170 L0 170 Z"></path>
                <path class="seo-graph-line" d="M0 130 C55 118 70 96 118 104 C162 112 178 74 222 82 C268 90 292 46 336 52 C372 56 390 30 420 24"></path>
                <circle cx="420" cy="24" r="6"></circle>
              </svg>
            </div>
            <div class="seo-dashboard-grid">
              <div><span>ТОП-3</span><b>200+</b><small>запросов</small></div>
              <div><span>CR</span><b>3.8%</b><small>конверсия</small></div>
              <div><span>CPC</span><b>62 ₽</b><small>цена клика</small></div>
            </div>
          </div>
        </div>
      </div>

      <div class="seo-channels">
        <h2>Два канала, одна система роста</h2>
        <div class="seo-channels-grid">
          <div class="seo-channel-card">
            <div class="seo-channel-num">01</div>
            <h3>SEO-продвижение</h3>
            <p>Техническая оптимизация, семантика, контент и ссылочная стратегия для стабильного органического трафика.</p>
            <ul><li>Аудит сайта</li><li>Семантическое ядро</li><li>Контент-план</li><li>Рост позиций</li></ul>
          </div>
          <div class="seo-channel-card seo-channel-card-dark">
            <div class="seo-channel-num">02</div>
            <h3>Контекстная реклама</h3>
            <p>Яндекс Директ и Google Ads: запускаем кампании, тестируем объявления и снижаем стоимость заявки.</p>
            <ul><li>Структура кампаний</li><li>Минус-слова</li><li>A/B-тесты</li><li>Оптимизация ставок</li></ul>
          </div>
        </div>
      </div>

      <div class="service-simple-block-v2 seo-simple-block">
        <div class="simple-content-wrapper">
          <div class="simple-left">
            <div class="simple-left-bg seo-simple-bg"></div>
            <div class="simple-left-overlay"></div>
            <h2>Что такое SEO и контекст <span class="highlight-text">простыми словами</span>?</h2>
          </div>
          <div class="simple-right">
            <p class="simple-lead">Представьте, что поисковик — это торговый центр. SEO помогает вашему магазину занять хорошее место на главной аллее, а контекстная реклама сразу ставит яркую вывеску перед нужными покупателями.</p>
            <p><strong>Мы делаем оба канала управляемыми.</strong> Сначала находим спрос, затем приводим людей на правильные страницы и измеряем, сколько заявок приносит каждый рубль.</p>
          </div>
        </div>
      </div>

      <div class="service-for-whom">
        <h2>Эта услуга нужна, если:</h2>
        <div class="for-whom-grid">
          <div class="for-whom-item"><div class="fw-icon"><img src="content/seo-for-search.png" alt="" class="fw-icon-img"></div><h3>Вас не находят</h3><p>Сайт есть, но по важным запросам он ниже конкурентов</p></div>
          <div class="for-whom-item"><div class="fw-icon"><img src="content/seo-for-expensive-ads1.png" alt="" class="fw-icon-img"></div><h3>Реклама дорогая</h3><p>Клики есть, а заявок мало или они слишком дорогие</p></div>
          <div class="for-whom-item"><div class="fw-icon"><img src="content/seo-for-analytics1.png" alt="" class="fw-icon-img"></div><h3>Нет аналитики</h3><p>Непонятно, какие запросы и кампании приносят продажи</p></div>
          <div class="for-whom-item"><div class="fw-icon"><img src="content/seo-for-leads.png" alt="" class="fw-icon-img"></div><h3>Нужны лиды</h3><p>Хотите стабильный поток заявок из поиска и рекламы</p></div>
        </div>
      </div>

      <div class="service-process-v4 seo-process">
        <h2 class="process-v4-title">Как мы приводим целевой трафик</h2>
        <div class="process-v4-grid">
          <div class="process-v4-col"><div class="process-v4-num-wrapper"><span class="process-v4-num">01</span></div><h3 class="process-v4-heading">АУДИТ</h3><p class="process-v4-text">Проверяем сайт, аналитику, рекламные кабинеты и позиции конкурентов</p></div>
          <div class="process-v4-col"><div class="process-v4-num-wrapper"><span class="process-v4-num">02</span></div><h3 class="process-v4-heading">СЕМАНТИКА</h3><p class="process-v4-text">Собираем запросы, группируем спрос и строим структуру страниц</p></div>
          <div class="process-v4-col"><div class="process-v4-num-wrapper"><span class="process-v4-num">03</span></div><h3 class="process-v4-heading">ЗАПУСК</h3><p class="process-v4-text">Оптимизируем сайт, пишем контент, запускаем рекламные кампании</p></div>
          <div class="process-v4-col"><div class="process-v4-num-wrapper"><span class="process-v4-num">04</span></div><h3 class="process-v4-heading">ОПТИМИЗАЦИЯ</h3><p class="process-v4-text">Улучшаем позиции, ставки, объявления и конверсию посадочных страниц</p></div>
        </div>
      </div>

      <div class="service-compare seo-compare">
        <h2 class="compare-title">Что меняется после системного продвижения</h2>
        <div class="seo-before-after">
          <div class="seo-ba-card seo-ba-before">
            <div class="seo-ba-top"><span>01</span><h3>Было</h3></div>
            <p>Маркетинг работает, но не показывает понятной экономики.</p>
            <ul>
              <li>Сайт не виден по коммерческим запросам</li>
              <li>Реклама ведёт на неподготовленные страницы</li>
              <li>Нет минус-слов и чистой структуры кампаний</li>
              <li>Бюджет расходуется без понятной экономики</li>
              <li>Отчёты показывают клики, а не прибыль</li>
            </ul>
          </div>
          <div class="seo-ba-card seo-ba-after">
            <div class="seo-ba-top"><span>02</span><h3>Стало</h3></div>
            <p>Каналы связаны в систему, где видно, что приводит заявки.</p>
            <ul>
              <li>Приоритетные запросы растут в ТОП</li>
              <li>Посадочные страницы отвечают на спрос</li>
              <li>Кампании разделены по намерениям аудитории</li>
              <li>Ставки и бюджет управляются по CPL и ROI</li>
              <li>В отчёте видно, какие каналы дают заявки</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="service-deliverables">
        <h2>Что входит в работу</h2>
        <div class="deliverables-grid">
          <div class="deliverable-card"><div class="deliverable-bg" style="background-image: url('content/deliverable-1.png')"></div><div class="deliverable-overlay"></div><div class="deliverable-content"><h3>Технический аудит</h3><p>Ошибки индексации, скорость, мета-теги, структура и рекомендации для разработчиков</p></div></div>
          <div class="deliverable-card"><div class="deliverable-bg" style="background-image: url('content/deliverable-2.png')"></div><div class="deliverable-overlay"></div><div class="deliverable-content"><h3>Семантическое ядро</h3><p>Кластеры запросов по продуктам, регионам и этапам принятия решения</p></div></div>
          <div class="deliverable-card"><div class="deliverable-bg" style="background-image: url('content/deliverable-3.png')"></div><div class="deliverable-overlay"></div><div class="deliverable-content"><h3>Контент-план</h3><p>Темы страниц и статей, которые закрывают спрос и усиливают экспертность</p></div></div>
          <div class="deliverable-card"><div class="deliverable-bg" style="background-image: url('content/deliverable-4.png')"></div><div class="deliverable-overlay"></div><div class="deliverable-content"><h3>Настройка рекламы</h3><p>Кампании, объявления, расширения, минус-слова и цели аналитики</p></div></div>
          <div class="deliverable-card"><div class="deliverable-bg" style="background-image: url('content/deliverable-5.png')"></div><div class="deliverable-overlay"></div><div class="deliverable-content"><h3>Сквозная отчётность</h3><p>Позиции, клики, лиды, цена заявки и рекомендации на следующий месяц</p></div></div>
          <div class="deliverable-card"><div class="deliverable-bg" style="background-image: url('content/deliverable-6.png')"></div><div class="deliverable-overlay"></div><div class="deliverable-content"><h3>Оптимизация CRO</h3><p>Улучшаем формы, офферы и страницы, чтобы трафик чаще оставлял заявку</p></div></div>
        </div>
      </div>

      <div class="service-highlights-section">
        <div class="highlights-grid">
          <div class="highlight-stat-card"><div class="hs-num">ТОП-3</div><div class="hs-label">по 200+ запросам</div><div class="hs-note">для проектов в недвижимости и услугах</div></div>
          <div class="highlight-stat-card"><div class="hs-num">-40%</div><div class="hs-label">стоимость клика</div><div class="hs-note">после чистки и переразметки кампаний</div></div>
          <div class="highlight-stat-card"><div class="hs-num">+220%</div><div class="hs-label">органический трафик</div><div class="hs-note">при регулярной SEO-работе</div></div>
        </div>
      </div>

      <div class="service-example">
        <h2>Результат на практике</h2>
        <div class="example-review-card">
          <div class="review-header">
            <div class="reviewer-avatar">BP</div>
            <div class="reviewer-info"><h3 class="reviewer-name">BuildPrime</h3><p class="reviewer-title">Девелоперская компания</p></div>
            <div class="review-rating"><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="rating-label">5.0</span></div>
          </div>
          <div class="review-body"><div class="review-quote-icon">"</div><p class="review-text">Мы пришли почти без органического трафика. Команда EIVO собрала семантику, переработала структуру сайта и запустила контекст. Через 8 месяцев получили <strong>ТОП-3 по 200+ запросам</strong> и стабильные обращения по объектам.</p></div>
          <div class="review-footer"><span class="review-date">Проект завершён: 2024</span><button class="review-link" onclick="showCase(4);">Читать кейс BuildPrime</button></div>
        </div>
      </div>

      <div class="service-faq">
        <h2>Часто спрашивают про SEO и рекламу</h2>
        <div class="faq-accordion">
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Когда SEO даст первые результаты?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Первые изменения по позициям обычно видны через 1-2 месяца, устойчивый рост трафика — через 3-6 месяцев. Контекстная реклама начинает давать данные сразу после запуска.</p></div></div></div>
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Можно ли продвигаться только рекламой?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Можно, если нужен быстрый поток заявок. Но SEO снижает зависимость от платного трафика, поэтому в долгую связка работает эффективнее.</p></div></div></div>
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Какой рекламный бюджет нужен?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Зависит от ниши, региона и конкуренции. После аудита мы считаем прогноз по кликам, заявкам и минимальному бюджету для теста.</p></div></div></div>
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Вы работаете с Яндексом и Google?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Да, настраиваем SEO и рекламу под Яндекс, Google и локальные особенности рынка. Также подключаем Метрику, GA и цели.</p></div></div></div>
        </div>
      </div>

      <div class="service-cta seo-cta">
        <div class="service-container">
          <h2>Хотите понять, где теряете поисковый трафик?</h2>
          <p>Оставьте заявку — проведём бесплатный экспресс-аудит сайта и рекламных кампаний</p>
          <button class="service-cta-btn" onclick="scrollToSection('contact'); showMain();">получить аудит SEO и рекламы</button>
          <p class="cta-note">Покажем 3-5 точек роста без обязательств</p>
        </div>
      </div>
    </div>
  </div>`
  },
  {
    tag: 'Разработка',
    title: 'Веб-разработка',
    bg: 'url("content/web-hero-bg.gif") center/cover no-repeat',
    content: `<div class="service-page-wrapper web-page">
    <div class="service-container">
      <div class="service-detail-intro">
        <p class="service-detail-lead">Проектируем и запускаем сайты, которые выглядят современно, быстро загружаются и помогают продавать.</p>
      </div>

      <div class="web-intro">
        <div class="web-intro-left">
          <div class="web-kicker">UX · UI · Development</div>
          <h2 class="web-headline">Сайт как сильная точка роста, а не просто красивая витрина</h2>
          <p class="web-subheadline">Мы соединяем дизайн, структуру, тексты, аналитику и разработку в один понятный продукт. Пользователь быстрее понимает ценность, а бизнес получает больше заявок.</p>
          <div class="web-intro-points">
            <span>Прототип за 5 дней</span>
            <span>Адаптив под все экраны</span>
            <span>Интеграции с CRM</span>
          </div>
        </div>
        <div class="web-intro-right">
          <div class="web-browser-card">
            <div class="web-browser-top"><span></span><span></span><span></span><strong>eivo.site/project</strong></div>
            <div class="web-browser-hero">
              <div><b>+85%</b><span>рост конверсии</span></div>
              <p>Лендинг с понятной структурой, быстрым оффером и заявкой в 2 клика.</p>
            </div>
            <div class="web-browser-grid">
              <i></i><i></i><i></i><i></i>
            </div>
          </div>
        </div>
      </div>

      <div class="web-products">
        <h2>Какие сайты мы создаём</h2>
        <div class="web-products-grid">
          <div class="web-product-card"><span>01</span><h3>Лендинги</h3><p>Для рекламы, запусков, отдельных продуктов и быстрых гипотез.</p></div>
          <div class="web-product-card"><span>02</span><h3>Корпоративные сайты</h3><p>Структура компании, услуги, кейсы, команда и формы заявок.</p></div>
          <div class="web-product-card"><span>03</span><h3>Интернет-магазины</h3><p>Каталог, корзина, оплата, фильтры и интеграции с учётом продаж.</p></div>
          <div class="web-product-card"><span>04</span><h3>Веб-сервисы</h3><p>Личные кабинеты, интерфейсы, формы, дашборды и автоматизация.</p></div>
        </div>
      </div>

      <div class="service-simple-block-v2 web-simple-block">
        <div class="simple-content-wrapper">
          <div class="simple-left">
            <div class="simple-left-bg web-simple-bg"></div>
            <div class="simple-left-overlay"></div>
            <h2>Что такое хороший сайт <span class="highlight-text">простыми словами</span>?</h2>
          </div>
          <div class="simple-right">
            <p class="simple-lead">Хороший сайт — это не набор красивых блоков. Это маршрут, по которому пользователь проходит от первого интереса до заявки без лишних вопросов.</p>
            <p><strong>Мы проектируем этот маршрут.</strong> Убираем хаос, показываем сильные аргументы, делаем понятные действия и подключаем аналитику, чтобы видеть результат.</p>
          </div>
        </div>
      </div>

      <div class="service-for-whom">
        <h2>Вам нужен новый сайт, если:</h2>
        <div class="for-whom-grid">
          <div class="for-whom-item"><div class="fw-icon"><img src="content/icon-tired.png" alt="" class="fw-icon-img"></div><h3>Сайт устарел</h3><p>Визуал, структура и тексты больше не отражают уровень компании</p></div>
          <div class="for-whom-item"><div class="fw-icon"><img src="content/icon-cross.png" alt="" class="fw-icon-img"></div><h3>Нет заявок</h3><p>Трафик есть, но форма не отправляется и пользователи уходят</p></div>
          <div class="for-whom-item"><div class="fw-icon"><img src="content/icon-launch.png" alt="" class="fw-icon-img"></div><h3>Нужен запуск</h3><p>Готовите продукт, рекламу или выход на новый рынок</p></div>
          <div class="for-whom-item"><div class="fw-icon"><img src="content/icon-scale.png" alt="" class="fw-icon-img"></div><h3>Пора масштабироваться</h3><p>Нужна платформа, которую легко развивать после релиза</p></div>
        </div>
      </div>

      <div class="service-process-v4 web-process">
        <h2 class="process-v4-title">Как мы запускаем сайт</h2>
        <div class="process-v4-grid">
          <div class="process-v4-col"><div class="process-v4-num-wrapper"><span class="process-v4-num">01</span></div><h3 class="process-v4-heading">СМЫСЛЫ И СТРУКТУРА</h3><p class="process-v4-text">Разбираем аудиторию, оффер, конкурентов и собираем карту страниц</p></div>
          <div class="process-v4-col"><div class="process-v4-num-wrapper"><span class="process-v4-num">02</span></div><h3 class="process-v4-heading">UX/UI ДИЗАЙН</h3><p class="process-v4-text">Проектируем прототип, визуальную систему и состояния интерфейса</p></div>
          <div class="process-v4-col"><div class="process-v4-num-wrapper"><span class="process-v4-num">03</span></div><h3 class="process-v4-heading">РАЗРАБОТКА</h3><p class="process-v4-text">Верстаем адаптивно, подключаем CMS, CRM, формы и аналитику</p></div>
          <div class="process-v4-col"><div class="process-v4-num-wrapper"><span class="process-v4-num">04</span></div><h3 class="process-v4-heading">ЗАПУСК И РОСТ</h3><p class="process-v4-text">Тестируем, публикуем, смотрим метрики и улучшаем конверсию</p></div>
        </div>
      </div>

      <div class="web-stack">
        <h2>Что получает бизнес</h2>
        <div class="web-roadmap">
          <div class="web-roadmap-item"><b>01</b><div><h3>Дизайн-система</h3><p>Единый стиль блоков, кнопок, форм и адаптивных состояний.</p></div></div>
          <div class="web-roadmap-item"><b>02</b><div><h3>Быстрая загрузка</h3><p>Оптимизация изображений, чистая структура и контроль скорости.</p></div></div>
          <div class="web-roadmap-item"><b>03</b><div><h3>Админка и контент</h3><p>Вы сможете менять тексты, кейсы, услуги и страницы без разработчика.</p></div></div>
          <div class="web-roadmap-item"><b>04</b><div><h3>Интеграции</h3><p>CRM, формы, почта, мессенджеры, пиксели и события аналитики.</p></div></div>
        </div>
      </div>

      <div class="service-highlights-section web-highlights">
        <div class="highlights-grid">
          <div class="highlight-stat-card"><div class="hs-num">+85%</div><div class="hs-label">рост конверсии</div><div class="hs-note">после редизайна ключевых страниц</div></div>
          <div class="highlight-stat-card"><div class="hs-num">0.8с</div><div class="hs-label">до первого экрана</div><div class="hs-note">при оптимизации загрузки</div></div>
          <div class="highlight-stat-card"><div class="hs-num">30 дней</div><div class="hs-label">до запуска</div><div class="hs-note">для лендинга или промо-сайта</div></div>
        </div>
      </div>

      <div class="service-faq">
        <h2>Часто спрашивают про разработку</h2>
        <div class="faq-accordion">
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Вы делаете только дизайн или сайт под ключ?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Можем сделать отдельный UX/UI дизайн, но чаще берём проект под ключ: структура, тексты, дизайн, разработка, интеграции и запуск.</p></div></div></div>
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">На какой платформе будет сайт?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Выбираем под задачу: статичный лендинг, CMS, интернет-магазин или кастомная разработка. Главное — чтобы решение было удобно поддерживать.</p></div></div></div>
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Можно ли подключить CRM?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Да. Подключаем формы, CRM, почтовые уведомления, аналитику и рекламные пиксели, чтобы заявки не терялись.</p></div></div></div>
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Что будет после запуска?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Передаём доступы, инструкцию и можем сопровождать сайт: добавлять страницы, улучшать конверсию и поддерживать техническую часть.</p></div></div></div>
        </div>
      </div>

      <div class="service-cta web-cta">
        <div class="service-container">
          <h2>Соберём сайт, который работает на заявки</h2>
          <p>Оставьте заявку — покажем, что можно улучшить в структуре, дизайне и конверсии</p>
          <button class="service-cta-btn" onclick="scrollToSection('contact'); showMain();">обсудить сайт</button>
          <p class="cta-note">Экспресс-разбор текущего сайта или идеи — бесплатно</p>
        </div>
      </div>
    </div>
  </div>`
  },
  {
    tag: 'Аналитика',
    title: 'Аналитика и CRO',
    bg: 'url("content/analytics-hero-bg.gif") center/cover no-repeat',
    content: `<div class="service-page-wrapper analytics-page">
    <div class="service-container">
      <div class="service-detail-intro">
        <p class="service-detail-lead">Настраиваем аналитику, находим потери в воронке и улучшаем конверсию на основе данных, а не догадок.</p>
      </div>

      <div class="analytics-intro">
        <div class="analytics-intro-left">
          <div class="analytics-kicker">Analytics · CRO · Growth</div>
          <h2 class="analytics-headline">Показываем, где бизнес теряет деньги, и помогаем вернуть их в рост</h2>
          <p class="analytics-subheadline">Собираем данные из сайта, рекламы, CRM и продаж в понятную систему. Видно, какие каналы окупаются, где падают пользователи и какие гипотезы стоит тестировать первыми.</p>
          <div class="analytics-points">
            <span>Сквозная аналитика</span>
            <span>A/B-тесты</span>
            <span>CRO-гипотезы</span>
          </div>
          <div class="analytics-mini-metrics">
            <div><b>-35%</b><span>стоимость клиента</span></div>
            <div><b>ROI×6</b><span>возврат маркетинга</span></div>
          </div>
        </div>
        <div class="analytics-intro-right">
          <div class="analytics-dashboard-card">
            <div class="analytics-dashboard-head">
              <span>Воронка продаж</span>
              <b>Данные за месяц</b>
            </div>
            <div class="analytics-main-metric">
              <span>Конверсия сайта</span>
              <strong>+120%</strong>
              <p>после серии CRO-гипотез</p>
            </div>
            <div class="analytics-signal-map">
              <div><span>Посетители</span><i style="width: 100%"></i><b>48.2k</b></div>
              <div><span>Заявки</span><i style="width: 72%"></i><b>3.8k</b></div>
              <div><span>Продажи</span><i style="width: 46%"></i><b>624</b></div>
            </div>
            <div class="analytics-insight">
              <b>Главный инсайт</b>
              <p>Больше всего заявок терялось на форме: упростили поля и подняли CR на 18%.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="analytics-audit">
        <h2>Что мы измеряем</h2>
        <div class="analytics-audit-grid">
          <div class="analytics-audit-main"><b>01</b><h3>Источники трафика</h3><p>Понимаем, какие каналы приводят заявки, продажи и прибыль.</p></div>
          <div><b>02</b><h3>Поведение на сайте</h3><p>Смотрим клики, скроллы, формы, тепловые карты и проблемные места.</p></div>
          <div><b>03</b><h3>Воронку продаж</h3><p>Находим этапы, где теряются заявки, деньги и скорость обработки.</p></div>
          <div><b>04</b><h3>Экономику маркетинга</h3><p>Считаем CPL, CAC, ROI и окупаемость по каждому источнику.</p></div>
        </div>
      </div>

      <div class="service-simple-block-v2 analytics-simple-block">
        <div class="simple-content-wrapper">
          <div class="simple-left">
            <div class="simple-left-bg analytics-simple-bg"></div>
            <div class="simple-left-overlay"></div>
            <h2>Что такое CRO <span class="highlight-text">простыми словами</span>?</h2>
          </div>
          <div class="simple-right">
            <p class="simple-lead">CRO — это когда мы не просто приводим больше людей, а помогаем большему числу посетителей сделать нужное действие: оставить заявку, купить, записаться или позвонить.</p>
            <p><strong>Аналитика показывает, где мешает сайт.</strong> Мы находим узкие места, формируем гипотезы, тестируем изменения и оставляем только то, что улучшает цифры.</p>
          </div>
        </div>
      </div>

      <div class="service-for-whom">
        <h2>Аналитика нужна, если:</h2>
        <div class="for-whom-grid">
          <div class="for-whom-item"><div class="fw-icon"><img src="content/icon-chart.png" alt="" class="fw-icon-img"></div><h3>Цифры разбросаны</h3><p>Отчёты есть в разных кабинетах, но нет общей картины</p></div>
          <div class="for-whom-item"><div class="fw-icon"><img src="content/icon-cross.png" alt="" class="fw-icon-img"></div><h3>Заявки дорогие</h3><p>Бюджет растёт, а стоимость клиента не снижается</p></div>
          <div class="for-whom-item"><div class="fw-icon"><img src="content/icon-target.png" alt="" class="fw-icon-img"></div><h3>Конверсия низкая</h3><p>Трафик идёт, но пользователи не доходят до заявки</p></div>
          <div class="for-whom-item"><div class="fw-icon"><img src="content/icon-search.png" alt="" class="fw-icon-img"></div><h3>Нет гипотез</h3><p>Команда не понимает, что улучшать в первую очередь</p></div>
        </div>
      </div>

      <div class="analytics-roadmap">
        <h2>Как превращаем данные в рост</h2>
        <div class="analytics-roadmap-grid">
          <div><span>01</span><h3>Собираем данные</h3><p>Метрика, GA, CRM, реклама, формы и события сайта.</p></div>
          <div><span>02</span><h3>Находим потери</h3><p>Ищем слабые места в воронке, UX и источниках трафика.</p></div>
          <div><span>03</span><h3>Формируем гипотезы</h3><p>Приоритизируем идеи по влиянию, скорости и сложности.</p></div>
          <div><span>04</span><h3>Тестируем и растим</h3><p>Запускаем A/B-тесты и масштабируем победившие решения.</p></div>
        </div>
      </div>

      <div class="analytics-before-after">
        <h2>Что изменится после внедрения</h2>
        <div class="analytics-ba-grid">
          <div class="analytics-ba-panel analytics-ba-before">
            <span>До аналитики</span>
            <h3>Решения принимаются по ощущениям</h3>
            <p>Маркетинг оценивается по кликам и расходам, изменения на сайте делаются по вкусу, а команда не видит, где именно теряются заявки.</p>
          </div>
          <div class="analytics-ba-arrow"><img src="content/analytics-ba-arrow.png" alt="→"></div>
          <div class="analytics-ba-panel analytics-ba-after">
            <span>После внедрения</span>
            <h3>Рост управляется через цифры</h3>
            <p>Каждый канал виден по заявкам, продажам, CAC и ROI, а гипотезы тестируются на данных и влияют на конверсию.</p>
          </div>
        </div>
      </div>

      <div class="service-highlights-section analytics-highlights">
        <div class="highlights-grid">
          <div class="highlight-stat-card"><div class="hs-num">+120%</div><div class="hs-label">рост конверсии</div><div class="hs-note">после серии CRO-гипотез</div></div>
          <div class="highlight-stat-card"><div class="hs-num">-35%</div><div class="hs-label">снижение CAC</div><div class="hs-note">после перераспределения бюджета</div></div>
          <div class="highlight-stat-card"><div class="hs-num">ROI×6</div><div class="hs-label">возврат инвестиций</div><div class="hs-note">при прозрачной аналитике каналов</div></div>
        </div>
      </div>

      <div class="service-faq">
        <h2>Часто спрашивают про аналитику</h2>
        <div class="faq-accordion">
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Что нужно для старта?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Доступы к сайту, аналитике, рекламным кабинетам и CRM. Если чего-то нет, поможем настроить с нуля.</p></div></div></div>
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Когда будут первые выводы?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Первичный аудит и карта потерь обычно готовы за 7-10 дней. После этого запускаем первые гипотезы.</p></div></div></div>
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Вы делаете дашборд?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Да, собираем понятный dashboard с ключевыми метриками: лиды, продажи, CPL, CAC, ROI, конверсии и динамика.</p></div></div></div>
          <div class="faq-accordion-item"><div class="faq-accordion-header"><h3 class="faq-question">Можно без A/B-тестов?</h3><span class="faq-toggle"><img src="content/icon-plus.png" alt="+" class="faq-toggle-icon"></span></div><div class="faq-accordion-content"><div class="faq-accordion-content-inner"><p>Можно начать с аудита и quick wins. Но для устойчивого роста лучше проверять гипотезы тестами.</p></div></div></div>
        </div>
      </div>

      <div class="service-cta analytics-cta">
        <div class="service-container">
          <h2>Найдём точки роста в вашей воронке</h2>
          <p>Оставьте заявку — проведём экспресс-аудит аналитики и покажем, где теряются заявки</p>
          <button class="service-cta-btn" onclick="scrollToSection('contact'); showMain();">получить аудит аналитики</button>
          <p class="cta-note">Разберём данные, каналы и первые CRO-гипотезы</p>
        </div>
      </div>
    </div>
  </div>`
  }
];

// ==================== ДАННЫЕ КЕЙСОВ ====================
const cases = [
  {
    tag: 'E-commerce',
    title: 'Luxe Store: рост выручки на 340%',
    bg: 'linear-gradient(135deg, #F0A090, #FDF5F3)',
    theme: 'case-page-luxe',
    heroBg: `linear-gradient(90deg, rgba(43,45,82,0.72) 0%, rgba(196,88,64,0.26) 46%, rgba(253,245,243,0.06) 100%), url('content/luxe-hero-banner.png') center/cover no-repeat`,
    heroExtra: `
      <p class="luxe-hero-lead">Премиальный fashion-ритейлер: редизайн витрины, performance-маркетинг и CRM за 6 месяцев</p>
      <div class="luxe-hero-chips">
        <div class="luxe-chip">UX/UI</div><div class="luxe-chip">Performance</div><div class="luxe-chip">CRM</div><div class="luxe-chip">6 месяцев</div>
      </div>
    `,
    content: `
<div class="case-luxe-page">
  <section class="luxe-metrics" aria-label="Ключевые показатели">
    <div class="luxe-stats-band">
      <div class="luxe-wrap luxe-stats">
        <h2 class="luxe-metrics-title">Результаты за 6 месяцев работы</h2>
        <div class="luxe-stat luxe-stat--lead" data-animate style="--stat-delay: 0ms">
          <p class="luxe-stat-eyebrow">Главный KPI</p>
          <p class="luxe-stat-val" aria-label="Плюс 340 процентов">+340<small class="luxe-stat-unit">%</small></p>
          <p class="luxe-stat-label">Выручка онлайн-канала</p>
          <p class="luxe-stat-note">к годовому периоду до старта проекта</p>
        </div>
        <div class="luxe-stats-row" role="list">
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 90ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">CAC</p>
              <p class="luxe-stat-trend luxe-stat-trend--good">↓ снижение</p>
            </div>
            <p class="luxe-stat-val luxe-stat-val--down" aria-label="Минус 45 процентов">−45<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Стоимость привлечения заказа</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">выше нормы</em> → <strong class="luxe-stat-hint-to">−45% к базе</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 170ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">CR</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ рост</p>
            </div>
            <p class="luxe-stat-val" aria-label="2.8 раза">2.8<small class="luxe-stat-unit">×</small></p>
            <p class="luxe-stat-label">Конверсия в покупку</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">1.0%</em> → <strong class="luxe-stat-hint-to">2.8%</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 250ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">AOV</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ рост</p>
            </div>
            <p class="luxe-stat-val" aria-label="Плюс 62 процента">+62<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Средний чек</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">базовый уровень</em> → <strong class="luxe-stat-hint-to">+62% за период</strong></p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="luxe-section luxe-brief">
    <div class="luxe-wrap">
      <div class="luxe-brief-grid">
        <div class="luxe-brief-text">
          <h2>Бутик с сильным офлайном, но слабой цифровой витриной</h2>
          <p><strong>Luxe Store</strong> — онлайн-магазин премиальной одежды и аксессуаров с ассортиментом 1 200+ SKU. К моменту обращения бренд уже узнавали в соцсетях, но сайт не конвертировал трафик: долгая загрузка, перегруженная главная, размытое УТП и отсутствие сегментации в рекламе.</p>
          <ul class="luxe-list">
            <li>Трафик из Instagram и контекста «сгорал» на первом экране</li>
            <li>45% пользователей уходили на этапе корзины</li>
            <li>Email-база 28 000 контактов почти не монетизировалась</li>
            <li>Нет единой аналитики по каналам и LTV</li>
          </ul>
        </div>
        <aside class="luxe-brief-card" aria-label="Параметры проекта">
          <p class="luxe-brief-card-title">Параметры проекта</p>
          <dl class="luxe-brief-specs">
            <div class="luxe-brief-spec"><dt>Клиент</dt><dd>Luxe Store</dd></div>
            <div class="luxe-brief-spec"><dt>Ниша</dt><dd>Fashion / accessories</dd></div>
            <div class="luxe-brief-spec"><dt>География</dt><dd>РФ + СНГ</dd></div>
            <div class="luxe-brief-spec"><dt>Команда EIVO</dt><dd>6 специалистов</dd></div>
            <div class="luxe-brief-spec"><dt>Формат</dt><dd>Стратегия + продакшн + media</dd></div>
          </dl>
        </aside>
      </div>
    </div>
  </section>

  <section class="luxe-section luxe-contrast">
    <div class="luxe-wrap">
      <h2 class="luxe-title-center">Что изменилось за полгода</h2>
      <div class="luxe-contrast-grid">
        <div class="luxe-contrast-col luxe-contrast-col--before">
          <h3>Было</h3>
          <ul>
            <li>Главная без чёткого оффера и социального доказательства</li>
            <li>Мобильная версия с горизонтальным скроллом каталога</li>
            <li>Реклама вела на категории, а не на lookbook-лендинги</li>
            <li>Рассылки 1–2 раза в месяц без сегментов</li>
            <li>ROAS Meta Ads ~ 1.4</li>
          </ul>
        </div>
        <div class="luxe-contrast-divider" aria-hidden="true">
          <svg class="luxe-contrast-icon" width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="luxe-contrast-col luxe-contrast-col--after">
          <h3>Стало</h3>
          <ul>
            <li>Hero с коллекцией сезона и блоком «подобрано стилистом»</li>
            <li>Mobile-first каталог: фильтры, быстрый просмотр, one-tap checkout</li>
            <li>Отдельные воронки: новинки, sale, VIP-клиенты</li>
            <li>Триггерные цепочки: брошенная корзина, реактивация, upsell</li>
            <li>ROAS Meta Ads 4.1 при том же бюджете</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="luxe-section luxe-timeline-section">
    <div class="luxe-wrap">
      <h2>6 месяцев — по этапам</h2>
      <ol class="luxe-timeline">
        <li><div class="luxe-tl-num">01</div><div><strong>Аудит и гипотезы</strong><p>CRO-аудит, карта воронки, 12 приоритетных гипотез по RICE.</p></div></li>
        <li><div class="luxe-tl-num">02</div><div><strong>Редизайн и dev</strong><p>Новая дизайн-система, прототип в Figma, вёрстка и интеграция с 1С + CRM.</p></div></li>
        <li><div class="luxe-tl-num">03</div><div><strong>Запуск media</strong><p>Структура кампаний Meta + Google Shopping, креативы lookbook, A/B лендингов.</p></div></li>
        <li><div class="luxe-tl-num">04</div><div><strong>CRM и лояльность</strong><p>Сегменты RFM, welcome-серия, программа баллов для чеков от 25 000 ₽.</p></div></li>
        <li><div class="luxe-tl-num">05</div><div><strong>Масштабирование</strong><p>+30% бюджета в winning ad sets, контент-план Reels + UGC.</p></div></li>
        <li><div class="luxe-tl-num">06</div><div><strong>Хендовер</strong><p>Дашборд Looker, playbooks для in-house, обучение команды клиента.</p></div></li>
      </ol>
    </div>
  </section>

  <section class="luxe-section luxe-work">
    <div class="luxe-wrap">
      <h2>Четыре направления работы</h2>
      <div class="luxe-work-grid">
        <article class="luxe-work-card">
          <div class="luxe-work-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M7 7v10a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V7M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <path d="M9 13h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>Продукт и UX</h3>
          <p>Упростили путь до оплаты с 7 до 4 шагов, добавили sticky-cart и рекомендации «дополни образ» на карточке товара.</p>
        </article>
        <article class="luxe-work-card">
          <div class="luxe-work-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 3l8 5-8 5-8-5 8-5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              <path d="M4 13l8 5 8-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <h3>Контент и бренд</h3>
          <p>Съёмка сезонного lookbook, гайд по тону коммуникации, шаблоны stories и email с единой типографикой.</p>
        </article>
        <article class="luxe-work-card">
          <div class="luxe-work-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M4 19V5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <path d="M4 19h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <path d="M8 15l3-3 3 2 5-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <h3>Performance</h3>
          <p>Динамический ретаргетинг, каталоги для VIP-сегмента, оптимизация feed и исключение out-of-stock SKU.</p>
        </article>
        <article class="luxe-work-card">
          <div class="luxe-work-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M4 19V5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <path d="M8 17V11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <path d="M12 17V7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <path d="M16 17v-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <path d="M20 19H4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>Аналитика</h3>
          <p>Сквозная отчётность: GA4 + Метрика + CRM, модель атрибуции и еженедельный growth-созвон.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="luxe-section luxe-visual">
    <div class="luxe-visual-banner" style="background-image: url('content/case-1.jpg')">
      <div class="luxe-visual-overlay">
        <blockquote>
          «EIVO перевернули наш взгляд на digital. Сайт наконец выглядит как бренд уровня Harrods — и продажи это подтвердили».
        </blockquote>
        <cite>Алексей Крылов, CEO Luxe Store</cite>
      </div>
    </div>
  </section>

  <section class="luxe-section luxe-stack">
    <div class="luxe-wrap luxe-stack-inner">
      <div>
        <h2>Инструменты проекта</h2>
        <p class="luxe-stack-desc">Подобрали связку без лишней сложности — чтобы in-house команда могла поддерживать рост самостоятельно.</p>
      </div>
      <div class="luxe-tags">
        <div class="luxe-tag">Figma</div><div class="luxe-tag">Tilda / custom front</div><div class="luxe-tag">Meta Ads</div><div class="luxe-tag">Google Ads</div>
        <div class="luxe-tag">Klaviyo</div><div class="luxe-tag">amoCRM</div><div class="luxe-tag">GA4</div><div class="luxe-tag">Looker Studio</div>
      </div>
    </div>
  </section>

  <section class="luxe-cta">
    <div class="luxe-wrap luxe-cta-inner">
      <div>
        <h2>Нужен похожий результат в e-commerce?</h2>
        <p>Разберём воронку, медиаплан и точки роста на бесплатном 30-минутном созвоне.</p>
      </div>
      <button type="button" class="luxe-cta-btn" onclick="showMain();setTimeout(function(){scrollToSection('contact');},80)">Обсудить проект</button>
    </div>
  </section>
</div>`
  },
  {
    tag: 'B2B',
    title: 'TechVision: ×5 к лидогенерации',
    bg: 'linear-gradient(135deg,#2B2D52,#4a4d8a)',
    theme: 'case-page-tech',
    contentClass: 'case-tech-content',
    heroBg: `linear-gradient(90deg, rgba(20,24,56,0.88) 0%, rgba(43,45,82,0.68) 46%, rgba(43,45,82,0.12) 100%), url('content/techvision-hero-banner.png') center/cover no-repeat`,
    heroExtra: `
      <p class="tech-hero-lead">B2B SaaS-компания: пересобрали позиционирование, лидогенерацию и сквозную аналитику без увеличения рекламного бюджета</p>
      <div class="tech-hero-chips">
        <div class="tech-chip">PPC</div><div class="tech-chip">LinkedIn</div><div class="tech-chip">CRM</div><div class="tech-chip">4 месяца</div>
      </div>
    `,
    content: `
<div class="case-tech-page">
  <section class="tech-section tech-metrics" aria-label="Ключевые результаты">
    <div class="tech-stats-band">
      <div class="tech-wrap luxe-stats tech-stats">
        <h2 class="luxe-metrics-title">Результаты за 4 месяца работы</h2>
        <div class="luxe-stat luxe-stat--lead" data-animate style="--stat-delay: 0ms">
          <p class="luxe-stat-eyebrow">Главный KPI</p>
          <p class="luxe-stat-val" aria-label="В 5 раз больше лидов">×5</p>
          <p class="luxe-stat-label">Рост входящих B2B-лидов</p>
          <p class="luxe-stat-note">без увеличения рекламного бюджета</p>
        </div>
        <div class="luxe-stats-row" role="list">
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 90ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">CPL</p>
              <p class="luxe-stat-trend luxe-stat-trend--good">↓ снижение</p>
            </div>
            <p class="luxe-stat-val luxe-stat-val--down" aria-label="Минус 38 процентов">−38<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Стоимость квалифицированного лида</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">до аудита</em> → <strong class="luxe-stat-hint-to">−38% к базе</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 170ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">CR</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ рост</p>
            </div>
            <p class="luxe-stat-val" aria-label="Плюс 180 процентов">+180<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Конверсия сайта в заявку</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">одна посадочная</em> → <strong class="luxe-stat-hint-to">3 отраслевых лендинга</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 250ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">SQL</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ качество</p>
            </div>
            <p class="luxe-stat-val" aria-label="31 процент">31<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Доля лидов, готовых к демо</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">MQL поток</em> → <strong class="luxe-stat-hint-to">SQL scoring</strong></p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="tech-section tech-brief">
    <div class="tech-wrap tech-brief-grid">
      <div>
        <h2>Сильный продукт, но размытое предложение для ЛПР</h2>
        <p><strong>TechVision</strong> — IT-компания, которая внедряет платформу компьютерного зрения для производственных и логистических компаний. Продукт был технически сильным, но сайт говорил языком функций, а не бизнес-результатов: руководители не понимали экономику внедрения, а маркетинг приводил много «холодных» заявок.</p>
        <ul class="tech-list">
          <li>Реклама вела на одну универсальную страницу без сегментов</li>
          <li>Не было лид-магнитов для разных ролей: CEO, CTO, операционный директор</li>
          <li>CRM не отделяла MQL от SQL — отдел продаж терял приоритеты</li>
          <li>Контекстные кампании собирали нерелевантные запросы и дорогой трафик</li>
        </ul>
      </div>
      <aside class="tech-brief-card">
        <p class="tech-brief-card-title">Параметры проекта</p>
        <dl>
          <div><dt>Клиент</dt><dd>TechVision</dd></div>
          <div><dt>Ниша</dt><dd>B2B SaaS / Computer Vision</dd></div>
          <div><dt>ЦА</dt><dd>Производство, складская логистика, retail</dd></div>
          <div><dt>Команда EIVO</dt><dd>5 специалистов</dd></div>
          <div><dt>Фокус</dt><dd>Позиционирование + performance + CRM</dd></div>
        </dl>
      </aside>
    </div>
  </section>

  <section class="tech-section tech-funnel">
    <div class="tech-wrap">
      <h2>Собрали новую воронку: от боли бизнеса до заявки на демо</h2>
      <div class="tech-funnel-grid">
        <article>
          <span class="tech-step-num">01</span>
          <h3>Сегментация</h3>
          <p>Разделили аудитории по ролям и задачам: контроль брака, безопасность склада, скорость инвентаризации.</p>
        </article>
        <article>
          <span class="tech-step-num">02</span>
          <h3>Лид-магниты</h3>
          <p>Подготовили ROI-калькулятор, чек-лист внедрения CV и отраслевые PDF-кейсы.</p>
        </article>
        <article>
          <span class="tech-step-num">03</span>
          <h3>Прогрев</h3>
          <p>Запустили LinkedIn-цепочки, email nurturing и ремаркетинг по просмотрам материалов.</p>
        </article>
        <article>
          <span class="tech-step-num">04</span>
          <h3>Продажи</h3>
          <p>Настроили scoring в CRM: sales получает только лиды с нужной ролью, отраслью и бюджетом.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="tech-section tech-compare">
    <div class="tech-wrap">
      <h2 class="tech-title-center">Что изменили в коммуникации</h2>
      <div class="tech-compare-grid">
        <div class="tech-compare-card tech-compare-card--before">
          <h3>Было</h3>
          <ul>
            <li>«AI-платформа для видеоаналитики» — слишком абстрактно</li>
            <li>Одна посадочная для всех отраслей и ролей</li>
            <li>Форма заявки без квалификации</li>
            <li>Реклама по широким запросам</li>
            <li>Отчёты только по CPL, без качества лидов</li>
          </ul>
        </div>
        <div class="tech-compare-divider" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="tech-compare-card tech-compare-card--after">
          <h3>Стало</h3>
          <ul>
            <li>Офферы через экономику: меньше брака, быстрее контроль, ниже потери</li>
            <li>3 отраслевых лендинга и 5 сценариев демо</li>
            <li>Форма с ролью, отраслью, размером компании и задачей</li>
            <li>Кампании по pain-based сегментам</li>
            <li>Дашборд по MQL, SQL, pipeline и стоимости возможности</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="tech-section tech-process">
    <div class="tech-wrap">
      <h2>4 месяца — от аудита до стабильной воронки</h2>
      <ol class="tech-timeline">
        <li><span>01</span><div><strong>Аудит и интервью</strong><p>Разобрали CRM, рекламные кампании, провели интервью с продажами и 6 действующими клиентами.</p></div></li>
        <li><span>02</span><div><strong>Позиционирование</strong><p>Сформулировали value proposition для трёх отраслей и переписали структуру лендингов.</p></div></li>
        <li><span>03</span><div><strong>Лендинги и материалы</strong><p>Собрали отраслевые страницы, ROI-калькулятор, кейсы и цепочки прогрева.</p></div></li>
        <li><span>04</span><div><strong>Медиа и CRM</strong><p>Перезапустили контекст, LinkedIn Ads, ретаргетинг и scoring для отдела продаж.</p></div></li>
        <li><span>05</span><div><strong>Оптимизация</strong><p>Каждую неделю отключали слабые связки, усиливали конвертирующие офферы и отчётность.</p></div></li>
      </ol>
    </div>
  </section>

  <section class="tech-section tech-work">
    <div class="tech-wrap">
      <h2>Что сделали внутри проекта</h2>
      <div class="tech-work-grid">
        <article>
          <div class="tech-work-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h10M4 18h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </div>
          <h3>УТП и лендинги</h3>
          <p>Перевели технические функции в язык бизнес-эффекта: деньги, скорость, снижение ошибок.</p>
        </article>
        <article>
          <div class="tech-work-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3v18M5 8h14M7 16h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </div>
          <h3>Кампании</h3>
          <p>Разделили рекламу по отраслям, ролям и стадиям спроса, убрали broad-ключи.</p>
        </article>
        <article>
          <div class="tech-work-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 19V5M4 19h16M8 15l3-3 3 2 5-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h3>Аналитика</h3>
          <p>Связали расходы, формы, CRM-статусы и pipeline в одном Looker Studio дашборде.</p>
        </article>
        <article>
          <div class="tech-work-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M8 12h8M12 8v8M4 4h16v16H4z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h3>Sales enablement</h3>
          <p>Скрипты, письма после демо и карточки возражений для sales-команды.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="tech-dashboard-section">
    <div class="tech-wrap">
      <div class="tech-dashboard">
        <div class="tech-dashboard-copy">
          <h2>Команда видела качество лидов, а не только стоимость клика</h2>
          <p>Мы вывели в отчёт MQL, SQL, конверсию в демо, стоимость возможности и вклад каждого канала в pipeline.</p>
          <blockquote>«После перезапуска маркетинг и продажи наконец смотрели на одну воронку. Мы видели, какие отрасли дают реальные сделки, а какие просто дешёвые лиды».</blockquote>
          <cite>Ирина Волкова, CMO TechVision</cite>
        </div>
        <div class="tech-dashboard-card" aria-hidden="true">
          <div class="tech-dash-head"><span></span><span></span><span></span></div>
          <div class="tech-dash-metrics">
            <div><strong>×5</strong><span>Leads</span></div>
            <div><strong>31%</strong><span>SQL rate</span></div>
          </div>
          <div class="tech-dash-bars">
            <span style="height: 42%"></span><span style="height: 64%"></span><span style="height: 58%"></span><span style="height: 88%"></span><span style="height: 76%"></span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="tech-stack">
    <div class="tech-wrap tech-stack-inner">
      <div>
        <h2>Инструменты проекта</h2>
        <p>Собрали стек, который маркетинг и продажи клиента могли поддерживать после хендовера.</p>
      </div>
      <div class="tech-tags">
        <span>Google Ads</span><span>LinkedIn Ads</span><span>amoCRM</span><span>GA4</span><span>Looker Studio</span><span>Hotjar</span><span>Figma</span><span>Notion Playbook</span>
      </div>
    </div>
  </section>

  <section class="tech-cta">
    <div class="tech-wrap tech-cta-inner">
      <div>
        <h2>Хотите больше качественных B2B-лидов?</h2>
        <p>Покажем, где в вашей воронке теряются заявки, и предложим 3–5 быстрых гипотез для роста.</p>
      </div>
      <button type="button" class="tech-cta-btn" onclick="showMain();setTimeout(function(){scrollToSection('contact');},80)">Обсудить проект</button>
    </div>
  </section>
</div>`
  },
  {
    tag: 'Ресторан',
    title: 'Grano: 100k подписчиков за 3 месяца',
    bg: 'linear-gradient(135deg,#7a2f2a,#b45a4d)',
    theme: 'case-page-grano',
    heroBg: `linear-gradient(90deg, rgba(122,47,42,0.92) 0%, rgba(122,47,42,0.58) 44%, rgba(122,47,42,0.08) 100%), url('content/grano-hero-banner.png') center/cover no-repeat`,
    contentClass: 'case-grano-content',
    heroExtra: `
      <p class="grano-hero-lead">Сеть итальянских ресторанов: новая SMM-система, визуальный код и performance на бронирования за 3 месяца</p>
      <div class="grano-hero-chips">
        <div class="grano-chip">SMM</div><div class="grano-chip">Content</div><div class="grano-chip">Influence</div><div class="grano-chip">3 месяца</div>
      </div>
    `,
    content: `
<div class="case-grano-page">
  <section class="grano-section grano-metrics" aria-label="Ключевые результаты">
    <div class="grano-stats-band">
      <div class="grano-wrap luxe-stats grano-stats">
        <h2 class="luxe-metrics-title">Результаты за 3 месяца продвижения</h2>
        <div class="luxe-stat luxe-stat--lead" data-animate style="--stat-delay: 0ms">
          <p class="luxe-stat-eyebrow">Главный KPI</p>
          <p class="luxe-stat-val" aria-label="100 тысяч подписчиков">100<small class="luxe-stat-unit">k</small></p>
          <p class="luxe-stat-label">Подписчиков в Instagram и VK</p>
          <p class="luxe-stat-note">без розыгрышей ради «пустой» аудитории</p>
        </div>
        <div class="luxe-stats-row" role="list">
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 90ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">BR</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ рост</p>
            </div>
            <p class="luxe-stat-val" aria-label="Плюс 60 процентов">+60<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Бронирований из соцсетей</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">ручные заявки</em> → <strong class="luxe-stat-hint-to">единая воронка</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 170ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">ER</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ вовлечение</p>
            </div>
            <p class="luxe-stat-val" aria-label="8.4 процента">8.4<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Средний engagement rate</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">афиши</em> → <strong class="luxe-stat-hint-to">живой контент</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 250ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">CPL</p>
              <p class="luxe-stat-trend luxe-stat-trend--good">↓ снижение</p>
            </div>
            <p class="luxe-stat-val luxe-stat-val--down" aria-label="Минус 32 процента">−32<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Стоимость бронирования</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">общий таргет</em> → <strong class="luxe-stat-hint-to">сегменты по поводам</strong></p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="grano-section grano-brief">
    <div class="grano-wrap grano-brief-grid">
      <div>
        <h2>Сильная кухня, но соцсети не передавали атмосферу ресторана</h2>
        <p><strong>Grano</strong> — сеть итальянских ресторанов в Москве и Санкт-Петербурге. У бренда были сильные офлайн-точки, лояльные гости и яркая сезонная кухня, но digital выглядел как набор афиш: мало живого контента, разные стили съёмки, слабая связка между публикациями и бронированием столов.</p>
        <ul class="grano-list">
          <li>Лента не отличалась от десятков локальных ресторанов</li>
          <li>Stories публиковались нерегулярно и без сценариев</li>
          <li>Инфлюенсеры давали охваты, но не приводили гостей</li>
          <li>Не было понятной аналитики: какие рубрики и поводы дают брони</li>
        </ul>
      </div>
      <aside class="grano-brief-card">
        <p class="grano-brief-card-title">Параметры проекта</p>
        <dl>
          <div><dt>Клиент</dt><dd>Grano</dd></div>
          <div><dt>Ниша</dt><dd>Ресторанная сеть / Italian dining</dd></div>
          <div><dt>Города</dt><dd>Москва + Санкт-Петербург</dd></div>
          <div><dt>Команда EIVO</dt><dd>Контент, SMM, таргет, аналитика</dd></div>
          <div><dt>Цель</dt><dd>Рост узнаваемости и бронирований</dd></div>
        </dl>
      </aside>
    </div>
  </section>

  <section class="grano-section grano-taste">
    <div class="grano-wrap">
      <h2>Собрали контент-систему вокруг вкуса, атмосферы и поводов прийти</h2>
      <div class="grano-taste-grid">
        <article><span>01</span><h3>Visual identity</h3><p>Единая сетка, тёплая цветокоррекция, правила для food-съёмки и stories.</p></article>
        <article><span>02</span><h3>Рубрикатор</h3><p>Меню, команда, wine pairing, гости, вечерние подборки и сезонные спецпредложения.</p></article>
        <article><span>03</span><h3>Инфлюенсеры</h3><p>Перешли от охватных блогеров к микро-инфлюенсерам с ресторанной аудиторией.</p></article>
        <article><span>04</span><h3>Бронирования</h3><p>Связали контент, таргет и формы брони через UTM и CRM-метки.</p></article>
      </div>
    </div>
  </section>

  <section class="grano-section grano-compare">
    <div class="grano-wrap">
      <h2 class="grano-title-center">Как изменили присутствие бренда</h2>
      <div class="grano-compare-grid">
        <div class="grano-compare-card grano-compare-card--before">
          <h3>Было</h3>
          <ul>
            <li>Публикации без единого визуального ритма</li>
            <li>Stories «по факту», без прогрева к бронированию</li>
            <li>Инфлюенсеры выбирались по количеству подписчиков</li>
            <li>Таргет вёл на профиль без понятного сценария</li>
            <li>Оценивали лайки, а не столики и повторные визиты</li>
          </ul>
        </div>
        <div class="grano-compare-divider" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="grano-compare-card grano-compare-card--after">
          <h3>Стало</h3>
          <ul>
            <li>Узнаваемая тёплая визуальная система Grano</li>
            <li>Еженедельные сценарии stories под разные поводы</li>
            <li>Пул локальных food-авторов и lifestyle-блогеров</li>
            <li>Посадочные сценарии: ужин, бизнес-ланч, семейный выходной</li>
            <li>Дашборд по охватам, ER, броням и стоимости бронирования</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="grano-section grano-process">
    <div class="grano-wrap">
      <h2>3 месяца — от хаотичной ленты до управляемого SMM</h2>
      <ol class="grano-timeline">
        <li><span>01</span><div><strong>Аудит и стратегия</strong><p>Разобрали контент, конкурентов, поводы посещения и карту коммуникаций по дням недели.</p></div></li>
        <li><span>02</span><div><strong>Съёмка и визуальный код</strong><p>Провели 3 контент-дня: блюда, интерьер, команда, вечерняя атмосфера, детали сервиса.</p></div></li>
        <li><span>03</span><div><strong>Рубрики и stories</strong><p>Собрали шаблоны, сценарии прогрева и weekly-план для всех ресторанов сети.</p></div></li>
        <li><span>04</span><div><strong>Таргет и influence</strong><p>Запустили сегменты по поводам: свидание, ужин с друзьями, бизнес-ланч, family weekend.</p></div></li>
        <li><span>05</span><div><strong>Аналитика и масштабирование</strong><p>Каждую неделю усиливали рубрики, которые давали бронирования, а не только охваты.</p></div></li>
      </ol>
    </div>
  </section>

  <section class="grano-section grano-work">
    <div class="grano-wrap">
      <h2>Четыре направления работы</h2>
      <div class="grano-work-grid">
        <article><div class="grano-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M7 7v12M17 7v12M9 11h6M9 15h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Контент</h3><p>Food-съёмка, Reels, stories-шаблоны и визуальная система для разных точек.</p></article>
        <article><div class="grano-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 21s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11Z" stroke="currentColor" stroke-width="2"/><path d="M12 10h.01" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></div><h3>Локальный SMM</h3><p>Отдельные поводы и коммуникации для гостей рядом с каждым рестораном.</p></article>
        <article><div class="grano-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2"/><path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Influence</h3><p>Микро-блогеры, food-авторы, UGC и механики для повторных визитов.</p></article>
        <article><div class="grano-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 19V5M4 19h16M8 15l3-3 3 2 5-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h3>Performance</h3><p>Таргет на бронирования, ретаргетинг гостей и отчёты по стоимости столика.</p></article>
      </div>
    </div>
  </section>

  <section class="grano-social-section">
    <div class="grano-wrap">
      <div class="grano-social">
        <div class="grano-social-copy">
          <h2>Grano стал выглядеть в соцсетях так же тепло, как в зале</h2>
          <p>Мы сделали не просто красивую ленту, а систему, где каждый пост и story ведут к действию: выбрать повод, увидеть блюдо, забронировать стол.</p>
          <blockquote>«Впервые соцсети начали приводить гостей, а не просто собирать лайки. Команда EIVO очень точно передала атмосферу Grano».</blockquote>
          <cite>Мария Ланская, управляющий партнёр Grano</cite>
        </div>
        <div class="grano-phone" aria-hidden="true">
          <div class="grano-phone-top"></div>
          <div class="grano-post grano-post-main"></div>
          <div class="grano-post-row"><span></span><span></span><span></span></div>
          <div class="grano-phone-caption"></div>
        </div>
      </div>
    </div>
  </section>

  <section class="grano-stack">
    <div class="grano-wrap grano-stack-inner">
      <div>
        <h2>Инструменты проекта</h2>
        <p>Собрали простой стек, чтобы маркетинг ресторана мог поддерживать темп после завершения проекта.</p>
      </div>
      <div class="grano-tags">
        <span>Instagram</span><span>VK</span><span>Reels</span><span>Influence</span><span>Target Ads</span><span>UTM</span><span>CRM</span><span>Looker Studio</span>
      </div>
    </div>
  </section>

  <section class="grano-cta">
    <div class="grano-wrap grano-cta-inner">
      <div>
        <h2>Хотите, чтобы соцсети приводили гостей?</h2>
        <p>Разберём ваш профиль, контент и путь до бронирования — покажем быстрые точки роста.</p>
      </div>
      <button type="button" class="grano-cta-btn" onclick="showMain();setTimeout(function(){scrollToSection('contact');},80)">Обсудить проект</button>
    </div>
  </section>
</div>`
  },
  {
    tag: 'Финтех',
    title: 'PayFlow: выход на 3 новых рынка',
    bg: 'linear-gradient(135deg,#1a2e1a,#2d6e3d)',
    theme: 'case-page-payflow',
    heroBg: `linear-gradient(90deg, rgba(16,43,32,0.94) 0%, rgba(31,93,58,0.68) 42%, rgba(244,251,247,0.06) 100%), url('content/payflow-hero-banner.png') center/cover no-repeat`,
    contentClass: 'case-payflow-content',
    heroExtra: `
      <p class="payflow-hero-lead">Финтех-стартап: бренд с нуля, продуктовая коммуникация и материалы для выхода на международные рынки</p>
      <div class="payflow-hero-chips">
        <div class="payflow-chip">Branding</div><div class="payflow-chip">FinTech</div><div class="payflow-chip">Go-to-market</div><div class="payflow-chip">5 месяцев</div>
      </div>
    `,
    content: `
<div class="case-payflow-page">
  <section class="payflow-section payflow-metrics" aria-label="Ключевые результаты">
    <div class="payflow-stats-band">
      <div class="payflow-wrap luxe-stats payflow-stats">
        <h2 class="luxe-metrics-title">Результаты подготовки к запуску</h2>
        <div class="luxe-stat luxe-stat--lead" data-animate style="--stat-delay: 0ms">
          <p class="luxe-stat-eyebrow">Главный результат</p>
          <p class="luxe-stat-val" aria-label="Три новых рынка">3</p>
          <p class="luxe-stat-label">Новых рынка для запуска PayFlow</p>
          <p class="luxe-stat-note">Европа, MENA и Юго-Восточная Азия</p>
        </div>
        <div class="luxe-stats-row" role="list">
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 90ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">INV</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ раунд</p>
            </div>
            <p class="luxe-stat-val" aria-label="Плюс 2 миллиона долларов">+2<small class="luxe-stat-unit">M</small></p>
            <p class="luxe-stat-label">Инвестиций после обновления материалов</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">сырой pitch</em> → <strong class="luxe-stat-hint-to">структура для VC</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 170ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">TRUST</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ доверие</p>
            </div>
            <p class="luxe-stat-val" aria-label="Плюс 74 процента">+74<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Рост доверия в тестах посадочной</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">стартап</em> → <strong class="luxe-stat-hint-to">финансовый продукт</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 250ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">LANG</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ локализация</p>
            </div>
            <p class="luxe-stat-val" aria-label="Три языка">3<small class="luxe-stat-unit">языка</small></p>
            <p class="luxe-stat-label">Сайт, pitch deck и sales kit</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">RU only</em> → <strong class="luxe-stat-hint-to">EN / AR / ES</strong></p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="payflow-section payflow-brief">
    <div class="payflow-wrap payflow-brief-grid">
      <div>
        <h2>Финтех-продукту нужен был бренд, которому доверяют с первого касания</h2>
        <p><strong>PayFlow</strong> — платформа для международных B2B-платежей и управления денежными потоками. На старте у команды был сильный продукт и первые пилоты, но визуальная система выглядела как ранний MVP: не хватало доверия, ясного позиционирования, юридически аккуратной коммуникации и материалов для инвесторов.</p>
        <ul class="payflow-list">
          <li>Название и интерфейс не отражали скорость и надёжность продукта</li>
          <li>Pitch deck был техническим, без сильной истории рынка и traction</li>
          <li>Сайт не объяснял разницу между ролями: CFO, CEO, compliance</li>
          <li>Не было единого тона для международных партнёров и инвесторов</li>
        </ul>
      </div>
      <aside class="payflow-brief-card">
        <p class="payflow-brief-card-title">Параметры проекта</p>
        <dl>
          <div><dt>Клиент</dt><dd>PayFlow</dd></div>
          <div><dt>Ниша</dt><dd>FinTech / B2B payments</dd></div>
          <div><dt>Рынки</dt><dd>EU, MENA, SEA</dd></div>
          <div><dt>Команда EIVO</dt><dd>Brand, UX, copy, strategy</dd></div>
          <div><dt>Фокус</dt><dd>Identity + launch materials</dd></div>
        </dl>
      </aside>
    </div>
  </section>

  <section class="payflow-section payflow-system">
    <div class="payflow-wrap">
      <h2>Собрали бренд-систему вокруг скорости, прозрачности и контроля</h2>
      <div class="payflow-system-grid">
        <article><span>01</span><h3>Позиционирование</h3><p>Сформулировали обещание бренда: управляемые международные платежи без хаоса и ручного контроля.</p></article>
        <article><span>02</span><h3>Айдентика</h3><p>Логика потока, модульная сетка, знаки статусов и спокойная финансовая палитра.</p></article>
        <article><span>03</span><h3>Материалы</h3><p>Pitch deck, one-pager, sales kit, страницы продукта и сценарии демо для разных ролей.</p></article>
        <article><span>04</span><h3>Локализация</h3><p>Адаптация смыслов и доказательств для трёх регионов без потери единого бренда.</p></article>
      </div>
    </div>
  </section>

  <section class="payflow-section payflow-compare">
    <div class="payflow-wrap">
      <h2 class="payflow-title-center">Что изменили перед международным запуском</h2>
      <div class="payflow-compare-grid">
        <div class="payflow-compare-card payflow-compare-card--before">
          <h3>Было</h3>
          <ul>
            <li>Общее описание «платформа для платежей» без отличия от конкурентов</li>
            <li>Визуальный стиль MVP, не вызывающий доверия у enterprise-клиентов</li>
            <li>Pitch deck перегружен функциями и техническими деталями</li>
            <li>Сайт не разделял сценарии CFO, compliance и operations</li>
            <li>Нет единого набора материалов для инвесторов и партнёров</li>
          </ul>
        </div>
        <div class="payflow-compare-divider" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="payflow-compare-card payflow-compare-card--after">
          <h3>Стало</h3>
          <ul>
            <li>Чёткое обещание: контроль международных платежей в одном потоке</li>
            <li>Сдержанная fintech-айдентика с ощущением устойчивости</li>
            <li>Pitch deck с рынком, traction, моделью роста и use cases</li>
            <li>Ролевые страницы и сценарии демо для разных ЛПР</li>
            <li>Единая система: брендбук, сайт, deck, email, sales scripts</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="payflow-section payflow-process">
    <div class="payflow-wrap">
      <h2>5 месяцев — от MVP-бренда до международного запуска</h2>
      <ol class="payflow-timeline">
        <li><span>01</span><div><strong>Стратегия и аудит</strong><p>Изучили рынок платежей, конкурентов, регуляторные барьеры и сценарии decision makers.</p></div></li>
        <li><span>02</span><div><strong>Платформа бренда</strong><p>Собрали позиционирование, tone of voice, продуктовые сообщения и архитектуру сайта.</p></div></li>
        <li><span>03</span><div><strong>Айдентика и UI kit</strong><p>Разработали знак, цветовую систему, графику потоков, карточки статусов и интерфейсные паттерны.</p></div></li>
        <li><span>04</span><div><strong>Сайт и investor pack</strong><p>Подготовили сайт на 3 языках, pitch deck, one-pager и материалы для sales-команды.</p></div></li>
        <li><span>05</span><div><strong>Запуск и handover</strong><p>Передали брендбук, контент-гайды, шаблоны презентаций и обучили команду клиента.</p></div></li>
      </ol>
    </div>
  </section>

  <section class="payflow-section payflow-work">
    <div class="payflow-wrap">
      <h2>Четыре направления работы</h2>
      <div class="payflow-work-grid">
        <article><div class="payflow-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 3l8 5-8 5-8-5 8-5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M4 13l8 5 8-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h3>Brand platform</h3><p>Позиционирование, миссия, ценности, tone of voice и продуктовые сообщения.</p></article>
        <article><div class="payflow-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h10M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Identity</h3><p>Логотип, цветовая система, графика потоков, иконки и презентационные шаблоны.</p></article>
        <article><div class="payflow-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M5 4h14v16H5z" stroke="currentColor" stroke-width="2"/><path d="M8 8h8M8 12h5M8 16h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Investor pack</h3><p>Pitch deck, one-pager, financial story и материалы для переговоров с фондами.</p></article>
        <article><div class="payflow-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 12h16M12 4v16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M7 7h10v10H7z" stroke="currentColor" stroke-width="2"/></svg></div><h3>Go-to-market</h3><p>Локализация сайта, sales scripts, email-шаблоны и сценарии демо для рынков.</p></article>
      </div>
    </div>
  </section>

  <section class="payflow-visual-section">
    <div class="payflow-wrap">
      <div class="payflow-visual">
        <div class="payflow-visual-copy">
          <h2>PayFlow стал выглядеть как зрелый финансовый продукт</h2>
          <p>Мы ушли от стартаповой «сырости» к спокойной системе, где каждый элемент — от логотипа до pitch deck — говорит о контроле, прозрачности и масштабе.</p>
          <blockquote>«EIVO помогли нам превратить технический продукт в бренд, который понятен инвесторам, партнёрам и enterprise-клиентам».</blockquote>
          <cite>Даниэль Орлов, co-founder PayFlow</cite>
        </div>
        <div class="payflow-card-stack" aria-hidden="true">
          <div class="payflow-card payflow-card--top"><span></span><strong>PAYFLOW</strong><p>Global payment control</p></div>
          <div class="payflow-card payflow-card--mid"></div>
          <div class="payflow-card payflow-card--bottom"></div>
        </div>
      </div>
    </div>
  </section>

  <section class="payflow-stack">
    <div class="payflow-wrap payflow-stack-inner">
      <div>
        <h2>Инструменты проекта</h2>
        <p>Собрали всё, что нужно для запуска: от стратегии до материалов для инвесторов и продаж.</p>
      </div>
      <div class="payflow-tags">
        <span>Brand strategy</span><span>Figma</span><span>Pitch deck</span><span>Webflow</span><span>Sales kit</span><span>Localization</span><span>Notion</span><span>Brandbook</span>
      </div>
    </div>
  </section>

  <section class="payflow-cta">
    <div class="payflow-wrap payflow-cta-inner">
      <div>
        <h2>Нужен бренд, которому доверяют инвесторы?</h2>
        <p>Разберём ваш продукт, позиционирование и материалы для запуска — покажем, что мешает выглядеть сильнее.</p>
      </div>
      <button type="button" class="payflow-cta-btn" onclick="showMain();setTimeout(function(){scrollToSection('contact');},80)">Обсудить проект</button>
    </div>
  </section>
</div>`
  },
  {
    tag: 'Недвижимость',
    title: 'BuildPrime: ТОП-3 по 200 запросам',
    bg: 'linear-gradient(135deg,#2B2D52,#C45840)',
    theme: 'case-page-build',
    heroBg: `linear-gradient(90deg, rgba(43,45,82,0.9) 0%, rgba(110,75,88,0.52) 43%, rgba(247,243,239,0.04) 100%), url('content/buildprime-hero-banner.png') center/cover no-repeat`,
    contentClass: 'case-build-content',
    heroExtra: `
      <p class="build-hero-lead">Комплексное SEO для застройщика: техническая база, семантика, контент и рост заявок из органического поиска</p>
      <div class="build-hero-chips">
        <div class="build-chip">Real Estate</div><div class="build-chip">SEO</div><div class="build-chip">Content</div><div class="build-chip">8 месяцев</div>
      </div>
    `,
    content: `
<div class="case-build-page">
  <section class="build-section build-metrics" aria-label="Ключевые результаты">
    <div class="build-stats-band">
      <div class="build-wrap luxe-stats build-stats">
        <h2 class="luxe-metrics-title">Результаты SEO-продвижения</h2>
        <div class="luxe-stat luxe-stat--lead" data-animate style="--stat-delay: 0ms">
          <p class="luxe-stat-eyebrow">Главный результат</p>
          <p class="luxe-stat-val" aria-label="Топ 3">ТОП-3</p>
          <p class="luxe-stat-label">По 200+ коммерческим и информационным запросам</p>
          <p class="luxe-stat-note">Квартиры, ЖК, планировки, ипотека и районные запросы</p>
        </div>
        <div class="luxe-stats-row" role="list">
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 90ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">SEO</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ органика</p>
            </div>
            <p class="luxe-stat-val" aria-label="Плюс 450 процентов">+450<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Рост органического трафика</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">1 800 визитов</em> → <strong class="luxe-stat-hint-to">9 900 визитов</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 170ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">LEADS</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ заявки</p>
            </div>
            <p class="luxe-stat-val" aria-label="Плюс 168 процентов">+168<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Рост заявок с органики</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">случайные лиды</em> → <strong class="luxe-stat-hint-to">стабильный поток</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 250ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">CORE</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ структура</p>
            </div>
            <p class="luxe-stat-val" aria-label="Пять тысяч запросов">5k</p>
            <p class="luxe-stat-label">Запросов в семантическом ядре</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">20 страниц</em> → <strong class="luxe-stat-hint-to">126 SEO-точек</strong></p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="build-section build-brief">
    <div class="build-wrap build-brief-grid">
      <div>
        <h2>У застройщика был сильный продукт, но сайт почти не получал органический трафик</h2>
        <p><strong>BuildPrime</strong> строит жилые комплексы бизнес-класса. Компания активно вкладывалась в рекламу, но зависела от платного трафика: SEO-структура была слабой, страницы ЖК не раскрывали преимущества, а районные и ипотечные запросы забирали агрегаторы.</p>
        <ul class="build-list">
          <li>Технические ошибки мешали индексации и ухудшали Core Web Vitals</li>
          <li>Семантика была собрана только вокруг брендовых запросов</li>
          <li>Карточки ЖК не отвечали на реальные вопросы покупателей</li>
          <li>Не было контента под районы, ипотеку, планировки и этапы сделки</li>
        </ul>
      </div>
      <aside class="build-brief-card">
        <p class="build-brief-card-title">Параметры проекта</p>
        <dl>
          <div><dt>Клиент</dt><dd>BuildPrime</dd></div>
          <div><dt>Ниша</dt><dd>Недвижимость / девелопмент</dd></div>
          <div><dt>География</dt><dd>Москва и область</dd></div>
          <div><dt>Цель</dt><dd>Органический трафик и заявки</dd></div>
          <div><dt>Срок</dt><dd>8 месяцев</dd></div>
        </dl>
      </aside>
    </div>
  </section>

  <section class="build-section build-map-section">
    <div class="build-wrap build-map-grid">
      <div class="build-map-copy">
        <h2>Пересобрали SEO-архитектуру вокруг пути покупателя</h2>
        <p>Мы разделили семантику не только по объектам, но и по намерениям: человек ищет район, сравнивает планировки, считает ипотеку, проверяет срок сдачи и только потом оставляет заявку.</p>
        <div class="build-map-tags">
          <span>ЖК</span><span>Районы</span><span>Планировки</span><span>Ипотека</span><span>Ход строительства</span><span>Коммерция</span>
        </div>
      </div>
      <div class="build-site-map" aria-hidden="true">
        <div class="build-map-node build-map-node--main">
          <span>Главная</span>
          <strong>BuildPrime</strong>
        </div>
        <div class="build-map-connector"></div>
        <div class="build-map-row build-map-row--core">
          <span><b>Каталог ЖК</b><em>объекты, сроки, классы жилья</em></span>
          <span><b>Районы</b><em>локации, инфраструктура, транспорт</em></span>
          <span><b>Ипотека</b><em>ставки, программы, калькулятор</em></span>
        </div>
        <div class="build-map-connector build-map-connector--small"></div>
        <div class="build-map-row build-map-row--landing">
          <span>Планировки</span><span>Цены</span><span>Ход строительства</span><span>FAQ</span>
        </div>
        <div class="build-map-footer">126 посадочных страниц под 5 000 поисковых запросов</div>
      </div>
    </div>
  </section>

  <section class="build-section build-compare">
    <div class="build-wrap">
      <h2 class="build-title-center">Что изменили в SEO-системе</h2>
      <div class="build-compare-grid">
        <div class="build-compare-card build-compare-card--before">
          <h3>Было</h3>
          <ul>
            <li>Один общий раздел с объектами без глубокой SEO-структуры</li>
            <li>Мало посадочных под районы, классы жилья и планировки</li>
            <li>Дубли мета-тегов и слабая перелинковка между страницами</li>
            <li>Контент был рекламным, а не полезным для покупателя</li>
            <li>Отчётность показывала позиции, но не связь с заявками</li>
          </ul>
        </div>
        <div class="build-compare-divider" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="build-compare-card build-compare-card--after">
          <h3>Стало</h3>
          <ul>
            <li>126 посадочных страниц под разные сценарии выбора квартиры</li>
            <li>Семантическое ядро на 5 000 запросов с приоритизацией</li>
            <li>Техническая база: скорость, индексация, микроразметка, карта сайта</li>
            <li>Контент, который отвечает на вопросы о покупке и снижает сомнения</li>
            <li>Дашборд с позициями, трафиком, заявками и стоимостью лида</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="build-section build-process">
    <div class="build-wrap">
      <h2>Как строили рост органики</h2>
      <ol class="build-timeline">
        <li><span>01</span><div><strong>Технический аудит</strong><p>Проверили индексацию, скорость, дубли, редиректы, мета-теги, sitemap, robots и микроразметку объектов.</p></div></li>
        <li><span>02</span><div><strong>Семантика и структура</strong><p>Собрали 5 000 запросов и сгруппировали их по объектам, районам, планировкам, цене, ипотеке и этапам сделки.</p></div></li>
        <li><span>03</span><div><strong>Контент и посадочные</strong><p>Подготовили тексты, FAQ, блоки преимуществ, сценарии перелинковки и шаблоны для новых страниц.</p></div></li>
        <li><span>04</span><div><strong>Оптимизация конверсии</strong><p>Добавили CTA, формы, калькулятор ипотеки, быстрые переходы к планировкам и понятные блоки доверия.</p></div></li>
        <li><span>05</span><div><strong>Рост и аналитика</strong><p>Еженедельно отслеживали позиции, заявки, поведение пользователей и усиливали страницы с лучшим потенциалом.</p></div></li>
      </ol>
    </div>
  </section>

  <section class="build-section build-work">
    <div class="build-wrap">
      <h2>Основные направления работы</h2>
      <div class="build-work-grid">
        <article><div class="build-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 19V9l8-5 8 5v10" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 19v-6h6v6" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></div><h3>Страницы ЖК</h3><p>Обновили структуру объектов: цены, планировки, сроки, район, ход строительства и FAQ.</p></article>
        <article><div class="build-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M5 5h14v14H5z" stroke="currentColor" stroke-width="2"/><path d="M8 9h8M8 13h5M8 17h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Контент</h3><p>Подготовили экспертные статьи, районные гиды и блоки, которые закрывают возражения покупателей.</p></article>
        <article><div class="build-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 17l5-5 4 4 7-9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 20h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Позиции</h3><p>Вывели приоритетные запросы в ТОП за счёт структуры, ссылок и точной оптимизации страниц.</p></article>
        <article><div class="build-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M7 4h10v16H7z" stroke="currentColor" stroke-width="2"/><path d="M10 8h4M10 12h4M10 16h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Заявки</h3><p>Связали SEO с аналитикой: видим не только трафик, но и реальные обращения в отдел продаж.</p></article>
      </div>
    </div>
  </section>

  <section class="build-dashboard-section">
    <div class="build-wrap">
      <div class="build-dashboard">
        <div class="build-dashboard-copy">
          <h2>Дашборд показал, какие страницы реально приводят покупателей</h2>
          <p>Мы настроили отчётность по кластерам: позиции, CTR, органические визиты, заявки, стоимость лида и конверсия. Это помогло быстро перераспределять усилия на страницы с максимальным потенциалом продаж.</p>
        </div>
        <div class="build-dashboard-card" aria-hidden="true">
          <div class="build-dashboard-metrics">
            <div><span>Органика</span><strong>+450%</strong></div>
            <div><span>Заявки</span><strong>+168%</strong></div>
            <div><span>ТОП-3</span><strong>200+</strong></div>
          </div>
          <div class="build-chart">
            <i style="height: 42%"></i>
            <i style="height: 58%"></i>
            <i style="height: 50%"></i>
            <i style="height: 76%"></i>
            <i style="height: 68%"></i>
            <i style="height: 92%"></i>
            <i style="height: 82%"></i>
          </div>
          <div class="build-dashboard-pages">
            <div><span>ЖК бизнес-класса в Москве</span><b>ТОП-3</b></div>
            <div><span>Купить квартиру рядом с метро</span><b>ТОП-5</b></div>
            <div><span>Ипотека от застройщика</span><b>ТОП-4</b></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="build-stack">
    <div class="build-wrap build-stack-inner">
      <div>
        <h2>Инструменты проекта</h2>
        <p>Использовали SEO-аналитику, технический аудит, контент-планирование и сквозную оценку заявок.</p>
      </div>
      <div class="build-tags">
        <span>Google Search Console</span><span>Яндекс Вебмастер</span><span>Key Collector</span><span>Screaming Frog</span><span>GA4</span><span>Метрика</span><span>Looker Studio</span><span>Content plan</span>
      </div>
    </div>
  </section>

  <section class="build-cta">
    <div class="build-wrap build-cta-inner">
      <div>
        <h2>Хотите, чтобы сайт приводил заявки без постоянного роста рекламного бюджета?</h2>
        <p>Проведём SEO-аудит, найдём точки роста и покажем, какие страницы могут быстрее всего дать трафик и обращения.</p>
      </div>
      <button type="button" class="build-cta-btn" onclick="showMain();setTimeout(function(){scrollToSection('contact');},80)">Провести SEO-аудит</button>
    </div>
  </section>
</div>`
  },
  {
    tag: 'EdTech',
    title: 'MindUp: 20,000 пользователей за месяц',
    bg: 'linear-gradient(135deg,#3d1a10,#C45840)',
    theme: 'case-page-mind',
    heroBg: `linear-gradient(120deg, #3d1a10 0%, #8f3a26 56%, #f0a090 100%)`,
    contentClass: 'case-mind-content',
    heroExtra: `
      <p class="mind-hero-lead">Growth-запуск образовательной платформы: реферальная механика, performance-кампании и партнёрства с вузами</p>
      <div class="mind-hero-chips">
        <div class="mind-chip">EdTech</div><div class="mind-chip">Growth</div><div class="mind-chip">Referral</div><div class="mind-chip">1 месяц</div>
      </div>
    `,
    content: `
<div class="case-mind-page">
  <section class="mind-section mind-metrics" aria-label="Ключевые результаты">
    <div class="mind-stats-band">
      <div class="mind-wrap luxe-stats mind-stats">
        <h2 class="luxe-metrics-title">Результаты первого месяца</h2>
        <div class="luxe-stat luxe-stat--lead" data-animate style="--stat-delay: 0ms">
          <p class="luxe-stat-eyebrow">Главный результат</p>
          <p class="luxe-stat-val" aria-label="Двадцать тысяч пользователей">20k</p>
          <p class="luxe-stat-label">Новых пользователей за первый месяц запуска</p>
          <p class="luxe-stat-note">Студенты, молодые специалисты и преподаватели</p>
        </div>
        <div class="luxe-stats-row" role="list">
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 90ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">VIRAL</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ петля</p>
            </div>
            <p class="luxe-stat-val" aria-label="В двенадцать раз">×12</p>
            <p class="luxe-stat-label">Виральный коэффициент реферальной механики</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">обычная регистрация</em> → <strong class="luxe-stat-hint-to">рост через приглашения</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 170ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">CAC</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↓ стоимость</p>
            </div>
            <p class="luxe-stat-val" aria-label="Минус сорок два процента">-42<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Снижение стоимости регистрации</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">широкий таргет</em> → <strong class="luxe-stat-hint-to">точные сегменты</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 250ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">RET</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ вовлечение</p>
            </div>
            <p class="luxe-stat-val" aria-label="Тридцать один процент">31<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Вернулись к обучению в течение недели</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">разовый вход</em> → <strong class="luxe-stat-hint-to">привычка учиться</strong></p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="mind-section mind-brief">
    <div class="mind-wrap mind-brief-grid">
      <div>
        <h2>MindUp нужно было быстро набрать аудиторию без большого рекламного бюджета</h2>
        <p><strong>MindUp</strong> — образовательная платформа с короткими курсами по digital-навыкам. Продукт был готов к запуску, но у команды не было устойчивого канала привлечения: реклама быстро съедала бюджет, а органика и партнёрства ещё не были выстроены.</p>
        <ul class="mind-list">
          <li>Пользователи не понимали, какой курс выбрать первым</li>
          <li>Регистрация была линейной и не мотивировала приглашать друзей</li>
          <li>Performance-кампании работали слишком широко и дорого</li>
          <li>Партнёрства с вузами не были упакованы в понятное предложение</li>
        </ul>
      </div>
      <aside class="mind-brief-card">
        <p class="mind-brief-card-title">Параметры проекта</p>
        <dl>
          <div><dt>Клиент</dt><dd>MindUp</dd></div>
          <div><dt>Ниша</dt><dd>EdTech / digital skills</dd></div>
          <div><dt>Цель</dt><dd>Быстрый рост регистраций</dd></div>
          <div><dt>Фокус</dt><dd>Growth + referral + performance</dd></div>
          <div><dt>Срок</dt><dd>1 месяц</dd></div>
        </dl>
      </aside>
    </div>
  </section>

  <section class="mind-section mind-loop-section">
    <div class="mind-wrap mind-loop-grid">
      <div class="mind-loop-copy">
        <h2>Главной точкой роста стала учебная реферальная петля</h2>
        <p>Мы превратили приглашение друга в часть обучения: пользователь проходил стартовый модуль, получал бонус за приглашение и открывал доступ к дополнительным материалам вместе с другом.</p>
      </div>
      <div class="mind-growth-loop" aria-hidden="true">
        <div class="mind-loop-lines"></div>
        <div class="mind-loop-node mind-loop-node--main">
          <span>Growth loop</span>
          <strong>Стартовый курс</strong>
          <em>первый полезный результат</em>
        </div>
        <div class="mind-loop-ring">
          <span><b>01</b><strong>Регистрация</strong><em>skill-test за 2 минуты</em></span>
          <span><b>02</b><strong>Первый урок</strong><em>быстрая победа</em></span>
          <span><b>03</b><strong>Бонус</strong><em>доступ к материалам</em></span>
          <span><b>04</b><strong>Приглашение</strong><em>друг открывает курс</em></span>
        </div>
      </div>
    </div>
  </section>

  <section class="mind-section mind-compare">
    <div class="mind-wrap">
      <h2 class="mind-title-center">Что изменили в запуске</h2>
      <div class="mind-compare-grid">
        <div class="mind-compare-card mind-compare-card--before">
          <h3>Было</h3>
          <ul>
            <li>Обычная посадочная без сильного повода зарегистрироваться сейчас</li>
            <li>Реклама вела всех пользователей на один и тот же экран</li>
            <li>Реферальная программа существовала отдельно от обучения</li>
            <li>Партнёрам было сложно объяснить пользу платформы для студентов</li>
            <li>Не было быстрых экспериментов по сегментам и сообщениям</li>
          </ul>
        </div>
        <div class="mind-compare-divider" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="mind-compare-card mind-compare-card--after">
          <h3>Стало</h3>
          <ul>
            <li>Лендинг с понятным первым шагом: пройти бесплатный skill-test</li>
            <li>Отдельные связки под студентов, junior-специалистов и преподавателей</li>
            <li>Реферальная петля встроена в первые уроки и бонусную систему</li>
            <li>Партнёрский kit для вузов: презентация, письма, промокоды, гайд</li>
            <li>Еженедельные growth-спринты с быстрыми A/B-гипотезами</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="mind-section mind-process">
    <div class="mind-wrap">
      <h2>Как запускали рост за 4 недели</h2>
      <ol class="mind-timeline">
        <li><span>01</span><div><strong>Аудит продукта и аудитории</strong><p>Разобрали путь регистрации, первые уроки, мотивацию пользователей и сегменты с самым быстрым потенциалом.</p></div></li>
        <li><span>02</span><div><strong>Growth-гипотезы</strong><p>Собрали backlog экспериментов: skill-test, бонусы, рефералы, промокоды, UGC и партнёрские рассылки.</p></div></li>
        <li><span>03</span><div><strong>Лендинги и креативы</strong><p>Подготовили сегментированные посадочные страницы, объявления, email-цепочки и onboarding-сценарии.</p></div></li>
        <li><span>04</span><div><strong>Реферальный запуск</strong><p>Встроили приглашения в первые уроки, добавили бонусы и запустили кампанию среди студентов и вузов.</p></div></li>
      </ol>
    </div>
  </section>

  <section class="mind-section mind-work">
    <div class="mind-wrap">
      <h2>Основные направления работы</h2>
      <div class="mind-work-grid">
        <article><div class="mind-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 6h16v12H4z" stroke="currentColor" stroke-width="2"/><path d="M8 10h8M8 14h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Onboarding</h3><p>Упростили первый шаг: skill-test, подбор курса и персональная рекомендация.</p></article>
        <article><div class="mind-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM16 20a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke="currentColor" stroke-width="2"/><path d="M11 10l2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Referral</h3><p>Превратили приглашение друга в часть обучения и бонусной прогрессии.</p></article>
        <article><div class="mind-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 18l5-5 4 3 7-10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 21h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Performance</h3><p>Запустили отдельные рекламные связки под аудитории и мотивацию каждого сегмента.</p></article>
        <article><div class="mind-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 4l8 4-8 4-8-4 8-4Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M6 11v4c0 1.6 2.7 3 6 3s6-1.4 6-3v-4" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></div><h3>Partners</h3><p>Упаковали предложение для вузов: презентации, промокоды и сценарии коммуникации.</p></article>
      </div>
    </div>
  </section>

  <section class="mind-product-section">
    <div class="mind-wrap">
      <div class="mind-product">
        <div class="mind-product-copy">
          <h2>Первый экран стал не рекламой, а началом обучения</h2>
          <p>Вместо общего обещания мы предложили пользователю пройти короткий skill-test. После теста он получал персональный маршрут, бонус за приглашение друга и понятную причину вернуться к следующему уроку.</p>
        </div>
        <div class="mind-phone" aria-hidden="true">
          <div class="mind-phone-top"></div>
          <div class="mind-lesson-card mind-lesson-card--active"><span>01</span><b>Skill-test</b></div>
          <div class="mind-lesson-card"><span>02</span><b>Первый урок</b></div>
          <div class="mind-lesson-progress"><i style="width: 74%"></i></div>
          <div class="mind-phone-cta">Invite friend + bonus</div>
        </div>
      </div>
    </div>
  </section>

  <section class="mind-stack">
    <div class="mind-wrap mind-stack-inner">
      <div>
        <h2>Инструменты проекта</h2>
        <p>Собрали запуск из аналитики, креативов, реферальной логики и партнёрских материалов.</p>
      </div>
      <div class="mind-tags">
        <span>Growth backlog</span><span>A/B tests</span><span>Referral</span><span>Performance</span><span>Email chains</span><span>UTM analytics</span><span>Partner kit</span><span>Onboarding</span>
      </div>
    </div>
  </section>

  <section class="mind-cta">
    <div class="mind-wrap mind-cta-inner">
      <div>
        <h2>Хотите быстро проверить growth-гипотезы?</h2>
        <p>Разберём вашу воронку, найдём слабые места и предложим механику роста, которую можно протестировать уже в ближайший спринт.</p>
      </div>
      <button type="button" class="mind-cta-btn" onclick="showMain();setTimeout(function(){scrollToSection('contact');},80)">Обсудить рост</button>
    </div>
  </section>
</div>`
  },
  {
    tag: 'HealthTech',
    title: 'HealthCheck: 50 000 скачиваний за 2 месяца',
    bg: 'linear-gradient(135deg, #1a3d2e, #2d6e50)',
    theme: 'case-page-health',
    heroBg: `linear-gradient(120deg, #123428 0%, #2d6e50 56%, #63c58f 100%)`,
    contentClass: 'case-health-content',
    heroExtra: `
      <p class="health-hero-lead">Комплексный запуск мобильного HealthTech-приложения: ASO, performance, инфлюенсеры и удержание пользователей</p>
      <div class="health-hero-chips">
        <div class="health-chip">HealthTech</div><div class="health-chip">ASO</div><div class="health-chip">Mobile Growth</div><div class="health-chip">2 месяца</div>
      </div>
    `,
    content: `
<div class="case-health-page">
  <section class="health-section health-metrics" aria-label="Ключевые результаты">
    <div class="health-stats-band">
      <div class="health-wrap luxe-stats health-stats">
        <h2 class="luxe-metrics-title">Результаты продвижения приложения</h2>
        <div class="luxe-stat luxe-stat--lead" data-animate style="--stat-delay: 0ms">
          <p class="luxe-stat-eyebrow">Главный результат</p>
          <p class="luxe-stat-val" aria-label="Пятьдесят тысяч скачиваний">50k</p>
          <p class="luxe-stat-label">Установок за 2 месяца после запуска кампании</p>
          <p class="luxe-stat-note">App Store, Google Play и платные каналы привлечения</p>
        </div>
        <div class="luxe-stats-row" role="list">
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 90ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">CPI</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↓ стоимость</p>
            </div>
            <p class="luxe-stat-val" aria-label="Минус тридцать пять процентов">-35<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Снижение стоимости установки</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">широкий трафик</em> → <strong class="luxe-stat-hint-to">точные сегменты</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 170ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">ACT</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ активация</p>
            </div>
            <p class="luxe-stat-val" aria-label="Сорок один процент">41<small class="luxe-stat-unit">%</small></p>
            <p class="luxe-stat-label">Прошли первый health-check после установки</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">скачал</em> → <strong class="luxe-stat-hint-to">начал пользоваться</strong></p>
          </div>
          <div class="luxe-stat luxe-stat--mini" data-animate style="--stat-delay: 250ms" role="listitem">
            <div class="luxe-stat-head">
              <p class="luxe-stat-abbr">RATE</p>
              <p class="luxe-stat-trend luxe-stat-trend--up">↑ доверие</p>
            </div>
            <p class="luxe-stat-val" aria-label="Четыре целых семь десятых">4.7</p>
            <p class="luxe-stat-label">Средняя оценка приложения в сторах</p>
            <p class="luxe-stat-hint"><em class="luxe-stat-hint-from">мало отзывов</em> → <strong class="luxe-stat-hint-to">социальное доказательство</strong></p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="health-section health-brief">
    <div class="health-wrap health-brief-grid">
      <div>
        <h2>HealthCheck нужно было быстро набрать установки и доказать пользу приложения</h2>
        <p><strong>HealthCheck</strong> — мобильное приложение для отслеживания самочувствия, привычек, давления, сна и активности. Продукт был готов, но на старте ему не хватало доверия: пользователь осторожно относится к health-приложениям и не скачивает их без понятного сценария пользы.</p>
        <ul class="health-list">
          <li>Страница в сторах не объясняла, зачем приложение нужно каждый день</li>
          <li>Креативы говорили о функциях, но не показывали жизненные ситуации</li>
          <li>Не было связки между установкой, первым действием и повторным входом</li>
          <li>Отзывы и экспертные упоминания не были встроены в коммуникацию</li>
        </ul>
      </div>
      <aside class="health-brief-card">
        <p class="health-brief-card-title">Параметры проекта</p>
        <dl>
          <div><dt>Клиент</dt><dd>HealthCheck</dd></div>
          <div><dt>Ниша</dt><dd>HealthTech / mobile app</dd></div>
          <div><dt>Цель</dt><dd>Установки и активация</dd></div>
          <div><dt>Фокус</dt><dd>ASO + paid + influencers</dd></div>
          <div><dt>Срок</dt><dd>2 месяца</dd></div>
        </dl>
      </aside>
    </div>
  </section>

  <section class="health-section health-funnel-section">
    <div class="health-wrap health-funnel-grid">
      <div class="health-funnel-copy">
        <h2>Собрали воронку вокруг первого полезного действия</h2>
        <p>Главная задача была не просто получить установку, а довести человека до первого health-check. Поэтому мы связали ASO, рекламные креативы и onboarding одним обещанием: “понять состояние за 60 секунд”.</p>
      </div>
      <div class="health-funnel" aria-hidden="true">
        <div class="health-funnel-path"></div>
        <div class="health-funnel-step health-funnel-step--store"><span>01</span><strong>Стор</strong><em>скриншоты, отзывы, ASO</em></div>
        <div class="health-funnel-step health-funnel-step--install"><span>02</span><strong>Установка</strong><em>креатив под симптом</em></div>
        <div class="health-funnel-step health-funnel-step--check"><span>03</span><strong>Health-check</strong><em>результат за 60 секунд</em></div>
        <div class="health-funnel-step health-funnel-step--return"><span>04</span><strong>Возврат</strong><em>напоминание и привычка</em></div>
        <div class="health-funnel-result"><strong>41%</strong><span>прошли первый check после установки</span></div>
      </div>
    </div>
  </section>

  <section class="health-section health-compare">
    <div class="health-wrap">
      <h2 class="health-title-center">Что изменили в продвижении</h2>
      <div class="health-compare-grid">
        <div class="health-compare-card health-compare-card--before">
          <h3>Было</h3>
          <ul>
            <li>Общее описание функций без понятного повода скачать приложение</li>
            <li>Скриншоты в сторах не показывали сценарии ежедневного использования</li>
            <li>Платная реклама оптимизировалась только на установки</li>
            <li>Инфлюенсеры рассказывали о продукте без единого сообщения</li>
            <li>Первый экран приложения не подталкивал к health-check</li>
          </ul>
        </div>
        <div class="health-compare-divider" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="health-compare-card health-compare-card--after">
          <h3>Стало</h3>
          <ul>
            <li>ASO-страницы с ясным обещанием и сильными визуальными сценариями</li>
            <li>Креативы под разные боли: сон, стресс, давление, активность</li>
            <li>Оптимизация кампаний не только на установку, но и на активацию</li>
            <li>Инфлюенсерский kit с тезисами, сторис, промокодами и UTM-метками</li>
            <li>Onboarding, который доводит до первого полезного действия</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="health-section health-process">
    <div class="health-wrap">
      <h2>Как запускали продвижение за 8 недель</h2>
      <ol class="health-timeline">
        <li><span>01</span><div><strong>Аудит продукта и сторов</strong><p>Проверили ASO, карточки приложения, отзывы, конкурентов, onboarding и события аналитики.</p></div></li>
        <li><span>02</span><div><strong>Позиционирование и сценарии</strong><p>Собрали сегменты пользователей: сон, стресс, давление, активность, привычки и профилактика.</p></div></li>
        <li><span>03</span><div><strong>ASO и креативы</strong><p>Обновили название, описание, скриншоты, иконку, видео-превью и набор рекламных гипотез.</p></div></li>
        <li><span>04</span><div><strong>Трафик и инфлюенсеры</strong><p>Запустили paid-кампании, коллаборации с wellness-блогерами и ретаргетинг на активацию.</p></div></li>
        <li><span>05</span><div><strong>Оптимизация удержания</strong><p>Усилили push-сценарии, первый health-check и повторные касания после установки.</p></div></li>
      </ol>
    </div>
  </section>

  <section class="health-section health-work">
    <div class="health-wrap">
      <h2>Основные направления работы</h2>
      <div class="health-work-grid">
        <article><div class="health-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M8 4h8v16H8z" stroke="currentColor" stroke-width="2"/><path d="M11 8h2M10 16h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>ASO</h3><p>Обновили карточки App Store и Google Play, чтобы они продавали пользу, а не список функций.</p></article>
        <article><div class="health-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 14c3-8 5 8 8 0s5 8 8 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 5v14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Activation</h3><p>Сократили путь до первого health-check и сделали результат понятным уже в первые минуты.</p></article>
        <article><div class="health-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 21s7-4.4 7-11a7 7 0 0 0-14 0c0 6.6 7 11 7 11Z" stroke="currentColor" stroke-width="2"/><path d="M9 10h6M12 7v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Influence</h3><p>Подготовили сценарии для wellness-блогеров, врачей и lifestyle-авторов.</p></article>
        <article><div class="health-work-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 18l5-5 4 3 7-9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 21h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div><h3>Analytics</h3><p>Связали установки, активации, CPI, retention и качество каналов в одном отчёте.</p></article>
      </div>
    </div>
  </section>

  <section class="health-app-section">
    <div class="health-wrap">
      <div class="health-app">
        <div class="health-app-copy">
          <h2>Коммуникация стала спокойной, полезной и доказательной</h2>
          <p>Мы убрали тревожность из сообщений и сделали фокус на контроле состояния: пользователь видит простую диагностику, рекомендации и прогресс без медицинского давления.</p>
        </div>
        <div class="health-phone" aria-hidden="true">
          <div class="health-phone-top"></div>
          <div class="health-pulse"><span></span></div>
          <div class="health-score"><strong>86</strong><span>wellness score</span></div>
          <div class="health-card-row"><i></i><i></i><i></i></div>
          <div class="health-phone-cta">Start health-check</div>
        </div>
      </div>
    </div>
  </section>

  <section class="health-stack">
    <div class="health-wrap health-stack-inner">
      <div>
        <h2>Инструменты проекта</h2>
        <p>Соединили мобильную аналитику, ASO, креативные тесты и работу с каналами привлечения.</p>
      </div>
      <div class="health-tags">
        <span>App Store Connect</span><span>Google Play Console</span><span>ASO</span><span>Firebase</span><span>Meta Ads</span><span>Influencer kit</span><span>Retargeting</span><span>Push scenarios</span>
      </div>
    </div>
  </section>

  <section class="health-cta">
    <div class="health-wrap health-cta-inner">
      <div>
        <h2>Нужно вывести приложение на стабильный рост?</h2>
        <p>Проверим ASO, воронку активации и рекламные связки, чтобы понять, где дешевле получить качественные установки.</p>
      </div>
      <button type="button" class="health-cta-btn" onclick="showMain();setTimeout(function(){scrollToSection('contact');},80)">Обсудить запуск</button>
    </div>
  </section>
</div>`
  }
];

const PAGE_MAIN = 'main';
const PAGE_SERVICE = 'service';
const PAGE_CASE = 'case';

let timelineObserver = null;

// ==================== НАВИГАЦИЯ ====================
function showMain(pushState = true) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('mainPage').classList.add('active');
  window.scrollTo(0, 0);
  if (pushState) {
    history.pushState({ page: PAGE_MAIN }, '', '#main');
  }
}

function showService(index, pushState = true) {
  const s = services[index];
  document.getElementById('serviceTag').textContent = s.tag;
  document.getElementById('serviceTitle').textContent = s.title;
  document.getElementById('serviceHero').style.background = s.bg;
  document.getElementById('serviceContent').innerHTML = s.content;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('servicePage').classList.add('active');
  window.scrollTo(0, 0);
  if (pushState) {
    history.pushState({ page: PAGE_SERVICE, serviceIndex: index }, '', `#service-${index}`);
  }

  if (index === 1) {
    if (timelineObserver) timelineObserver.disconnect();
    setTimeout(() => {
      const timelineSection = document.querySelector('.branding-timeline');
      if (timelineSection) {
        timelineObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate');
            } else {
              entry.target.classList.remove('animate');
            }
          });
        }, { threshold: 0.3 });
        timelineObserver.observe(timelineSection);
      }
      if (window.brandingSlider) window.brandingSlider.init();
    }, 60);
  }
}

function showCase(index, pushState = true) {
  const c = cases[index];
  const casePage = document.getElementById('casePage');
  const caseHero = document.getElementById('caseHero');
  const caseContent = document.getElementById('caseContent');
  const caseHeroExtra = document.getElementById('caseHeroExtra');

  casePage.className = 'page';
  if (c.theme) casePage.classList.add(c.theme);

  document.getElementById('caseTag').textContent = c.tag;
  document.getElementById('caseTitle').textContent = c.title;
  caseHero.style.background = c.heroBg || c.bg;

  if (caseHeroExtra) {
    caseHeroExtra.innerHTML = c.heroExtra || '';
    caseHeroExtra.style.display = c.heroExtra ? 'block' : 'none';
  }

  caseContent.innerHTML = c.content;
  caseContent.className = c.contentClass ? `detail-content ${c.contentClass}` : 'detail-content';

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  casePage.classList.add('active');
  window.scrollTo(0, 0);

  if (c.theme === 'case-page-luxe' || c.theme === 'case-page-tech' || c.theme === 'case-page-grano' || c.theme === 'case-page-payflow' || c.theme === 'case-page-build' || c.theme === 'case-page-mind' || c.theme === 'case-page-health') {
    requestAnimationFrame(() => initLuxeCaseAnimations());
  }

  if (pushState) {
    history.pushState({ page: PAGE_CASE, caseIndex: index }, '', `#case-${index}`);
  }
}

function initLuxeCaseAnimations() {
  const blocks = document.querySelectorAll('.case-luxe-page .luxe-stat[data-animate], .case-tech-page .luxe-stat[data-animate], .case-grano-page .luxe-stat[data-animate], .case-payflow-page .luxe-stat[data-animate], .case-build-page .luxe-stat[data-animate], .case-mind-page .luxe-stat[data-animate], .case-health-page .luxe-stat[data-animate]');
  if (!blocks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('luxe-stat--in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  blocks.forEach((el) => observer.observe(el));
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

window.brandingSlider = (() => {
  const slides = [
    {
      before: 'content/case-brand-before-1.jpg',
      after: 'content/case-brand-after-1.jpg',
      caption: 'Проект для IT-стартапа: от шаблонного логотипа к запоминающейся айдентике'
    },
    {
      before: 'content/case-brand-before-2.jpg',
      after: 'content/case-brand-after-2.jpg',
      caption: 'Проект для кофейного бренда: от буквального знака к тёплой и узнаваемой системе'
    }
  ];

  let currentIndex = 0;

  function render() {
    const slideRoot = document.getElementById('sliderSlide');
    if (!slideRoot) return;

    const slide = slides[currentIndex];
    slideRoot.innerHTML = `
      <div class="compare-item">
        <div class="compare-images">
          <div class="before"><img src="${slide.before}" alt="До"><span>Было</span></div>
          <div class="after"><img src="${slide.after}" alt="После"><span>Стало</span></div>
        </div>
        <p class="compare-caption" id="sliderCaption">${slide.caption}</p>
      </div>
    `;
  }

  function go(direction) {
    currentIndex = (currentIndex + direction + slides.length) % slides.length;
    render();
  }

  function init() {
    const prev = document.getElementById('sliderPrev');
    const next = document.getElementById('sliderNext');
    const slideRoot = document.getElementById('sliderSlide');
    if (!prev || !next || !slideRoot) return;

    currentIndex = 0;
    render();

    prev.setAttribute('role', 'button');
    prev.setAttribute('tabindex', '0');
    next.setAttribute('role', 'button');
    next.setAttribute('tabindex', '0');

    prev.onclick = () => go(-1);
    next.onclick = () => go(1);
    prev.onkeydown = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        go(-1);
      }
    };
    next.onkeydown = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        go(1);
      }
    };
  }

  return { init };
})();

// ==================== ИЗМЕНЕНИЕ НАВИГАЦИИ ПРИ СКРОЛЛЕ ====================
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  nav.className = window.scrollY > 80 ? 'light' : 'transparent';
});

// ==================== СЛАЙД-ШОУ В БЛОКЕ "О НАС" ====================
const aboutImages = [
  'content/about-bg-1.jpg',
  'content/about-bg-2.jpg',
  'content/about-bg-3.jpg',
  'content/about-bg-4.jpg',
  'content/about-bg-5.jpg'
];

let currentImageIndex = 0;
const aboutBgImage = document.getElementById('aboutBgImage');

if (aboutBgImage) {
  aboutImages.forEach(src => { const img = new Image(); img.src = src; });
  setInterval(() => {
    currentImageIndex = (currentImageIndex + 1) % aboutImages.length;
    aboutBgImage.style.opacity = '0';
    setTimeout(() => {
      aboutBgImage.src = aboutImages[currentImageIndex];
      aboutBgImage.style.opacity = '1';
    }, 400);
  }, 5000);
}

// ==================== АККОРДЕОН FAQ ====================
document.addEventListener('click', function(e) {
  const header = e.target.closest('.faq-accordion-header');
  if (!header) return;
  const accordionItem = header.closest('.faq-accordion-item');
  if (!accordionItem) return;
  
  document.querySelectorAll('.faq-accordion-item').forEach(item => {
    if (item !== accordionItem) item.classList.remove('active');
  });
  accordionItem.classList.toggle('active');
});

// ==================== АНИМАЦИЯ ПРОЦЕССА ПРИ СКРОЛЛЕ ====================
const processSection = document.querySelector('#mainPage .process-steps');
if (processSection) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      } else {
        entry.target.classList.remove('animate');
      }
    });
  }, { threshold: 0.3 });
  observer.observe(processSection);
}

// ==================== ОБРАБОТКА КНОПОК БРАУЗЕРА НАЗАД/ВПЕРЁД ====================
window.addEventListener('popstate', (event) => {
  const state = event.state;
  if (!state) {
    showMain(false);
    return;
  }

  switch (state.page) {
    case PAGE_MAIN:
      showMain(false);
      break;
    case PAGE_SERVICE:
      if (typeof state.serviceIndex !== 'undefined' && services[state.serviceIndex]) {
        showService(state.serviceIndex, false);
      } else {
        showMain(false);
      }
      break;
    case PAGE_CASE:
      if (typeof state.caseIndex !== 'undefined' && cases[state.caseIndex]) {
        showCase(state.caseIndex, false);
      } else {
        showMain(false);
      }
      break;
    default:
      showMain(false);
  }
});

// Восстановление состояния при загрузке страницы
(function restoreFromHash() {
  const hash = window.location.hash;
  if (hash.startsWith('#service-')) {
    const index = parseInt(hash.substring(9), 10);
    if (!isNaN(index) && services[index]) {
      showService(index, false);
      history.replaceState({ page: PAGE_SERVICE, serviceIndex: index }, '', hash);
      return;
    }
  } else if (hash.startsWith('#case-')) {
    const index = parseInt(hash.substring(6), 10);
    if (!isNaN(index) && cases[index]) {
      showCase(index, false);
      history.replaceState({ page: PAGE_CASE, caseIndex: index }, '', hash);
      if (cases[index].theme === 'case-page-luxe') {
        requestAnimationFrame(() => initLuxeCaseAnimations());
      }
      return;
    }
  }
  // По умолчанию главная
  showMain(false);
  history.replaceState({ page: PAGE_MAIN }, '', '#main');
})();

// ==================== ОБРАБОТКА ФОРМЫ КОНТАКТОВ ====================
const contactForm = document.getElementById('contactForm');
const phoneInput = document.getElementById('phone');
const submitBtn = document.getElementById('submitBtn');
const formMessage = document.getElementById('formMessage');

// Форматирование телефона
if (phoneInput) {
  phoneInput.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 0) {
      if (value[0] === '8') {
        value = '7' + value.slice(1);
      }
      if (value[0] !== '7') {
        value = '7' + value;
      }
      
      let formatted = '+7';
      if (value.length > 1) {
        formatted += ' (' + value.slice(1, 4);
      }
      if (value.length > 4) {
        formatted += ') ' + value.slice(4, 7);
      }
      if (value.length > 7) {
        formatted += '-' + value.slice(7, 9);
      }
      if (value.length > 9) {
        formatted += '-' + value.slice(9, 11);
      }
      
      e.target.value = formatted;
    }
  });
}

// Валидация формы
function validateField(field) {
  const errorSpan = field.parentElement.querySelector('.error-message');
  let isValid = true;
  let errorMessage = '';
  
  if (field.hasAttribute('required') && !field.value.trim()) {
    isValid = false;
    errorMessage = 'Это поле обязательно';
  } else if (field.type === 'email' && field.value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(field.value)) {
      isValid = false;
      errorMessage = 'Введите корректный email';
    }
  } else if (field.type === 'tel' && field.value) {
    const phoneDigits = field.value.replace(/\D/g, '');
    if (phoneDigits.length < 11) {
      isValid = false;
      errorMessage = 'Введите полный номер телефона';
    }
  } else if (field.id === 'name' && field.value.length < 2) {
    isValid = false;
    errorMessage = 'Минимум 2 символа';
  }
  
  if (!isValid) {
    field.parentElement.classList.add('error');
    if (errorSpan) errorSpan.textContent = errorMessage;
  } else {
    field.parentElement.classList.remove('error');
    if (errorSpan) errorSpan.textContent = '';
  }
  
  return isValid;
}

// Валидация чекбокса
function validateCheckbox(checkbox) {
  const errorSpan = checkbox.closest('.checkbox-field').querySelector('.error-message');
  let isValid = checkbox.checked;
  
  if (!isValid) {
    checkbox.closest('.checkbox-field').classList.add('error');
    if (errorSpan) errorSpan.textContent = 'Необходимо согласие';
  } else {
    checkbox.closest('.checkbox-field').classList.remove('error');
    if (errorSpan) errorSpan.textContent = '';
  }
  
  return isValid;
}

// Добавляем обработчики валидации при вводе
if (contactForm) {
  const inputs = contactForm.querySelectorAll('input:not([type="checkbox"]), textarea, select');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.parentElement.classList.contains('error')) {
        validateField(input);
      }
    });
  });
  
  const privacyCheckbox = document.getElementById('privacy');
  if (privacyCheckbox) {
    privacyCheckbox.addEventListener('change', () => validateCheckbox(privacyCheckbox));
  }
}

// Обработка отправки формы
function submitForm(event) {
  event.preventDefault();
  
  if (!contactForm) return;
  
  let isFormValid = true;
  const inputs = contactForm.querySelectorAll('input:not([type="checkbox"]), textarea, select');
  const privacyCheckbox = document.getElementById('privacy');
  
  // Валидируем все поля
  inputs.forEach(input => {
    if (!validateField(input)) {
      isFormValid = false;
    }
  });
  
  // Валидируем чекбокс
  if (privacyCheckbox && !validateCheckbox(privacyCheckbox)) {
    isFormValid = false;
  }
  
  if (!isFormValid) {
    // Показываем сообщение об ошибке
    if (formMessage) {
      formMessage.className = 'form-message error';
      formMessage.textContent = 'Пожалуйста, исправьте ошибки в форме';
    }
    return;
  }
  
  // Показываем загрузку
  if (submitBtn) {
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
  }
  
  const formData = new FormData(contactForm);
  const payload = Object.fromEntries(formData.entries());

  fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
    .then(async (response) => {
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || 'Не удалось отправить заявку');
      }
      return result;
    })
    .then(() => {
      if (formMessage) {
        formMessage.className = 'form-message success';
        formMessage.textContent = 'Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в течение 2 часов.';
      }
      contactForm.reset();
      setTimeout(() => {
        if (formMessage) {
          formMessage.className = 'form-message';
          formMessage.textContent = '';
        }
      }, 5000);
    })
    .catch((err) => {
      if (formMessage) {
        formMessage.className = 'form-message error';
        formMessage.textContent = err.message || 'Ошибка отправки. Попробуйте позже.';
      }
    })
    .finally(() => {
      if (submitBtn) {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
      }
    });
}