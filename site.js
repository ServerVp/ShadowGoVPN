const translations = {
  en: {language:'Language', headline:'A simpler way to connect.', intro:'Choose an available server, connect in a few taps, and keep track of your connection.', official:'Visit official website', downloads:'Download and subscribe', soon:'Coming soon', download:'Download', webplan:'Web plans', notice:'Web subscription links will be added when available.', start:'Get started', step1:'Install the app from Google Play or download the APK.', step2:'Open the app, choose a server, and tap Connect.', step3:'On first use, allow Android to create a VPN connection.', availability:'Availability and speed depend on your network and location.', feedback:'Feedback'},
  ru: {language:'Язык', headline:'Подключайтесь проще.', intro:'Выберите доступный сервер, подключитесь в несколько нажатий и следите за состоянием соединения.', official:'Официальный сайт', downloads:'Скачать и оформить подписку', soon:'Скоро', download:'Скачать', webplan:'Тарифы на сайте', notice:'Ссылки на веб-подписку появятся здесь позже.', start:'Начало работы', step1:'Установите приложение из Google Play или скачайте APK.', step2:'Откройте приложение, выберите сервер и нажмите кнопку подключения.', step3:'При первом запуске разрешите Android создать VPN-соединение.', availability:'Доступность и скорость зависят от сети и местоположения.', feedback:'Обратная связь'},
  fa: {language:'زبان', headline:'اتصالی ساده‌تر.', intro:'یک سرور موجود انتخاب کنید، با چند لمس متصل شوید و وضعیت اتصال خود را ببینید.', official:'وب‌سایت رسمی', downloads:'دانلود و اشتراک', soon:'به‌زودی', download:'دانلود', webplan:'طرح‌های وب', notice:'لینک‌های اشتراک وب پس از انتشار در اینجا قرار می‌گیرند.', start:'شروع کار', step1:'برنامه را از Google Play یا فایل APK نصب کنید.', step2:'برنامه را باز کنید، سرور را انتخاب کنید و دکمه اتصال را بزنید.', step3:'در نخستین اتصال، به اندروید اجازه ایجاد اتصال VPN را بدهید.', availability:'دسترسی و سرعت به شبکه و موقعیت شما بستگی دارد.', feedback:'بازخورد'}
};
const selector = document.getElementById('language');
function applyLanguage(lang) {
  const selected = translations[lang] ? lang : 'en';
  document.documentElement.lang = selected;
  document.documentElement.dir = selected === 'fa' ? 'rtl' : 'ltr';
  selector.value = selected;
  selector.setAttribute('aria-label', translations[selected].language);
  document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = translations[selected][element.dataset.i18n]; });
  const url = new URL('https://huglb.cinematicstorystudio.com/index.html');
  url.search = new URLSearchParams({platform:'android', package:'jump.hokoapp.goxfreevpn', lang:selected}).toString();
  document.getElementById('website').href = url.toString();
}
let stored;
try { stored = localStorage.getItem('shadowgo-language'); } catch (_) {}
const preferences = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
const browserLanguage = preferences.map(value => value.toLowerCase().split('-')[0]).find(value => translations[value]) || 'en';
applyLanguage(translations[stored] ? stored : browserLanguage);
selector.addEventListener('change', () => { applyLanguage(selector.value); try { localStorage.setItem('shadowgo-language', selector.value); } catch (_) {} });
