document.addEventListener("DOMContentLoaded", function() {
    
    // 0. Вставляем плашку "Сайт в разработке" в самое начало страницы
    const devBanner = `
      <div style="background: #D4AF37; color: #071D38; text-align: center; padding: 10px; font-weight: bold; font-family: Arial, sans-serif; font-size: 14px; position: relative; z-index: 9999;">
        🚧 Сайт находится в стадии разработки и наполнения. Приносим извинения за возможные неудобства! 🚧
      </div>
    `;
    document.body.insertAdjacentHTML('afterbegin', devBanner);

    // 1. Вставляем шапку, меню и кнопки
    const headerHTML = `
      <header class="site-header">
        <img src="logo1.png" alt="Логотип АНО «Межрегиональный антикоррупционный центр»">
        <div class="site-title">АНО «Межрегиональный антикоррупционный центр»</div>
        <div class="site-subtitle">Помощь • Контроль • Взаимодействие</div>
        <div class="header-slogan">
          <span>Беда участника центра — наша проблема.</span>
          <span>Если проблему можно решить —</span>
          <span>мы найдем способ.</span>
        </div>
      </header>

      <nav class="main-nav">
        <a href="index.html" class="nav-home">Главная</a>
        <a href="o-centre.html" class="nav-centre">О центре</a>
        <a href="otkryt-priemnuyu.html" class="nav-priemnaya">Открыть приёмную</a>
        <a href="sozdat-napravlenie.html" class="nav-napravlenie">Создать направление</a>
        <a href="normativy.html" class="nav-normativy">Нормативы</a>
        <a href="kontakty.html" class="nav-kontakty">Контакты</a>
      </nav>

      <div class="cta-buttons">
        <a href="obrashchenie.html" class="cta-btn">Подать обращение</a>
        <a href="soobshchestvo.html" class="cta-btn">Стать участником</a>
      </div>
    `;
    document.getElementById("header-container").innerHTML = headerHTML;

    // 2. Вставляем подвал
    const footerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-nav">
            <a href="index.html">Главная</a>
            <a href="o-centre.html">О центре</a>
            <a href="otkryt-priemnuyu.html">Открыть приёмную</a>
            <a href="sozdat-napravlenie.html">Создать направление</a>
            <a href="normativy.html">Нормативы</a>
            <a href="kontakty.html">Контакты</a>
            <a href="politika.html">Политика конфиденциальности</a>
          </div>
          <div class="contact-info">
            <div class="org-name">АНО «Межрегиональный антикоррупционный центр»</div>
            <p style="font-size:0.9rem; opacity:0.75; margin:0 0 0.75rem;">350049, г. Краснодар, ул. им. Котовского, д. 115, кв. 29</p>
            <p><a href="tel:+79282550311">+7 (928) 255-03-11</a></p>
            <p><a href="mailto:info@anomaz.ru">info@anomaz.ru</a></p>
          </div>
          <div class="copyright">© 2026 АНО «Межрегиональный антикоррупционный центр». Все права защищены.</div>
        </div>
      </footer>
    `;
    document.getElementById("footer-container").innerHTML = footerHTML;

    // 3. Подсвечиваем активную ссылку
    const page = window.location.pathname.split("/").pop();
    if (page === "index.html" || page === "") document.querySelector(".nav-home")?.classList.add("active");
    if (page === "o-centre.html") document.querySelector(".nav-centre")?.classList.add("active");
    if (page === "otkryt-priemnuyu.html") document.querySelector(".nav-priemnaya")?.classList.add("active");
    if (page === "sozdat-napravlenie.html") document.querySelector(".nav-napravlenie")?.classList.add("active");
    if (page === "normativy.html") document.querySelector(".nav-normativy")?.classList.add("active");
    if (page === "kontakty.html") document.querySelector(".nav-kontakty")?.classList.add("active");
});