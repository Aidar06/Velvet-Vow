const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const elements = {
  names: $$(".couple-names > span"), dateParts: $$(".wedding-date > b"), weddingDate: $(".wedding-date"),
  heroHeader: $(".hero-header p"), heroKicker: $(".hero-kicker"), scrollNote: $(".scroll-note p"),
  messageKicker: $(".message-kicker"), messageTitle: $("#invitation-title"), messageText: $(".message-text"),
  calendarSave: $(".calendar-heading > p"), calendarMonth: $("#calendar-month"), calendarYear: $("#calendar-year"),
  calendarDateLabel: $("#calendar-date-label"), calendarWeekdays: $$(".calendar-weekdays span"), calendarGrid: $("#calendar-grid"), calendarNote: $(".calendar-note"),
  venueSection: $("#venue-section"), venueKicker: $(".venue-kicker"), venueTitle: $("#venue-title"), venueType: $("#venue-type"),
  venueName: $("#venue-name"), venueAddress: $("#venue-address"), venueActions: $("#venue-actions"), googleMapLink: $("#google-map-link"), twoGisLink: $("#two-gis-link"),
  programSection: $("#program-section"), programKicker: $(".program-heading p"), programTitle: $("#program-title"), programList: $("#program-list"), programFeather: $("#program-feather"),
  wishesSection: $("#wishes-section"), wishesKicker: $(".wishes-kicker"), wishesTitle: $("#wishes-title"), wishesText: $("#wishes-text"), wishesSignature: $(".wishes-signature"),
  rsvpSection: $("#rsvp-section"), rsvpKicker: $(".rsvp-heading > p"), rsvpTitle: $("#rsvp-title"), rsvpTitleFirst: $(".rsvp-title-first"), rsvpTitleSecond: $(".rsvp-title-second"),
  rsvpSubtitle: $(".rsvp-heading > span"), rsvpForm: $("#rsvp-form"), rsvpSubmit: $("#rsvp-submit"), rsvpStatus: $("#rsvp-status"), guestName: $("#guest-name"),
  attendanceLegend: $(".rsvp-attendance legend"), attendanceLabels: $$(".rsvp-attendance label span"), guestCountField: $("#guest-count-field"), guestCount: $("#guest-count"), guestWishField: $("#guest-wish-field"), guestWish: $("#guest-wish"),
  closingTitle: $("#closing-title"), closingNames: $("#closing-names"), closingSignature: $(".closing-signature span"), countdown: $(".countdown"),
  countdownDays: $("#countdown-days"), countdownHours: $("#countdown-hours"), countdownMinutes: $("#countdown-minutes"), countdownSeconds: $("#countdown-seconds"), countdownLabels: $$(".countdown span"), languageSwitch: $("#language-switch")
};

elements.guestNameLabel = elements.guestName.previousElementSibling;
elements.guestCountLabel = $("#guest-count-field > span");
elements.guestWishLabel = $("#guest-wish-field > span");

const API_BASE_URL = "https://x8ki-letl-twmt.n7.xano.io/api:X8-e2j1w/priglosi";
const SUPPORTED_LANGUAGES = ["ru", "ky", "kk"];
const pathId = location.pathname.split("/").filter(Boolean).find((part) => /^\d+$/.test(part)) || "";

