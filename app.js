(function () {
    const topNav = document.getElementById("top-nav");
    window.addEventListener("scroll", () => {
      if (!topNav) return;
      topNav.classList.toggle("scrolled", window.scrollY > 60);
      topNav.classList.toggle("mob-compact", window.innerWidth <= 768 && window.scrollY > 40);
    }, { passive: true });
  
    const sl = String.fromCharCode(47);
    const tgBase = "https:" + sl + sl + "t.me" + sl + "vgostihome";
    const tgChan = "https:" + sl + sl + "t.me" + sl + "vgosti_home";
    document.querySelectorAll(".js-tg-link").forEach(a => a.href = tgBase);
    document.querySelectorAll(".js-tg-chan").forEach(a => a.href = tgChan);
  
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
    const houses = [
        {
          title: "Гостевой дом на ул. Брусянской, 14",
          area: "Брусянская, 14",
          addr: "Банкетный зал 50 м², до 30 персон, финская сауна, спальные комнаты, парковка на 12–14 машин",
          cap: 30,
          priceText: "от 17 000 ₽/сут.",
          tags: ["Зал 50 м²", "До 30 персон", "Финская сауна", "Парковка 12–14 авто"],
          imgs: ["./1.jpg", "./2.jpg", "./3.jpg", "./4.jpg", "./5.jpg", "./6.jpg", "./7.jpg"]
        },
        {
          title: "Банкетный зал 50 м² (Брусянская, 14)",
          area: "Брусянская, 14",
          addr: "Светлый зал для дней рождения, свадеб, юбилеев и корпоративов с банкетной мебелью и музыкой",
          cap: 30,
          priceText: "Входит в аренду",
          tags: ["До 30 гостей", "Музыка и ТВ", "Укомплектованная кухня"],
          imgs: ["./4.jpg", "./2.jpg", "./3.jpg"]
        },
        {
          title: "Финская сауна и спальни (Брусянская, 14)",
          area: "Брусянская, 14",
          addr: "Сауна из натурального дерева, уютные спальные комнаты со свежим бельём и полотенцами",
          cap: 30,
          priceText: "Входит в аренду",
          tags: ["Финская сауна", "Спальни для гостей", "Свежее бельё"],
          imgs: ["./5.jpg", "./6.jpg", "./7.jpg"]
        },
        {
          title: "Домик Луна на ул. Даманцев, 14",
          area: "Даманцев, 14",
          addr: "Просторный банкетный зал 60 м², до 35 персон, 3 спальни, оборудованная кухня, ванная, парковка на 12–14 машин",
          cap: 35,
          priceText: "от 17 000 ₽/сут.",
          tags: ["Зал 60 м²", "До 35 персон", "3 спальни и кухня", "Парковка 12–14 авто"],
          imgs: ["./10.jpg", "./9.jpg", "./13.jpg", "./14.jpg", "./15.jpg", "./16.jpg", "./8.jpg", "./11.jpg", "./12.jpg"]
        },
        {
          title: "Банкетный зал 60 м² и кухня (Даманцев, 14)",
          area: "Даманцев, 14",
          addr: "Просторная банкетная зона для больших компаний до 35 гостей, современная кухня и вся посуда",
          cap: 35,
          priceText: "Входит в аренду",
          tags: ["Зал 60 м²", "До 35 персон", "Оборудованная кухня"],
          imgs: ["./9.jpg", "./10.jpg", "./8.jpg"]
        },
        {
          title: "Три спальни, ванная и терраса (Даманцев, 14)",
          area: "Даманцев, 14",
          addr: "Три изолированные спальные комнаты для комфортной ночёвки гостей, просторная ванная и зона отдыха",
          cap: 35,
          priceText: "Входит в аренду",
          tags: ["3 спальни", "Ванная комната", "Закрытая территория"],
          imgs: ["./13.jpg", "./14.jpg", "./15.jpg", "./16.jpg", "./11.jpg", "./12.jpg"]
        }
      ];
      let activeArea = "Все", activeSort = "default", currentHouseCard = houses[0], currentImgIdx = 0;
      const grid = document.getElementById("catalog-grid");
      const modal = document.getElementById("qv-modal");
    
      modal.innerHTML =
        '<div class="lb-top-bar">' +
          '<div class="lb-counter" id="lb-counter">1 / ' + houses[0].imgs.length + '</div>' +
          '<div class="lb-info-pill" id="lb-title">Гостевой дом</div>' +
          '<button type="button" class="lb-close-btn" id="lb-close" title="Закрыть (Esc)">×</button>' +
        '</div>' +
        '<div class="lb-stage" id="lb-stage">' +
          '<button type="button" class="lb-nav prev" id="lb-prev">‹</button>' +
          '<img id="lb-img" src="" alt="" />' +
          '<button type="button" class="lb-nav next" id="lb-next">›</button>' +
        '</div>' +
        '<div class="lb-bottom-bar">' +
          '<div class="lb-thumbs" id="lb-thumbs"></div>' +
          '<button type="button" class="btn-solid" id="lb-book-btn">Рассчитать этот дом</button>' +
        '</div>';
    
      function renderLightboxSlide(idx, dir) {
        const imgs = currentHouseCard.imgs;
        currentImgIdx = (idx + imgs.length) % imgs.length;
        const imgEl = document.getElementById("lb-img");
        const counterEl = document.getElementById("lb-counter");
        const thumbsEl = document.getElementById("lb-thumbs");
    
        const shift = dir ? dir * 18 : 0;
        imgEl.style.opacity = "0";
        imgEl.style.transform = "translateX(" + shift + "px) scale(0.98)";
        setTimeout(() => {
          imgEl.src = imgs[currentImgIdx];
          imgEl.style.opacity = "1";
          imgEl.style.transform = "translateX(0) scale(1)";
        }, 120);
    
        counterEl.textContent = (currentImgIdx + 1) + " / " + imgs.length;
        thumbsEl.innerHTML = imgs.map((s, i) =>
          '<img src="' + s + '" class="' + (i === currentImgIdx ? "active" : "") + '" data-i="' + i + '" />'
        ).join("");
        thumbsEl.querySelectorAll("img").forEach(t => {
          t.onclick = (e) => { e.stopPropagation(); renderLightboxSlide(+t.dataset.i, +t.dataset.i > currentImgIdx ? 1 : -1); };
        });
        const activeThumb = thumbsEl.querySelector("img.active");
        if (activeThumb) activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
      function openHouseModal(item) {
        currentHouseCard = item;
        document.getElementById("lb-title").textContent = item.title + " • " + item.priceText;
        renderLightboxSlide(0, 0);
        modal.classList.add("open");
        document.body.classList.add("modal-open");
      }
    
      function closeLightbox() {
        modal.classList.remove("open");
        document.body.classList.remove("modal-open");
      }
    
      document.getElementById("lb-close").onclick = closeLightbox;
      document.getElementById("lb-prev").onclick = (e) => { e.stopPropagation(); renderLightboxSlide(currentImgIdx - 1, -1); };
      document.getElementById("lb-next").onclick = (e) => { e.stopPropagation(); renderLightboxSlide(currentImgIdx + 1, 1); };
      document.getElementById("lb-stage").onclick = (e) => { if (e.target.id === "lb-stage") closeLightbox(); };
    
      let touchStartX = 0;
      const stageEl = document.getElementById("lb-stage");
      stageEl.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
      stageEl.addEventListener("touchend", (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 40) renderLightboxSlide(currentImgIdx + (diff > 0 ? 1 : -1), diff > 0 ? 1 : -1);
      }, { passive: true });
    
      document.addEventListener("keydown", (e) => {
        if (!modal.classList.contains("open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") renderLightboxSlide(currentImgIdx + 1, 1);
        if (e.key === "ArrowLeft") renderLightboxSlide(currentImgIdx - 1, -1);
      });
      let selectedHouse = "Брусянская, 14", weekdayRate = 17000, weekendRate = 25000, dayMode = "auto";
      let animTarget = 20, smoothPos = 20, smoothVel = 0;
    
      const rng120 = document.getElementById("days-range");
      const dInEl = document.getElementById("b-in");
      const dOutEl = document.getElementById("b-out");
      const priceEl = document.getElementById("total-price");
      const oldPriceEl = document.getElementById("old-price");
      const houseSelect = document.getElementById("b-house");
    
      function fmtDate(d) {
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      }
    
      const today = new Date();
      const out1 = new Date(today); out1.setDate(today.getDate() + 1);
      if (dInEl) dInEl.value = fmtDate(today);
      if (dOutEl) dOutEl.value = fmtDate(out1);
    
      function pulsePrice() {
        if (!priceEl) return;
        priceEl.style.transform = "scale(1.04)";
        setTimeout(() => { priceEl.style.transform = "scale(1)"; }, 180);
      }
    
      function isWeekendDate(dateStr) {
        if (!dateStr) return false;
        const [y, m, d] = dateStr.split("-").map(Number);
        const wd = new Date(y, m - 1, d).getDay();
        return wd === 5 || wd === 6;
      }
    
      function getCalcState(guestsVal) {
        const guests = Math.max(10, Math.min(35, Math.round(guestsVal)));
        let days = 1;
        if (dInEl && dOutEl && dInEl.value && dOutEl.value) {
          const [y1, m1, d1] = dInEl.value.split("-").map(Number);
          const [y2, m2, d2] = dOutEl.value.split("-").map(Number);
          days = Math.max(1, Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000));
        }
        const useWeekend = dayMode === "weekend" || (dayMode === "auto" && isWeekendDate(dInEl ? dInEl.value : ""));
        const baseDayRate = useWeekend ? weekendRate : weekdayRate;
        const extraGuests = guests > 20 ? (guests - 20) * 500 : 0;
    
        let onceOpts = 0;
        const selectedNames = [];
        document.querySelectorAll(".calc-opt").forEach(c => {
          const lbl = c.closest("label");
          if (lbl) lbl.classList.toggle("checked-card", c.checked);
          if (c.checked) {
            if (c.dataset.once) onceOpts += +c.dataset.once;
            if (c.dataset.optname) selectedNames.push(c.dataset.optname);
          }
        });
    
        const rawTotal = baseDayRate * days + extraGuests + onceOpts;
        const total = days >= 2 ? Math.round(rawTotal * 0.9) : rawTotal;
        return { guests, days, useWeekend, rawTotal, total, selectedNames };
      }
    
      function updateCalc(guestsVal) {
        const st = getCalcState(guestsVal);
        document.getElementById("days-val").textContent = st.guests + " персон";
        const discEl = document.getElementById("discount-info");
    
        if (st.days >= 2) {
          priceEl.textContent = st.total.toLocaleString("ru-RU") + " ₽";
          oldPriceEl.textContent = st.rawTotal.toLocaleString("ru-RU") + " ₽";
          discEl.textContent = "Скидка 10% за аренду от 2 суток! • " + (st.useWeekend ? "Тариф выходного дня" : "Тариф буднего дня");
        } else {
          priceEl.textContent = st.total.toLocaleString("ru-RU") + " ₽";
          oldPriceEl.textContent = "";
          discEl.textContent = (st.useWeekend ? "Тариф выходного дня (Пт–Сб)" : "Тариф буднего дня (Вс–Чт)") + " • Парковка на 12–14 машин включена";
        }
        document.getElementById("sum-desc").textContent = "ул. " + selectedHouse + " • " + st.days + " сут. • " + st.guests + " персон";
      }
      function handleDateChange() {
        if (dInEl && dOutEl && dInEl.value && dOutEl.value) {
          const [y1, m1, d1] = dInEl.value.split("-").map(Number);
          const [y2, m2, d2] = dOutEl.value.split("-").map(Number);
          if (new Date(y2, m2 - 1, d2) <= new Date(y1, m1 - 1, d1)) {
            const nextD = new Date(y1, m1 - 1, d1 + 1);
            dOutEl.value = fmtDate(nextD);
          }
        }
        updateCalc(animTarget);
        pulsePrice();
      }
    
      if (dInEl) dInEl.addEventListener("change", handleDateChange);
      if (dOutEl) dOutEl.addEventListener("change", handleDateChange);
    
      if (rng120) {
        rng120.style.display = "none";
        const wrap = document.createElement("div");
        wrap.style.cssText = "position:relative;height:36px;display:flex;align-items:center;cursor:pointer;user-select:none;touch-action:none;";
        const rail = document.createElement("div");
        rail.style.cssText = "position:relative;width:100%;height:7px;border-radius:99px;background:#e4e4e7;overflow:hidden;";
        const barFill = document.createElement("div");
        barFill.style.cssText = "width:100%;height:100%;background:var(--accent);transform-origin:left center;will-change:transform;";
        const knob = document.createElement("div");
        knob.style.cssText = "position:absolute;top:50%;left:0;width:24px;height:24px;border-radius:50%;background:var(--accent);border:3px solid #fff;box-shadow:0 4px 12px rgba(27,107,90,0.42);will-change:transform;pointer-events:none;";
        rail.appendChild(barFill);
        wrap.appendChild(rail);
        wrap.appendChild(knob);
        rng120.parentNode.insertBefore(wrap, rng120);
    
        let drag = false, lastUiGuests = 20;
        const moveToX = (clientX) => {
          const rect = rail.getBoundingClientRect();
          const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
          animTarget = 10 + ratio * 25;
          const rnd = Math.round(animTarget);
          if (rnd !== lastUiGuests) { lastUiGuests = rnd; updateCalc(rnd); }
        };
    
        wrap.addEventListener("pointerdown", (e) => { drag = true; wrap.setPointerCapture(e.pointerId); moveToX(e.clientX); });
        wrap.addEventListener("pointermove", (e) => { if (drag) moveToX(e.clientX); });
        wrap.addEventListener("pointerup", () => { drag = false; });
    
        (function butter120() {
          const force = (animTarget - smoothPos) * 0.14;
          smoothVel = (smoothVel + force) * 0.72;
          smoothPos += smoothVel;
          const ratio = Math.min(Math.max((smoothPos - 10) / 25, 0), 1);
          const w = rail.offsetWidth || 300;
          barFill.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
          knob.style.transform = "translate3d(" + (ratio * w - 12).toFixed(2) + "px, -50%, 0)" + (drag ? " scale(1.18)" : "");
          requestAnimationFrame(butter120);
        })();
      }
      function selectHouseByName(hName) {
        document.querySelectorAll("#apt-pills .pill").forEach(p => {
          const match = p.dataset.house === hName;
          p.classList.toggle("active", match);
          if (match) {
            selectedHouse = p.dataset.house;
            weekdayRate = +p.dataset.weekday;
            weekendRate = +p.dataset.weekend;
          }
        });
        if (houseSelect) houseSelect.value = selectedHouse;
      }
    
      function goToBooking(item) {
        closeLightbox();
        if (item) selectHouseByName(item.area);
        updateCalc(animTarget);
        pulsePrice();
        document.getElementById("calc").scrollIntoView({ behavior: "smooth" });
      }
    
      document.getElementById("lb-book-btn").onclick = () => goToBooking(currentHouseCard);
    
      function renderCatalog() {
        let list = houses.filter(h => activeArea === "Все" || h.area === activeArea);
        if (activeSort === "asc") list.sort((a, b) => a.cap - b.cap);
        if (activeSort === "desc") list.sort((a, b) => b.cap - a.cap);
    
        grid.innerHTML = list.map(h =>
          '<div class="card" data-idx="' + houses.indexOf(h) + '">' +
            '<div class="card-img-box"><span class="area-badge">' + h.area + ' • ' + h.imgs.length + ' фото</span><img src="' + h.imgs[0] + '" alt="' + h.title + '" /></div>' +
            '<div class="card-body"><div><h3>' + h.title + '</h3><div class="card-addr">' + h.addr + '</div>' +
            '<div class="card-tags">' + h.tags.map(t => '<span>' + t + '</span>').join("") + '</div></div>' +
            '<div class="card-foot"><span class="card-price">' + h.priceText + '</span>' +
            '<button type="button" class="btn-nav js-pick-house">Выбрать</button></div></div></div>'
        ).join("");
    
        grid.querySelectorAll(".card").forEach(card => {
          const item = houses[+card.dataset.idx];
          card.querySelector(".card-img-box").onclick = () => openHouseModal(item);
          card.querySelector("h3").onclick = () => openHouseModal(item);
          card.querySelector(".js-pick-house").onclick = (e) => { e.stopPropagation(); goToBooking(item); };
        });
      }
    
      document.querySelectorAll("#area-tabs .pill").forEach(btn => btn.onclick = () => {
        document.querySelectorAll("#area-tabs .pill").forEach(x => x.classList.remove("active"));
        btn.classList.add("active"); activeArea = btn.dataset.area; renderCatalog();
      });
      document.getElementById("cat-sort").onchange = (e) => { activeSort = e.target.value; renderCatalog(); };
      renderCatalog();
    
      document.querySelectorAll("#apt-pills .pill").forEach(b => b.onclick = () => {
        selectHouseByName(b.dataset.house);
        updateCalc(animTarget); pulsePrice();
      });
    
      if (houseSelect) {
        houseSelect.onchange = () => {
          selectHouseByName(houseSelect.value);
          updateCalc(animTarget); pulsePrice();
        };
      }
    
      document.querySelectorAll("#guests-pills .pill").forEach(b => b.onclick = () => {
        document.querySelectorAll("#guests-pills .pill").forEach(x => x.classList.remove("active"));
        b.classList.add("active"); dayMode = b.dataset.daytype;
        updateCalc(animTarget); pulsePrice();
      });
    
      document.querySelectorAll(".calc-opt").forEach(c => c.onchange = () => { updateCalc(animTarget); pulsePrice(); });
      document.querySelectorAll("img").forEach(im => { im.onerror = function () { if (!this.dataset.f) { this.dataset.f = "1"; this.src = "./1.jpg"; } }; });
      updateCalc(20);
    
      document.getElementById("book-form").onsubmit = (e) => {
        e.preventDefault();
        const st = getCalcState(animTarget);
        const phone = document.getElementById("b-phone").value;
        const optsTxt = st.selectedNames.length ? st.selectedNames.join(", ") : "без допуслуг";
        const msg = "Здравствуйте! Хочу забронировать дом ВГОСТИ в Екатеринбурге:\n" +
          "Дом: ул. " + selectedHouse + "\n" +
          "Даты: " + dInEl.value + " — " + dOutEl.value + " (" + st.days + " сут.)\n" +
          "Гости: " + st.guests + " персон\n" +
          "Допуслуги: " + optsTxt + "\n" +
          "Итого по расчёту: " + st.total.toLocaleString("ru-RU") + " ₽\n" +
          "Телефон: " + phone;
        document.getElementById("book-msg").textContent = "Расчёт готов! Открываем Telegram для отправки менеджеру...";
        window.open(tgBase + "?text=" + encodeURIComponent(msg), "_blank");
      };
      const revealTargets = document.querySelectorAll(".sec-head, .card, .adv-card, .panel, .summary, .rev-card, .faq-item, .map-card");
      revealTargets.forEach((el, idx) => {
        el.classList.add("reveal");
        el.style.transitionDelay = ((idx % 4) * 0.08) + "s";
      });
    
      if ("IntersectionObserver" in window) {
        const revObs = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add("in-view");
            else entry.target.classList.remove("in-view");
          });
        }, { threshold: 0.12 });
        revealTargets.forEach(el => revObs.observe(el));
      } else {
        revealTargets.forEach(el => el.classList.add("in-view"));
      }
      const mBase = "https:" + sl + sl + "yandex.ru" + sl + "maps" + sl;
      const routeBtn = document.getElementById("map-route-btn");
      const addrBtns = document.querySelectorAll(".map-addr-btn");
      const mapEl = document.getElementById("leaflet-map");
    
      const housesGeo = {
        "1": {
          coords: [56.800104, 60.748391],
          title: "Дом №1 — ул. Брусянская, 14",
          desc: "Екатеринбург, Лечебный мкр. • Банкетный зал 50 м², до 30 персон",
          route: mBase + "?text=" + encodeURIComponent("Екатеринбург, Брусянская улица, 14")
        },
        "2": {
          coords: [56.799769, 60.746864],
          title: "Дом №2 — Домик Луна",
          desc: "Екатеринбург, Лечебный мкр., ул. Даманцев, 14 • Зал 60 м², до 35 персон",
          route: mBase + "?text=" + encodeURIComponent("Екатеринбург, улица Даманцев, 14")
        }
      };
      if (routeBtn) routeBtn.href = housesGeo["1"].route;

      function initLeafletMap() {
        if (!mapEl || typeof L === "undefined") return;
        const lMap = L.map("leaflet-map", {
          attributionControl: false,
          zoomControl: false,
          dragging: true,
          touchZoom: true,
          doubleClickZoom: true,
          boxZoom: true,
          scrollWheelZoom: false
        }).setView([56.799936, 60.747628], 17);
    
        L.control.zoom({ position: "topright" }).addTo(lMap);
    
          
          
          
    
        const arcgisUrl = "https:" + sl + sl + "server.arcgisonline.com" + sl + "ArcGIS" + sl + "rest" + sl + "services" + sl + "World_Street_Map" + sl + "MapServer" + sl + "tile" + sl + "{z}" + sl + "{y}" + sl + "{x}";
        L.tileLayer(arcgisUrl, {
          maxZoom: 18,
          attribution: "&copy; Esri &mdash; Source: Esri, HERE, Garmin, OpenStreetMap"
        }).addTo(lMap);
        const icon1 = L.divIcon({
          className: "",
          html: '<div class="vg-pin">Дом №1 • Брусянская, 14</div>',
          iconSize: new Array(174, 32),
          iconAnchor: new Array(87, 16)
        });
        const icon2 = L.divIcon({
          className: "",
          html: '<div class="vg-pin is-amber">Домик Луна • Даманцев, 14</div>',
          iconSize: new Array(184, 32),
          iconAnchor: new Array(92, 16)
        });
    
        const markers = {
          "1": L.marker(housesGeo["1"].coords, { icon: icon1 }).addTo(lMap)
            .bindPopup("<strong>" + housesGeo["1"].title + "</strong><br>" + housesGeo["1"].desc),
          "2": L.marker(housesGeo["2"].coords, { icon: icon2 }).addTo(lMap)
            .bindPopup("<strong>" + housesGeo["2"].title + "</strong><br>" + housesGeo["2"].desc)
        };
    
        addrBtns.forEach(btn => {
          btn.onclick = () => {
            addrBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const key = btn.dataset.house;
            const item = housesGeo[key];
            if (item) {
              if (routeBtn) routeBtn.href = item.route;
              lMap.flyTo(item.coords, 17, { duration: 0.9 });
              if (markers[key]) markers[key].openPopup();
            }
        };
      });
    
      setTimeout(() => {
        lMap.invalidateSize();
      }, 200);
      window.addEventListener("resize", () => {
        lMap.invalidateSize();
      }, { passive: true });
    }
    
      if (mapEl) {
        const cdnRoot = "https:" + sl + sl + "unpkg.com" + sl + "leaflet@1.9.4" + sl + "dist" + sl;
        const lCss = document.createElement("link");
        lCss.rel = "stylesheet";
        lCss.href = cdnRoot + "leaflet.css";
        document.head.appendChild(lCss);
    
        const lJs = document.createElement("script");
        lJs.src = cdnRoot + "leaflet.js";
        lJs.onload = initLeafletMap;
        document.body.appendChild(lJs);
      }
      const cBox = document.getElementById("chat-box");
      const cToggle = document.getElementById("chat-toggle");
      const cClose = document.getElementById("chat-close");
      const cMsgs = document.getElementById("chat-msgs");
      const cForm = document.getElementById("chat-form");
      const cInput = document.getElementById("chat-input");
    
      if (cToggle && cBox) {
        cToggle.onclick = () => cBox.classList.toggle("open");
        if (cClose) cClose.onclick = () => cBox.classList.remove("open");
    
        const smartAssistantReply = (rawText) => {
          const q = rawText.toLowerCase();
    
          if (
            q.includes("доставк") || q.includes("ед") || q.includes("еду") ||
            q.includes("курьер") || q.includes("кейтеринг") || q.includes("шашлык") ||
            q.includes("алкогол") || q.includes("напитк") || q.includes("своим")
          ) {
            return "Да, можно привозить свою еду и напитки, заказывать доставку курьером (дома в черте Екатеринбурга, курьеры приезжают без проблем) или оформить банкетную сервировку и фуршет через нас.";
          }
    
          if (
            q.includes("отоплен") || q.includes("тепл") || q.includes("холод") ||
            q.includes("зим") || q.includes("греет") || q.includes("жарк")
          ) {
            return "Оба дома круглогодичные и полностью отапливаются (тёплые полы и радиаторы) — даже в сильные морозы в банкетном зале и спальнях комфортно и тепло.";
          }
    
          if (
            q.includes("стоит") || q.includes("стоимость") || q.includes("цена") ||
            q.includes("прайс") || q.includes("почем") || q.includes("почём") ||
            q.includes("бюджет") || q.includes("расчет") || q.includes("расчёт")
          ) {
            return "Аренда дома в будни от 17 000 ₽, в выходные от 25 000 ₽ (зависит от числа гостей и допуслуг). Точную сумму можно сразу прикинуть в калькуляторе на сайте или уточнить в Telegram.";
          }
          if (
            q.includes("дат") || q.includes("свободн") || q.includes("забронир") ||
            q.includes("бронь") || q.includes("числ") || q.includes("январ") ||
            q.includes("декабр") || q.includes("выходн")
          ) {
            return "Актуальный календарь свободных дат и бронь по предоплате уточняются напрямую у менеджера — напишите в Telegram, ответим за пару минут.";
          }
    
          if (
            q.includes("залог") || q.includes("депозит") || q.includes("правил") ||
            q.includes("музык") || q.includes("шум") || q.includes("посуд") ||
            q.includes("мангал") || q.includes("парковк") || q.includes("саун") || q.includes("бан")
          ) {
            return "У каждого дома своя парковка на 12–14 машин, мангальная зона, посуда, финская сауна и охраняемая территория. Детали по залогу и времени громкой музыки уточнит менеджер.";
          }
    
          if (
            q.includes("вместим") || q.includes("персон") || q.includes("человек") ||
            q.includes("зал") || q.includes("спальн") || q.includes("брусянск") ||
            q.includes("даманцев") || q.includes("луна")
          ) {
            return "У нас два просторных дома в Екатеринбурге: на ул. Брусянской, 14 (зал 50 м², до 30 персон) и «Домик Луна» на ул. Даманцев, 14 (зал 60 м², до 35 персон). В обоих домах есть отдельные спальни.";
          }
    
          return "Чтобы не ошибиться с деталями, лучше уточнить этот момент напрямую у менеджера в Telegram — он на связи 24/7.";
        };
    
        const appendChat = (text) => {
          if (!text.trim()) return;
          const u = document.createElement("div");
          u.className = "msg-user";
          u.textContent = text;
          cMsgs.appendChild(u);
          cMsgs.scrollTop = cMsgs.scrollHeight;
    
          setTimeout(() => {
            const b = document.createElement("div");
            b.className = "msg-bot";
            b.style.whiteSpace = "pre-line";
            b.textContent = smartAssistantReply(text);
            const link = document.createElement("a");
            link.href = tgBase;
            link.target = "_blank";
            link.className = "msg-tg-btn";
            link.textContent = "Написать в Telegram";
            b.appendChild(document.createElement("br"));
            b.appendChild(link);
            cMsgs.appendChild(b);
            cMsgs.scrollTop = cMsgs.scrollHeight;
          }, 240);
        };
    
        document.querySelectorAll(".chat-chip").forEach(ch => {
          ch.onclick = () => appendChat(ch.dataset.q || ch.textContent);
        });
    
        if (cForm) {
          cForm.onsubmit = (e) => {
            e.preventDefault();
            appendChat(cInput.value);
            cInput.value = "";
          };
        }
      }
      const stickyWrap = document.getElementById("hero-sticky-wrap");
      const step1El = document.getElementById("hero-step-1");
      const step2El = document.getElementById("hero-step-2");
      const heroBg = document.querySelector(".hero-bg");
    
      let targetP = 0;
      let smoothP = 0;
    
      function calcHeroTarget() {
        if (!stickyWrap || window.innerWidth <= 768) {
          targetP = 0;
          return;
        }
        const rect = stickyWrap.getBoundingClientRect();
        const maxScroll = stickyWrap.offsetHeight - window.innerHeight;
        if (maxScroll <= 0) return;
        const scrolled = Math.min(Math.max(-rect.top, 0), maxScroll);
        targetP = scrolled / maxScroll;
      }
    
      window.addEventListener("scroll", calcHeroTarget, { passive: true });
      window.addEventListener("resize", calcHeroTarget, { passive: true });
      calcHeroTarget();
    
      (function renderHero120() {
        if (!stickyWrap) return;
    
        if (window.innerWidth <= 768) {
          if (step1El) { step1El.style.opacity = "1"; step1El.style.transform = "none"; step1El.style.pointerEvents = "auto"; }
          if (step2El) { step2El.style.opacity = "1"; step2El.style.transform = "none"; step2El.style.pointerEvents = "auto"; }
          requestAnimationFrame(renderHero120);
          return;
        }
    
        smoothP += (targetP - smoothP) * 0.11;
        if (Math.abs(targetP - smoothP) < 0.0005) smoothP = targetP;
    
        const p = smoothP;
    
        if (heroBg) {
          heroBg.style.transform = "scale3d(" + (1 + p * 0.06).toFixed(4) + ", " + (1 + p * 0.06).toFixed(4) + ", 1)";
        }
    
        if (step1El && step2El) {
          if (p <= 0.30) {
            step1El.style.opacity = "1";
            step1El.style.transform = "translate3d(0, 0px, 0)";
            step1El.style.pointerEvents = "auto";
    
            step2El.style.opacity = "0";
            step2El.style.transform = "translate3d(0, 24px, 0)";
            step2El.style.pointerEvents = "none";
          } else if (p < 0.65) {
            const raw = (p - 0.30) / 0.35;
            const ease = raw * raw * (3 - 2 * raw);
    
            step1El.style.opacity = (1 - ease).toFixed(3);
            step1El.style.transform = "translate3d(0, " + (-24 * ease).toFixed(2) + "px, 0)";
            step1El.style.pointerEvents = ease < 0.5 ? "auto" : "none";
    
            step2El.style.opacity = ease.toFixed(3);
            step2El.style.transform = "translate3d(0, " + (24 * (1 - ease)).toFixed(2) + "px, 0)";
            step2El.style.pointerEvents = ease >= 0.5 ? "auto" : "none";
          } else {
            step1El.style.opacity = "0";
            step1El.style.transform = "translate3d(0, -24px, 0)";
            step1El.style.pointerEvents = "none";
    
            step2El.style.opacity = "1";
            step2El.style.transform = "translate3d(0, 0px, 0)";
            step2El.style.pointerEvents = "auto";
          }
        }
    
        requestAnimationFrame(renderHero120);
      })();
    
      document.querySelectorAll(".js-dock-pick").forEach(card => {
        card.addEventListener("click", () => {
          if (card.dataset.house) {
            selectHouseByName(card.dataset.house);
            updateCalc(animTarget);
            pulsePrice();
          }
        });
      });
    })();
    