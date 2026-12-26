/* Каталог-заглушка: единственное место с данными о товарах.
   Позже этот файл заменит ответ API, формат полей стоит сохранить. */
(() => {
  const Z = (window.Zvonko = window.Zvonko || {});

  Z.brands = {
    Apple: 'айфон эпл apple iphone',
    Samsung: 'самсунг галакси samsung galaxy',
    Xiaomi: 'сяоми ксиаоми ксяоми редми поко xiaomi redmi poco',
    Google: 'гугл пиксель google pixel',
    HONOR: 'хонор honor',
    HUAWEI: 'хуавей huawei',
    Nothing: 'насинг нотинг nothing',
    OnePlus: 'ванплюс oneplus',
    realme: 'реалми realme',
    vivo: 'виво vivo',
    ASUS: 'асус рог asus rog',
    Sony: 'сони sony xperia',
    Nokia: 'нокиа nokia',
  };

  Z.tasks = {
    photo: 'Фото и видео',
    game: 'Игры',
    battery: 'Долгая батарея',
    compact: 'Компактные',
    fold: 'Складные',
    simple: 'Просто звонить',
  };

  // c: [название цвета, hex]; mem: [память, доплата]; cam — вид камеры для рисунка
  const c = (name, hex) => ({ name, hex });
  const m = (label, add = 0) => ({ label, add });

  Z.phones = [
    { id: 'iphone-17-pro-max', brand: 'Apple', name: 'iPhone 17 Pro Max', price: 19190000, tags: ['photo', 'game', 'battery'], badge: 'Хит', art: 'plateau',
      colors: [c('Космический оранжевый', '#E2733C'), c('Глубокий синий', '#35455F'), c('Серебристый', '#D9DBDC')], mem: [m('256 ГБ'), m('512 ГБ', 2950000), m('1 ТБ', 6200000)],
      screen: 6.9, hz: 120, chip: 'A19 Pro', ram: 12, mp: 48, mah: 5088, g: 231, note: 'Самый большой экран и самая ёмкая батарея среди iPhone.' },
    { id: 'iphone-17-pro', brand: 'Apple', name: 'iPhone 17 Pro', price: 16970000, tags: ['photo', 'game', 'compact'], badge: 'Хит', art: 'plateau',
      colors: [c('Космический оранжевый', '#E2733C'), c('Глубокий синий', '#35455F'), c('Серебристый', '#D9DBDC')], mem: [m('256 ГБ'), m('512 ГБ', 2950000), m('1 ТБ', 6200000)],
      screen: 6.3, hz: 120, chip: 'A19 Pro', ram: 12, mp: 48, mah: 3988, g: 204, note: 'Все камеры старшей модели в корпусе, который удобно держать одной рукой.' },
    { id: 'iphone-air', brand: 'Apple', name: 'iPhone Air', price: 14020000, tags: ['compact'], badge: 'Лёгкий', art: 'plateau1',
      colors: [c('Небесно-голубой', '#BFD5E6'), c('Светлое золото', '#EBDDC5'), c('Белое облако', '#F0F0EE'), c('Чёрный космос', '#2B2C2F')], mem: [m('256 ГБ'), m('512 ГБ', 2950000)],
      screen: 6.5, hz: 120, chip: 'A19 Pro', ram: 12, mp: 48, mah: 3149, g: 165, note: 'Большой экран при весе 165 граммов. Камера одна.' },
    { id: 'iphone-17', brand: 'Apple', name: 'iPhone 17', price: 11810000, tags: ['photo', 'compact'], badge: 'Новинка', art: 'pill2',
      colors: [c('Шалфей', '#AEBB9C'), c('Лаванда', '#CFC3DE'), c('Голубой туман', '#A9BDD3'), c('Белый', '#F1F1EF'), c('Чёрный', '#2D2E30')], mem: [m('256 ГБ'), m('512 ГБ', 2950000)],
      screen: 6.3, hz: 120, chip: 'A19', ram: 8, mp: 48, mah: 3692, g: 177, note: 'Базовый iPhone, у которого наконец плавный экран 120 Гц.' },
    { id: 'iphone-16', brand: 'Apple', name: 'iPhone 16', price: 9590000, old: 10630000, tags: ['compact'], art: 'pill2',
      colors: [c('Ультрамарин', '#8593DB'), c('Бирюзовый', '#A9CFC9'), c('Розовый', '#EBB2CB'), c('Белый', '#F1F1EF'), c('Чёрный', '#35373A')], mem: [m('128 ГБ'), m('256 ГБ', 1330000)],
      screen: 6.1, hz: 60, chip: 'A18', ram: 8, mp: 48, mah: 3561, g: 170, note: 'Прошлогодняя модель со скидкой: разница с новой в основном в экране.' },
    { id: 'iphone-16e', brand: 'Apple', name: 'iPhone 16e', price: 7380000, tags: ['compact', 'battery'], art: 'single',
      colors: [c('Белый', '#F1F1EF'), c('Чёрный', '#2D2E30')], mem: [m('128 ГБ'), m('256 ГБ', 1330000)],
      screen: 6.1, hz: 60, chip: 'A18', ram: 8, mp: 48, mah: 4005, g: 167, note: 'Самый доступный вход в iOS с быстрым процессором.' },

    { id: 'galaxy-s25-ultra', brand: 'Samsung', name: 'Galaxy S25 Ultra', price: 15500000, old: 17710000, tags: ['photo', 'game', 'battery'], badge: 'Хит', art: 'ultra', square: true,
      colors: [c('Титановый голубой', '#9DB0C2'), c('Титановый серый', '#9A9791'), c('Титановый чёрный', '#3A3B3D')], mem: [m('256 ГБ'), m('512 ГБ', 1770000), m('1 ТБ', 4430000)],
      screen: 6.9, hz: 120, chip: 'Snapdragon 8 Elite', ram: 12, mp: 200, mah: 5000, g: 218, note: 'Стилус внутри корпуса и четыре камеры на все расстояния.' },
    { id: 'galaxy-s25', brand: 'Samsung', name: 'Galaxy S25', price: 10040000, tags: ['compact', 'game'], art: 'stack3',
      colors: [c('Мятный', '#BFDCCB'), c('Ледяной синий', '#C2D3E4'), c('Тёмно-синий', '#34405A')], mem: [m('128 ГБ'), m('256 ГБ', 890000)],
      screen: 6.2, hz: 120, chip: 'Snapdragon 8 Elite', ram: 12, mp: 50, mah: 4000, g: 162, note: 'Флагманская скорость в корпусе весом 162 грамма.' },
    { id: 'galaxy-s25-edge', brand: 'Samsung', name: 'Galaxy S25 Edge', price: 11810000, tags: ['photo'], badge: 'Лёгкий', art: 'stack2',
      colors: [c('Титановый голубой', '#AFC4D6'), c('Титановый серебристый', '#CFCFCB'), c('Титановый чёрный', '#36373A')], mem: [m('256 ГБ'), m('512 ГБ', 1770000)],
      screen: 6.7, hz: 120, chip: 'Snapdragon 8 Elite', ram: 12, mp: 200, mah: 3900, g: 163, note: 'Толщина 5,8 мм и камера на 200 Мп.' },
    { id: 'galaxy-z-fold7', brand: 'Samsung', name: 'Galaxy Z Fold7', price: 22880000, tags: ['fold', 'photo'], badge: 'Складной', art: 'stack3', shape: 'fold', square: true,
      colors: [c('Синяя тень', '#47597F'), c('Серебристая тень', '#B9BCC0'), c('Чёрный', '#2A2B2E')], mem: [m('256 ГБ'), m('512 ГБ', 1770000), m('1 ТБ', 5020000)],
      screen: 8.0, hz: 120, chip: 'Snapdragon 8 Elite', ram: 12, mp: 200, mah: 4400, g: 215, note: 'В сложенном виде обычный телефон, в раскрытом планшет на 8 дюймов.' },
    { id: 'galaxy-z-flip7', brand: 'Samsung', name: 'Galaxy Z Flip7', price: 13280000, tags: ['fold', 'compact'], badge: 'Складной', art: 'flip', shape: 'flip',
      colors: [c('Коралловый', '#E1665A'), c('Синяя тень', '#4A5F8C'), c('Мятный', '#B9DCCB'), c('Чёрный', '#2A2B2E')], mem: [m('256 ГБ'), m('512 ГБ', 1770000)],
      screen: 6.9, hz: 120, chip: 'Exynos 2500', ram: 12, mp: 50, mah: 4300, g: 188, note: 'Складывается пополам и помещается в нагрудный карман.' },
    { id: 'galaxy-a56', brand: 'Samsung', name: 'Galaxy A56', price: 5160000, tags: ['battery'], art: 'pill3',
      colors: [c('Оливковый', '#A4AD96'), c('Розовый', '#E3BDB8'), c('Графит', '#4A4C50')], mem: [m('128 ГБ'), m('256 ГБ', 590000)],
      screen: 6.7, hz: 120, chip: 'Exynos 1580', ram: 8, mp: 50, mah: 5000, g: 198, note: 'Металл и стекло по цене среднего класса.' },

    { id: 'xiaomi-15-ultra', brand: 'Xiaomi', name: 'Xiaomi 15 Ultra', price: 14760000, tags: ['photo', 'battery', 'game'], badge: 'Для фото', art: 'circle',
      colors: [c('Серебристый хром', '#C9C9C5'), c('Чёрный', '#2A2A2C'), c('Белый', '#EFEFEC')], mem: [m('512 ГБ'), m('1 ТБ', 2360000)],
      screen: 6.73, hz: 120, chip: 'Snapdragon 8 Elite', ram: 16, mp: 200, mah: 5410, g: 226, note: 'Главный модуль с дюймовой матрицей и перископ на 200 Мп.' },
    { id: 'xiaomi-15t-pro', brand: 'Xiaomi', name: 'Xiaomi 15T Pro', price: 8850000, tags: ['photo', 'game', 'battery'], art: 'square',
      colors: [c('Мокко', '#B59B84'), c('Серый', '#A2A4A6'), c('Чёрный', '#2B2C2E')], mem: [m('256 ГБ'), m('512 ГБ', 890000)],
      screen: 6.83, hz: 144, chip: 'Dimensity 9400+', ram: 12, mp: 50, mah: 5500, g: 210, note: 'Пятикратный оптический зум без доплаты за слово «Ультра».' },
    { id: 'redmi-note-14-pro-plus', brand: 'Xiaomi', name: 'Redmi Note 14 Pro+', price: 4870000, old: 5460000, tags: ['photo', 'battery'], art: 'squircle',
      colors: [c('Лавандовый', '#C3B9DC'), c('Морозный синий', '#A7BFD6'), c('Полночный чёрный', '#303236')], mem: [m('256 ГБ'), m('512 ГБ', 740000)],
      screen: 6.67, hz: 120, chip: 'Snapdragon 7s Gen 3', ram: 8, mp: 200, mah: 5110, g: 210, note: 'Изогнутый экран, защита от воды и зарядка 120 Вт.' },
    { id: 'poco-x7-pro', brand: 'Xiaomi', name: 'POCO X7 Pro', price: 4130000, tags: ['game', 'battery'], badge: 'Выгодно', art: 'pill2',
      colors: [c('Зелёный', '#8FB79A'), c('Жёлтый', '#EBC540'), c('Чёрный', '#2A2B2D')], mem: [m('256 ГБ'), m('512 ГБ', 590000)],
      screen: 6.67, hz: 120, chip: 'Dimensity 8400 Ultra', ram: 8, mp: 50, mah: 6000, g: 195, note: 'Батарея на 6000 мА·ч и игровой процессор дешевле 30 тысяч.' },
    { id: 'poco-f7-ultra', brand: 'Xiaomi', name: 'POCO F7 Ultra', price: 7380000, tags: ['game', 'battery'], art: 'round',
      colors: [c('Жёлтый', '#E9C23B'), c('Чёрный', '#2A2B2D')], mem: [m('256 ГБ'), m('512 ГБ', 740000)],
      screen: 6.67, hz: 120, chip: 'Snapdragon 8 Elite', ram: 12, mp: 50, mah: 5300, g: 212, note: 'Флагманский чип и беспроводная зарядка 50 Вт.' },

    { id: 'pixel-10-pro', brand: 'Google', name: 'Pixel 10 Pro', price: 12540000, tags: ['photo', 'compact'], badge: 'Для фото', art: 'visor',
      colors: [c('Нефрит', '#CBD3B0'), c('Лунный камень', '#99A3B2'), c('Фарфор', '#EDEAE2'), c('Обсидиан', '#2C2D2F')], mem: [m('128 ГБ'), m('256 ГБ', 1030000), m('512 ГБ', 2660000)],
      screen: 6.3, hz: 120, chip: 'Tensor G5', ram: 16, mp: 50, mah: 4870, g: 207, note: 'Снимает так, что редактор почти не нужен. Магнитная зарядка.' },
    { id: 'pixel-10', brand: 'Google', name: 'Pixel 10', price: 9300000, tags: ['photo', 'compact'], art: 'visor',
      colors: [c('Индиго', '#5D74C4'), c('Лемонграсс', '#DDE28A'), c('Иней', '#BFC9DC'), c('Обсидиан', '#2C2D2F')], mem: [m('128 ГБ'), m('256 ГБ', 1030000)],
      screen: 6.3, hz: 120, chip: 'Tensor G5', ram: 12, mp: 48, mah: 4970, g: 204, note: 'Первый обычный Pixel с телеобъективом.' },
    { id: 'pixel-9a', brand: 'Google', name: 'Pixel 9a', price: 6200000, tags: ['photo', 'compact', 'battery'], art: 'pillH',
      colors: [c('Пион', '#E58E9B'), c('Ирис', '#ABA9D8'), c('Фарфор', '#EDEAE2'), c('Обсидиан', '#2C2D2F')], mem: [m('128 ГБ'), m('256 ГБ', 1030000)],
      screen: 6.3, hz: 120, chip: 'Tensor G4', ram: 8, mp: 48, mah: 5100, g: 186, note: 'Плоская спинка без выступа и камера от старших моделей.' },

    { id: 'honor-magic7-pro', brand: 'HONOR', name: 'HONOR Magic7 Pro', price: 11070000, tags: ['photo', 'battery', 'game'], art: 'squircle',
      colors: [c('Лунный серый', '#B9BCBE'), c('Небесный', '#B5CBDD'), c('Чёрный', '#2A2B2D')], mem: [m('512 ГБ')],
      screen: 6.8, hz: 120, chip: 'Snapdragon 8 Elite', ram: 12, mp: 50, mah: 5270, g: 223, note: 'Телевик на 200 Мп и экран, щадящий глаза вечером.' },
    { id: 'honor-400-pro', brand: 'HONOR', name: 'HONOR 400 Pro', price: 7080000, tags: ['photo', 'battery'], art: 'squircle',
      colors: [c('Лунный серый', '#C5C6C8'), c('Полночный чёрный', '#2D2E31')], mem: [m('512 ГБ')],
      screen: 6.7, hz: 120, chip: 'Snapdragon 8 Gen 3', ram: 12, mp: 200, mah: 5300, g: 205, note: 'Камера 200 Мп для портретов и зарядка 100 Вт.' },
    { id: 'huawei-pura-80-ultra', brand: 'HUAWEI', name: 'HUAWEI Pura 80 Ultra', price: 17710000, tags: ['photo', 'battery'], badge: 'Для фото', art: 'triangle',
      colors: [c('Престижное золото', '#D5B98A'), c('Чёрный', '#29292B')], mem: [m('512 ГБ')],
      screen: 6.8, hz: 120, chip: 'Kirin 9020', ram: 16, mp: 50, mah: 5170, g: 233, note: 'Дюймовая матрица и сдвоенный перископ. Без сервисов Google.' },
    { id: 'nothing-phone-3', brand: 'Nothing', name: 'Nothing Phone (3)', price: 9590000, tags: ['photo', 'game'], badge: 'Необычный', art: 'nothing',
      colors: [c('Белый', '#E9E9E6'), c('Чёрный', '#2B2C2E')], mem: [m('256 ГБ'), m('512 ГБ', 1330000)],
      screen: 6.67, hz: 120, chip: 'Snapdragon 8s Gen 4', ram: 12, mp: 50, mah: 5150, g: 218, note: 'Прозрачная спинка с маленьким точечным экраном.' },
    { id: 'nothing-phone-3a-pro', brand: 'Nothing', name: 'Nothing Phone (3a) Pro', price: 5310000, tags: ['photo', 'battery'], art: 'nothing',
      colors: [c('Серый', '#AEB1B4'), c('Чёрный', '#2B2C2E')], mem: [m('256 ГБ')],
      screen: 6.77, hz: 120, chip: 'Snapdragon 7s Gen 3', ram: 12, mp: 50, mah: 5000, g: 211, note: 'Перископ и световые полосы по цене середняка.' },
    { id: 'oneplus-13', brand: 'OnePlus', name: 'OnePlus 13', price: 10330000, tags: ['game', 'battery', 'photo'], art: 'circle',
      colors: [c('Полночный океан', '#3D5578'), c('Арктический рассвет', '#E9ECEE'), c('Чёрное затмение', '#29292B')], mem: [m('256 ГБ'), m('512 ГБ', 1180000)],
      screen: 6.82, hz: 120, chip: 'Snapdragon 8 Elite', ram: 12, mp: 50, mah: 6000, g: 213, note: 'Два дня без розетки и зарядка 100 Вт.' },
    { id: 'realme-gt-7-pro', brand: 'realme', name: 'realme GT 7 Pro', price: 7820000, old: 8560000, tags: ['game', 'battery'], art: 'square',
      colors: [c('Марсианский оранжевый', '#D9713F'), c('Галактический серый', '#6C7076')], mem: [m('256 ГБ'), m('512 ГБ', 890000)],
      screen: 6.78, hz: 120, chip: 'Snapdragon 8 Elite', ram: 12, mp: 50, mah: 6500, g: 222, note: 'Рекордная для магазина батарея: 6500 мА·ч.' },
    { id: 'vivo-x200-pro', brand: 'vivo', name: 'vivo X200 Pro', price: 12840000, tags: ['photo', 'battery'], art: 'circle',
      colors: [c('Титановый серый', '#A5A29B'), c('Чёрный космос', '#2A2A2C')], mem: [m('512 ГБ')],
      screen: 6.78, hz: 120, chip: 'Dimensity 9400', ram: 16, mp: 200, mah: 6000, g: 223, note: 'Телевик на 200 Мп: берут на концерты и в поездки.' },
    { id: 'rog-phone-9-pro', brand: 'ASUS', name: 'ROG Phone 9 Pro', price: 16230000, tags: ['game', 'battery'], badge: 'Для игр', art: 'square',
      colors: [c('Фантомный чёрный', '#303236')], mem: [m('512 ГБ')],
      screen: 6.78, hz: 185, chip: 'Snapdragon 8 Elite', ram: 16, mp: 50, mah: 5800, g: 227, note: 'Курки на корпусе, 185 Гц и разъём 3,5 мм для наушников.' },
    { id: 'xperia-1-vii', brand: 'Sony', name: 'Xperia 1 VII', price: 14460000, tags: ['photo', 'battery'], art: 'strip', square: true,
      colors: [c('Мшистый зелёный', '#6F7D6B'), c('Орхидея', '#7D6A8C'), c('Чёрный', '#2A2B2D')], mem: [m('256 ГБ')],
      screen: 6.5, hz: 120, chip: 'Snapdragon 8 Elite', ram: 12, mp: 48, mah: 5000, g: 197, note: 'Кнопка спуска, карта памяти и наушники по проводу.' },

    { id: 'nokia-3210', brand: 'Nokia', name: 'Nokia 3210 4G', price: 1030000, tags: ['simple', 'compact', 'battery'], badge: 'Кнопочный', art: 'nokia', shape: 'keys',
      colors: [c('Жёлтый', '#EFC63A'), c('Синий', '#3F6FA8'), c('Чёрный', '#303236')], mem: [m('128 МБ')],
      screen: 2.4, hz: null, chip: 'Unisoc T107', ram: null, mp: 2, mah: 1450, g: 88, note: 'Кнопки, съёмная батарея и «Змейка».' },
    { id: 'nokia-105', brand: 'Nokia', name: 'Nokia 105', price: 370000, tags: ['simple', 'compact'], badge: 'Кнопочный', art: 'nokia', shape: 'keys',
      colors: [c('Терракота', '#C4573F'), c('Бирюзовый', '#4FA3AE'), c('Угольный', '#3B3E42')], mem: [m('Стандарт')],
      screen: 1.8, hz: null, chip: 'Unisoc 6531E', ram: null, mp: null, mah: 1000, g: 79, note: 'Кнопки, фонарик и радио. Камеры и интернета нет.' },
  ];

  Z.byId = (id) => Z.phones.find((p) => p.id === id);
  Z.os = (p) => (p.brand === 'Apple' ? 'iOS' : p.shape === 'keys' ? 'Кнопочный' : p.brand === 'HUAWEI' ? 'EMUI' : 'Android');
  Z.num = (n) => String(n).replace('.', ',');
  Z.rub = (n) => n.toLocaleString('ru-RU') + '\u00A0сум';
  Z.plural = (n, one, few, many) => {
    const d = n % 10, h = n % 100;
    return d === 1 && h !== 11 ? one : d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many;
  };

  // Строки характеристик: общие для карточки товара и сравнения.
  // best: 'max' | 'min' — что считать лучшим значением при сравнении
  Z.specs = [
    { label: 'Экран', get: (p) => p.screen, fmt: (v) => Z.num(v) + '″', best: 'max' },
    { label: 'Частота экрана', get: (p) => p.hz, fmt: (v) => v + ' Гц', best: 'max' },
    { label: 'Процессор', get: (p) => p.chip },
    { label: 'Оперативная память', get: (p) => p.ram, fmt: (v) => v + ' ГБ', best: 'max' },
    { label: 'Камера, максимум', get: (p) => p.mp, fmt: (v) => Z.num(v) + ' Мп', best: 'max' },
    { label: 'Батарея', get: (p) => p.mah, fmt: (v) => v.toLocaleString('ru-RU') + ' мА·ч', best: 'max' },
    { label: 'Вес', get: (p) => p.g, fmt: (v) => v + ' г', best: 'min' },
    { label: 'Система', get: (p) => Z.os(p) },
  ];
  Z.specText = (s, p) => { const v = s.get(p); return v == null ? '—' : s.fmt ? s.fmt(v) : v; };
})();