const UI = {
  ru: {
    heroHeader: "Свадебное приглашение", heroKicker: "Мы приглашаем вас разделить\nэтот особенный день", scroll: "Листайте вниз",
    messageKicker: "С особым трепетом", messageTitle: "Дорогие родные\nи близкие!", messageText: "В нашей истории любви наступает новая глава. Мы будем счастливы разделить этот особенный день вместе с вами!",
    saveDate: "Сохраните эту дату", calendarNote: "День, когда начнётся\nнаша новая история", venueKicker: "Будем ждать вас", venueTitle: "Место проведения", mapLabel: "Открыть место проведения на карте",
    venueType: "Банкетный зал", venueName: "Изумруд", venueAddress: "г. Бишкек, ул. Чуй, 123", programKicker: "Этот особенный день", programTitle: "Программа дня",
    wishesKicker: "От всего сердца", wishesTitle: "Наши пожелания", wishesText: "Самый ценный подарок для нас — ваше присутствие, улыбки и хорошее настроение!", withLove: "С любовью,",
    rsvpKicker: "Ваш ответ поможет нам", rsvpTitleFirst: "Анкета", rsvpTitleSecond: "гостя", rsvpSubtitle: "Пожалуйста, подтвердите своё присутствие",
    nameLabel: "Ваше имя", namePlaceholder: "Как к вам обращаться?", attendance: "Вы сможете прийти?", yes: "С радостью приду", no: "К сожалению, не смогу",
    guestCount: "Количество гостей", wishLabel: "Ваше пожелание", wishPlaceholder: "Несколько тёплых слов…", submit: "Подтвердить участие", closingTitle: "До нашей свадьбы",
    countdownLabels: ["дней", "часов", "минут", "секунд"], requiredName: "Пожалуйста, укажите ваше имя.", sending: "Отправляем ваш ответ…", sent: "Спасибо! Ваш ответ сохранён.", failed: "Не удалось отправить ответ. Попробуйте ещё раз.",
    weekdays: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"], months: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
    monthsGenitive: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
    guest: (count) => count === 1 ? "1 гость" : count < 5 ? `${count} гостя` : `${count} гостей`,
    events: [["15:00", "Сбор гостей", "Приветственный фуршет"], ["16:00", "Торжественная церемония", "Самые важные слова этого дня"], ["17:00", "Праздничный банкет", "Ужин, тосты и поздравления"], ["20:00", "Вечерняя программа", "Музыка, танцы и яркие эмоции"], ["23:00", "Завершение вечера", "Спасибо, что разделили этот день с нами"]]
  },
  ky: {
    heroHeader: "Үйлөнүү үлпөтүнө чакыруу", heroKicker: "Бул өзгөчө күндү\nбиз менен бөлүшүүгө чакырабыз", scroll: "Төмөн жылдырыңыз",
    messageKicker: "Өзгөчө толкундануу менен", messageTitle: "Кымбаттуу туугандар\nжана жакындар!", messageText: "Биздин сүйүү баяныбызда жаңы барак ачылууда. Бул өзгөчө күндү сиздер менен бөлүшүүгө бактылуу болобуз!",
    saveDate: "Бул күндү сактап коюңуз", calendarNote: "Биздин жаңы тарыхыбыз\nбаштала турган күн", venueKicker: "Сиздерди күтөбүз", venueTitle: "Өтүүчү жер", mapLabel: "Өтүүчү жерди картадан ачуу",
    venueType: "Банкеттик зал", venueName: "Изумруд", venueAddress: "Бишкек ш., Чүй көч., 123", programKicker: "Бул өзгөчө күн", programTitle: "Күндүн программасы",
    wishesKicker: "Чын жүрөктөн", wishesTitle: "Биздин каалоолор", wishesText: "Биз үчүн эң баалуу белек — сиздердин катышууңуздар, жылмаюуңуздар жана жакшы маанайыңыздар!", withLove: "Сүйүү менен,",
    rsvpKicker: "Жообуңуз бизге жардам берет", rsvpTitleFirst: "Коноктор", rsvpTitleSecond: "анкетасы", rsvpSubtitle: "Катышууңузду ырастаңыз",
    nameLabel: "Сиздин атыңыз", namePlaceholder: "Сизге кантип кайрылалы?", attendance: "Келе аласызбы?", yes: "Кубаныч менен келем", no: "Тилекке каршы, келе албайм",
    guestCount: "Коноктордун саны", wishLabel: "Каалооңуз", wishPlaceholder: "Бир нече жылуу сөз…", submit: "Катышууну ырастоо", closingTitle: "Үйлөнүү тоюбузга чейин",
    countdownLabels: ["күн", "саат", "мүнөт", "секунд"], requiredName: "Атыңызды жазыңыз.", sending: "Жообуңуз жөнөтүлүүдө…", sent: "Рахмат! Жообуңуз сакталды.", failed: "Жооп жөнөтүлгөн жок. Кайра аракет кылыңыз.",
    weekdays: ["Дш", "Шш", "Шр", "Бш", "Жм", "Иш", "Жк"], months: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
    monthsGenitive: ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"], guest: (count) => `${count} конок`,
    events: [["15:00", "Конокторду тосуп алуу", "Саламдашуу фуршети"], ["16:00", "Салтанаттуу азем", "Бул күндүн эң маанилүү сөздөрү"], ["17:00", "Майрамдык банкет", "Кечки тамак жана куттуктоолор"], ["20:00", "Кечки программа", "Музыка, бий жана жаркын сезимдер"], ["23:00", "Кеченин аякташы", "Бул күндү биз менен бөлүшкөнүңүздөр үчүн рахмат"]]
  },
  kk: {
    heroHeader: "Үйлену тойына шақыру", heroKicker: "Осы ерекше күнді\nбізбен бірге өткізуге шақырамыз", scroll: "Төмен сырғытыңыз",
    messageKicker: "Ерекше толқыныспен", messageTitle: "Қымбатты туыстар\nмен жақындар!", messageText: "Біздің махаббат хикаямызда жаңа тарау басталады. Осы ерекше күнді сіздермен бірге өткізуге қуаныштымыз!",
    saveDate: "Бұл күнді сақтап қойыңыз", calendarNote: "Біздің жаңа тарихымыз\nбасталатын күн", venueKicker: "Сіздерді күтеміз", venueTitle: "Өтетін орны", mapLabel: "Өтетін орынды картадан ашу",
    venueType: "Банкет залы", venueName: "Изумруд", venueAddress: "Бішкек қ., Чүй көш., 123", programKicker: "Осы ерекше күн", programTitle: "Күн бағдарламасы",
    wishesKicker: "Шын жүректен", wishesTitle: "Біздің тілектеріміз", wishesText: "Біз үшін ең қымбат сыйлық — сіздердің қатысуларыңыз, күлкілеріңіз және көтеріңкі көңіл-күйлеріңіз!", withLove: "Сүйіспеншілікпен,",
    rsvpKicker: "Жауабыңыз бізге көмектеседі", rsvpTitleFirst: "Қонақ", rsvpTitleSecond: "сауалнамасы", rsvpSubtitle: "Қатысуыңызды растаңыз",
    nameLabel: "Сіздің атыңыз", namePlaceholder: "Сізге қалай жүгінейік?", attendance: "Келе аласыз ба?", yes: "Қуана келемін", no: "Өкінішке қарай, келе алмаймын",
    guestCount: "Қонақтар саны", wishLabel: "Тілегіңіз", wishPlaceholder: "Бірнеше жылы сөз…", submit: "Қатысуды растау", closingTitle: "Үйлену тойымызға дейін",
    countdownLabels: ["күн", "сағат", "минут", "секунд"], requiredName: "Атыңызды жазыңыз.", sending: "Жауабыңыз жіберілуде…", sent: "Рақмет! Жауабыңыз сақталды.", failed: "Жауап жіберілмеді. Қайта көріңіз.",
    weekdays: ["Дс", "Сс", "Ср", "Бс", "Жм", "Сб", "Жс"], months: ["Қаңтар", "Ақпан", "Наурыз", "Сәуір", "Мамыр", "Маусым", "Шілде", "Тамыз", "Қыркүйек", "Қазан", "Қараша", "Желтоқсан"],
    monthsGenitive: ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым", "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"], guest: (count) => `${count} қонақ`,
    events: [["15:00", "Қонақтарды қарсы алу", "Қош келдіңіздер фуршеті"], ["16:00", "Салтанатты рәсім", "Осы күннің ең маңызды сөздері"], ["17:00", "Мерекелік банкет", "Кешкі ас пен құттықтаулар"], ["20:00", "Кешкі бағдарлама", "Музыка, би және жарқын әсерлер"], ["23:00", "Кештің аяқталуы", "Бұл күнді бізбен бөліскендеріңізге рақмет"]]
  }
};

const savedLanguage = (() => { try { const value = localStorage.getItem("chocolate-curtain-language"); return SUPPORTED_LANGUAGES.includes(value) ? value : "ru"; } catch { return "ru"; } })();
const state = { language: savedLanguage, invitation: null, weddingDate: new Date(2027, 0, 15), countdownTarget: new Date(2027, 0, 15, 15, 0, 0), maxGuests: 6 };
const ui = () => UI[state.language] || UI.ru;

function saveLanguage() { try { localStorage.setItem("chocolate-curtain-language", state.language); } catch {} }
function localizedString(value) { if (typeof value === "string") return value; if (!value || typeof value !== "object") return ""; return value[state.language] || value.ru || value.ky || value.kk || Object.values(value).find((item) => typeof item === "string") || ""; }
function localizedObject(value) { if (!value || typeof value !== "object") return {}; const direct = value[state.language] || value.ru || value.ky || value.kk; return direct && typeof direct === "object" ? direct : value; }

function renderCalendar(date) {
  const copy = ui(), year = date.getFullYear(), month = date.getMonth(), weddingDay = date.getDate();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7, daysInMonth = new Date(year, month + 1, 0).getDate();
  elements.calendarMonth.textContent = copy.months[month]; elements.calendarYear.textContent = year;
  elements.calendarDateLabel.textContent = `${weddingDay} ${copy.monthsGenitive[month]} ${year}`;
  elements.calendarGrid.setAttribute("aria-label", `${copy.months[month]} ${year}`);
  elements.calendarWeekdays.forEach((item, index) => { item.textContent = copy.weekdays[index]; }); elements.calendarGrid.replaceChildren();
  for (let index = 0; index < firstWeekday; index += 1) { const empty = document.createElement("span"); empty.className = "calendar-day calendar-day--empty"; empty.setAttribute("aria-hidden", "true"); elements.calendarGrid.append(empty); }
  for (let day = 1; day <= daysInMonth; day += 1) { const cell = document.createElement("span"); cell.className = "calendar-day"; cell.textContent = day; cell.setAttribute("role", "gridcell"); if (day === weddingDay) { cell.classList.add("is-wedding"); cell.setAttribute("aria-label", `${day} ${copy.monthsGenitive[month]}`); } elements.calendarGrid.append(cell); }
}

function renderCountdown() {
  const remaining = Math.max(0, state.countdownTarget.getTime() - Date.now());
  const values = [Math.floor(remaining / 86400000), Math.floor((remaining % 86400000) / 3600000), Math.floor((remaining % 3600000) / 60000), Math.floor((remaining % 60000) / 1000)];
  [elements.countdownDays, elements.countdownHours, elements.countdownMinutes, elements.countdownSeconds].forEach((item, index) => { item.textContent = String(values[index]).padStart(2, "0"); });
}

function isHttpUrl(value) { try { const url = new URL(value); return url.protocol === "https:" || url.protocol === "http:"; } catch { return false; } }
function renderMessage() { const copy = ui(), content = localizedObject(state.invitation?.invitation?.content || state.invitation?.invitation || {}); elements.messageTitle.textContent = localizedString(content.title) || copy.messageTitle; elements.messageText.textContent = localizedString(content.text) || copy.messageText; }

function renderVenue() {
  const copy = ui(), venueRoot = state.invitation?.venue || {}, venue = localizedObject(venueRoot.content || venueRoot), location = state.invitation?.location || {};
  const type = localizedString(venue.type) || localizedString(location.type) || copy.venueType, name = localizedString(venue.name) || localizedString(location.name) || copy.venueName, address = localizedString(venue.address) || localizedString(location.address) || copy.venueAddress;
  const query = [name, address].filter(Boolean).join(", "), map = venueRoot.map || state.invitation?.map || {};
  elements.venueType.textContent = type; elements.venueName.textContent = name; elements.venueAddress.textContent = address;
  elements.googleMapLink.href = isHttpUrl(map.google_url || map.googleUrl) ? (map.google_url || map.googleUrl) : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  elements.twoGisLink.href = isHttpUrl(map.two_gis_url || map.twoGisUrl) ? (map.two_gis_url || map.twoGisUrl) : `https://2gis.kg/search/${encodeURIComponent(query)}`;
  elements.venueActions.hidden = venueRoot.map?.enabled === false; elements.venueSection.hidden = !(type || name || address);
}

function normalizeEvent(item) { const content = localizedObject(item?.content || {}); return { time: String(item?.time || content.time || ""), title: localizedString(item?.title) || localizedString(content.title), text: localizedString(item?.text) || localizedString(content.text) }; }
function renderEvents() {
  const ceremonySource = state.invitation?.ceremonies;
  const ceremonyItems = Array.isArray(ceremonySource)
    ? ceremonySource
    : ceremonySource && typeof ceremonySource === "object"
      ? Object.values(ceremonySource).sort((a, b) => Number(a?.sort_order || 0) - Number(b?.sort_order || 0))
      : [];
  const supplied = ceremonyItems.map(normalizeEvent).filter((item) => item.time || item.title || item.text);
  const fallback = ui().events.map(([time, title, text]) => ({ time, title, text })), events = (supplied.length ? supplied : fallback).slice(0, 5);
  elements.programSection.hidden = !events.length;
  elements.programList.replaceChildren(...events.map((event) => { const item = document.createElement("li"); item.className = "program-event scroll-reveal"; const time = document.createElement("time"); time.textContent = event.time; const body = document.createElement("div"), title = document.createElement("h3"), text = document.createElement("p"); title.textContent = event.title; text.textContent = event.text; text.hidden = !event.text; body.append(title, text); item.append(time, body); return item; }));
  $$(".scroll-reveal", elements.programList).forEach((element) => revealObserver.observe(element)); requestAnimationFrame(updateProgramFeather);
}

function renderWishes() { const copy = ui(), block = state.invitation?.wish_block || state.invitation?.wishBlock || {}, content = localizedObject(block.content || block); elements.wishesSection.hidden = block.enabled === false; elements.wishesTitle.textContent = localizedString(content.title) || copy.wishesTitle; elements.wishesText.textContent = localizedString(content.text) || copy.wishesText; }
function renderRsvp() {
  const settings = state.invitation?.rsvp || {}; state.maxGuests = Math.max(1, Math.min(20, Number(settings.max_guests || settings.maxGuests) || 6)); elements.rsvpSection.hidden = settings.enabled === false; elements.guestWishField.hidden = settings.allow_guest_wish === false || settings.allowGuestWish === false;
  const selected = Number(elements.guestCount.value) || 1; elements.guestCount.replaceChildren(...Array.from({ length: state.maxGuests }, (_, index) => { const count = index + 1, option = document.createElement("option"); option.value = String(count); option.textContent = ui().guest(count); option.selected = count === Math.min(selected, state.maxGuests); return option; }));
}

function renderDate() { const values = [String(state.weddingDate.getDate()).padStart(2, "0"), String(state.weddingDate.getMonth() + 1).padStart(2, "0"), String(state.weddingDate.getFullYear())]; values.forEach((value, index) => { elements.dateParts[index].textContent = value; }); elements.weddingDate.setAttribute("aria-label", values.join(".")); }

function parseInvitationDate(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
  if (typeof value === "string") {
    const local = value.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
    if (local) return new Date(Number(local[3]), Number(local[2]) - 1, Number(local[1]), Number(local[4] || 0), Number(local[5] || 0), Number(local[6] || 0));
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function renderLanguage() {
  const copy = ui(); document.documentElement.lang = state.language;
  elements.heroHeader.textContent = copy.heroHeader; elements.heroKicker.textContent = copy.heroKicker; elements.scrollNote.textContent = copy.scroll; elements.messageKicker.textContent = copy.messageKicker;
  elements.calendarSave.textContent = copy.saveDate; elements.calendarNote.textContent = copy.calendarNote; elements.venueKicker.textContent = copy.venueKicker; elements.venueTitle.textContent = copy.venueTitle; elements.venueActions.setAttribute("aria-label", copy.mapLabel);
  elements.programKicker.textContent = copy.programKicker; elements.programTitle.textContent = copy.programTitle; elements.wishesKicker.textContent = copy.wishesKicker; elements.wishesSignature.textContent = copy.withLove.replace(/,$/, "");
  elements.rsvpKicker.textContent = copy.rsvpKicker; elements.rsvpTitleFirst.textContent = copy.rsvpTitleFirst; elements.rsvpTitleSecond.textContent = copy.rsvpTitleSecond; elements.rsvpTitle.setAttribute("aria-label", `${copy.rsvpTitleFirst} ${copy.rsvpTitleSecond}`); elements.rsvpSubtitle.textContent = copy.rsvpSubtitle;
  elements.guestNameLabel.textContent = copy.nameLabel; elements.guestName.placeholder = copy.namePlaceholder; elements.attendanceLegend.textContent = copy.attendance; elements.attendanceLabels[0].textContent = copy.yes; elements.attendanceLabels[1].textContent = copy.no;
  elements.guestCountLabel.textContent = copy.guestCount; elements.guestCount.setAttribute("aria-label", copy.guestCount); elements.guestWishLabel.textContent = copy.wishLabel; elements.guestWish.placeholder = copy.wishPlaceholder; elements.rsvpSubmit.textContent = copy.submit;
  elements.closingTitle.textContent = copy.closingTitle; elements.closingSignature.textContent = copy.withLove; elements.countdownLabels.forEach((item, index) => { item.textContent = copy.countdownLabels[index]; }); elements.countdown.setAttribute("aria-label", copy.closingTitle);
  elements.languageSwitch.setAttribute("aria-label", state.language === "ru" ? "Выбор языка" : state.language === "ky" ? "Тилди тандоо" : "Тілді таңдау"); $$("button", elements.languageSwitch).forEach((button) => { button.setAttribute("aria-pressed", String(button.dataset.language === state.language)); });
  renderMessage(); renderCalendar(state.weddingDate); renderVenue(); renderEvents(); renderWishes(); renderRsvp(); renderCountdown();
  const couple = `${elements.names[0].textContent} & ${elements.names[1].textContent}`; elements.closingNames.textContent = couple; document.title = `${couple} — ${copy.heroHeader.toLowerCase()}`;
  $("meta[name='description']").content = `${copy.heroHeader}: ${couple}`; $("meta[property='og:title']").content = document.title; $("meta[property='og:description']").content = copy.messageText;
}

async function loadInvitation() {
  if (!pathId) return;
  try {
    const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(pathId)}`, { headers: { Accept: "application/json" }, cache: "no-store" }); if (!response.ok) throw new Error(`Invitation ${response.status}`); state.invitation = await response.json();
    const names = state.invitation?.names || {};
    const first = names.groom || names.has || names.first;
    const second = names.bride || names.wife || names.second;
    if (first) elements.names[0].textContent = first;
    if (second) elements.names[1].textContent = second;
    const weddingDate = parseInvitationDate(state.invitation?.date); if (weddingDate) { state.weddingDate = new Date(weddingDate.getFullYear(), weddingDate.getMonth(), weddingDate.getDate()); state.countdownTarget = new Date(weddingDate.getFullYear(), weddingDate.getMonth(), weddingDate.getDate(), weddingDate.getHours() || 15, weddingDate.getMinutes(), 0); }
    renderDate(); renderLanguage();
  } catch {}
}

const revealObserver = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (!entry.isIntersecting) return; entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); }); }, { threshold: 0.15, rootMargin: "0px 0px 8%" });
$$('.scroll-reveal').forEach((element) => revealObserver.observe(element));

let featherFrame = 0;
function updateProgramFeather() { featherFrame = 0; if (!elements.programSection || !elements.programFeather || matchMedia("(prefers-reduced-motion: reduce)").matches) return; const bounds = elements.programSection.getBoundingClientRect(), travelRange = elements.programSection.offsetHeight + innerHeight * 0.5, progress = Math.max(0, Math.min(1, (innerHeight * 0.65 - bounds.top) / travelRange)), sway = Math.sin(progress * Math.PI * 4), travel = Math.max(0, elements.programSection.offsetHeight - 390); elements.programFeather.style.left = `${50 + sway * 22}%`; elements.programFeather.style.opacity = String(Math.min(1, progress * 8, (1 - progress) * 10)); elements.programFeather.style.transform = `translate3d(-50%, ${progress * travel}px, 0) rotate(${sway * 25 - 12}deg)`; }
addEventListener("scroll", () => { if (!featherFrame) featherFrame = requestAnimationFrame(updateProgramFeather); }, { passive: true }); addEventListener("resize", updateProgramFeather, { passive: true });

elements.languageSwitch.addEventListener("click", (event) => { const button = event.target.closest("button[data-language]"); if (!button || !SUPPORTED_LANGUAGES.includes(button.dataset.language)) return; state.language = button.dataset.language; saveLanguage(); renderLanguage(); });
elements.rsvpForm.addEventListener("change", (event) => { if (event.target.name === "attendance") elements.guestCountField.hidden = event.target.value === "no"; });
elements.rsvpForm.addEventListener("submit", async (event) => {
  event.preventDefault(); const copy = ui(), formData = new FormData(elements.rsvpForm), attending = formData.get("attendance") === "yes", name = String(formData.get("name") || "").trim(), selectedCount = Math.max(1, Number(formData.get("count")) || 1), count = attending ? selectedCount : 1, wish = String(formData.get("wish") || "").trim();
  if (!name) { elements.rsvpStatus.textContent = copy.requiredName; elements.guestName.focus(); return; }
  elements.rsvpSubmit.disabled = true; elements.rsvpStatus.textContent = copy.sending;
  try { if (!pathId) throw new Error("Invalid invitation id"); const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(pathId)}/rsvp`, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ name, attendance: attending, is_attending: attending, count, guests_count: attending ? selectedCount : 0, wish }) }); if (!response.ok) throw new Error(`RSVP ${response.status}`); elements.rsvpStatus.textContent = copy.sent; elements.rsvpForm.reset(); elements.guestCountField.hidden = false; } catch { elements.rsvpStatus.textContent = copy.failed; } finally { elements.rsvpSubmit.disabled = false; }
});

renderDate(); renderLanguage(); renderCountdown(); setInterval(renderCountdown, 1000); loadInvitation();
