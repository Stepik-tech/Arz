"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const stepsContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const stepItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const ScrollStory = dynamic(() => import("@/components/ScrollStory"), {
  ssr: false,
});

type LegalKey = "tos" | "privacy" | "eula";
type PlanKey = "starter" | "pro" | "ultimate";

export default function LandingPage() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [activeDoc, setActiveDoc] = useState<LegalKey | null>(null);
  const [openPlan, setOpenPlan] = useState<PlanKey | null>(null);

  useEffect(() => {
    const steps = document.querySelectorAll("[data-step]");
    if (steps.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const stepNum = Number(visible[0].target.getAttribute("data-step"));
          if (!Number.isNaN(stepNum)) setActiveStep(stepNum);
        }
      },
      { root: null, threshold: 0.25 },
    );

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  const legalContent: Record<LegalKey, { title: string; html: string }> = {
    tos: {
      title: "Условия использования сервиса (Terms of Service)",
      html: `
        <h3>1. Общие положения</h3>
        <p>Настоящее Лицензионное соглашение регулирует порядок использования ПО Arizona Extractor. Программа предназначена исключительно для образовательных целей и модификации ресурсов игры GTA San Andreas.</p>
        <h3>2. Предоставление лицензии</h3>
        <p>Пользователю предоставляется персональная, ограниченная, непередаваемая лицензия на запуск одной копии софта на одном устройстве. Любая сдача в аренду или перепродажа ключей ведет к аннулированию лицензии.</p>
        <h3>3. Ограничение ответственности</h3>
        <p>Разработчики не несут ответственности за любые внутриигровые блокировки аккаунтов на сторонних игровых серверах.</p>
      `,
    },
    privacy: {
      title: "Политика конфиденциальности (Privacy Policy)",
      html: `
        <h3>1. Какие данные мы собираем</h3>
        <p>
          Для работы программного обеспечения Arizona Extractor мы можем обрабатывать 
          ограниченный набор технических данных:
        </p>
        <ul>
          <li>Уникальный идентификатор устройства (HWID)</li>
          <li>IP-адрес при активации лицензии</li>
          <li>Адрес электронной почты (при регистрации аккаунта)</li>
        </ul>
        <p>
          Эти данные используются исключительно для активации лицензии, защиты от 
          пиратства и предотвращения одновременного использования одной лицензии на 
          нескольких устройствах.
        </p>

        <h3>2. Какие данные мы НЕ собираем</h3>
        <p>Мы не собираем и не храним:</p>
        <ul>
          <li>Пароли от игровых аккаунтов</li>
          <li>Личные сообщения или внутриигровую переписку</li>
          <li>Файлы с вашего компьютера</li>
          <li>Банковские данные</li>
        </ul>

        <h3>3. Локальная обработка данных</h3>
        <p>
          Программа производит чтение памяти GTA San Andreas исключительно локально 
          на вашем компьютере. Никакие игровые данные, пароли или внутриигровая 
          информация не передаются на наши серверы.
        </p>

        <h3>4. Хранение и защита данных</h3>
        <p>
          Технические данные хранятся в защищенной инфраструктуре и используются 
          только для поддержки работы лицензий. Мы применяем разумные меры защиты 
          для предотвращения несанкционированного доступа.
        </p>

        <h3>5. Передача данных третьим лицам</h3>
        <p>
          Мы не продаем, не передаем и не раскрываем ваши персональные данные 
          третьим лицам, за исключением случаев, предусмотренных законодательством.
        </p>

        <h3>6. Ваши права</h3>
        <p>
          Вы имеете право запросить удаление вашего аккаунта и связанных с ним данных. 
          Для этого свяжитесь с нами по адресу support@arizona-extractor.com.
        </p>

        <h3>7. Обновления политики</h3>
        <p>
          Мы можем обновлять данную политику конфиденциальности. Актуальная версия 
          всегда публикуется на сайте.
        </p>
      `,
    },
    eula: {
      title: "Лицензионное соглашение конечного пользователя (EULA)",
      html: `
        <h3>1. Предоставление лицензии</h3>
        <p>
          При приобретении лицензии Arizona Extractor пользователю предоставляется 
          ограниченное, персональное и непередаваемое право на использование 
          программного обеспечения на одном устройстве.
        </p>
        <p>
          Лицензия не предоставляет право на перепродажу, передачу или аренду 
          программного обеспечения третьим лицам.
        </p>

        <h3>2. Ограничения использования</h3>
        <ul>
          <li>Запрещается декомпилировать, модифицировать или изменять программный код.</li>
          <li>Запрещается обходить систему лицензирования или подделывать запросы к API.</li>
          <li>Запрещается распространять программное обеспечение без разрешения правообладателя.</li>
        </ul>

        <h3>3. Автоматические обновления</h3>
        <p>
          Программное обеспечение может автоматически загружать и устанавливать 
          обновления для обеспечения безопасности, исправления ошибок и поддержки 
          актуальных версий игровых клиентов.
        </p>

        <h3>4. Ограничение ответственности</h3>
        <p>
          Программное обеспечение предоставляется как есть. Разработчики не несут 
          ответственности за возможные блокировки игровых аккаунтов, санкции со 
          стороны серверов или любые косвенные убытки, возникшие в результате использования ПО.
        </p>

        <h3>5. Прекращение действия лицензии</h3>
        <p>
          В случае нарушения условий настоящего соглашения лицензия может быть 
          аннулирована без предварительного уведомления.
        </p>

        <h3>6. Заключительные положения</h3>
        <p>
          Используя Arizona Extractor, вы подтверждаете согласие с условиями данного 
          лицензионного соглашения.
        </p>
      `,
    },
  };

  return (
    <div className="relative min-h-screen bg-[#0C0E12] text-[#EDEDEF] selection:bg-[#7C5CFC]/30">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_80%_20%,rgba(124,92,252,0.03),transparent_50%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <header className="fixed top-0 left-0 z-50 flex h-[56px] w-full items-center justify-between border-b border-[#1E2028] bg-[#0C0E12]/80 px-10 backdrop-blur-md">
        <Link href="/" className="bg-gradient-to-r from-white to-[#8B8D94] bg-clip-text text-[14px] font-extrabold uppercase tracking-widest text-transparent">
          Arizona Extractor
        </Link>
        <nav className="flex items-center gap-8">
          <a href="#features" className="text-[13px] font-medium text-[#8B8D94] transition-colors hover:text-[#EDEDEF]">Функции</a>
          <a href="#pricing" className="text-[13px] font-medium text-[#8B8D94] transition-colors hover:text-[#EDEDEF]">Тарифы</a>
          <a href="#how-it-works" className="text-[13px] font-medium text-[#8B8D94] transition-colors hover:text-[#EDEDEF]">Как это работает</a>
          <Link href="/auth/signin" className="text-[13px] font-medium text-[#8B8D94] transition-colors hover:text-[#EDEDEF]">Войти</Link>
          <Link href="/auth/signup" className="rounded-lg bg-[#7C5CFC] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_0_20px_rgba(124,92,252,0.15)] transition-all hover:bg-[#6849df] hover:shadow-[0_0_25px_rgba(124,92,252,0.3)]">
            Начать работу
          </Link>
        </nav>
      </header>

      <div className="relative z-10 mx-auto max-w-[1400px] px-20 pt-[116px]">
        <div className="grid grid-cols-1 items-start gap-[60px] lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.div
              data-step="0"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="mb-[20vh] flex min-h-[70vh] flex-col justify-center"
            >
              <span className="mb-6 self-start rounded-full border border-[#7C5CFC]/20 bg-[#7C5CFC]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#7C5CFC]">
                v5.0 - Уже доступно
              </span>
              <h1 className="mb-6 text-5xl font-extrabold leading-none tracking-tight lg:text-6xl">
                Извлечение любых ресурсов Arizona RP
              </h1>
              <p className="mb-8 max-w-[550px] text-lg leading-relaxed text-[#8B8D94]">
                Профессиональный десктопный инструмент для быстрого и безопасного дампа скриптов, CEF-интерфейсов, 3D-моделей и текстур из игры.
              </p>
              <div className="flex gap-4">
                <Link href="/auth/signup" className="rounded-lg bg-[#7C5CFC] px-8 py-4 font-semibold text-white shadow-[0_0_20px_rgba(124,92,252,0.2)] transition-all hover:bg-[#6849df]">
                  Скачать для Windows
                </Link>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-[#1E2028] px-8 py-4 font-semibold text-[#EDEDEF] transition-all hover:bg-[#13161D]">
                  Посмотреть на GitHub
                </a>
              </div>
              <div className="mt-4 text-[11px] text-[#5D5F66]">Требуется Windows 10+. Доступна бесплатная версия.</div>
            </motion.div>

            <motion.div
              data-step="1"
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              className="mb-[20vh] flex min-h-[80vh] flex-col justify-center border-t border-[#1E2028]/40"
            >
              <div className="mb-4 font-mono text-xs text-[#7C5CFC]">Шаг 01 // Инициализация</div>
              <h2 className="mb-4 text-3xl font-bold">Инициализация инжектора памяти</h2>
              <p className="mb-8 max-w-[500px] leading-relaxed text-[#8B8D94]">
                Вы запускаете софт на ПК. Экстрактор подготавливает виртуальные порты и переводит инжектор в режим ожидания, готовясь к перехвату сегментов запущенного процесса игры.
              </p>
              <div className="rounded-xl border border-[#1E2028] bg-[#10131A]/70 px-4 py-3 text-sm leading-relaxed text-[#A8ABB3]">
                <span className="font-semibold text-[#7C5CFC]">СТАТУС: Инжектор инициализирован</span><br />
                <span>Процесс назначения: gta_sa.exe</span><br />
                <span>Ключи дешифрования: ЗАГРУЖЕНЫ</span>
              </div>
            </motion.div>

            <motion.div
              data-step="2"
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              className="mb-[20vh] flex min-h-[80vh] flex-col justify-center border-t border-[#1E2028]/40"
            >
              <div className="mb-4 font-mono text-xs text-[#7C5CFC]">Шаг 02 // Дамп</div>
              <h2 className="mb-4 text-3xl font-bold">Дамп адресного пространства памяти</h2>
              <p className="mb-8 max-w-[500px] leading-relaxed text-[#8B8D94]">
                Подключитесь к серверу. Инжектор мгновенно считывает защищенную виртуальную память активного игрового процесса gta_sa.exe, обходя стандартные клиентские шифрования.
              </p>
              <div className="rounded-xl border border-[#1E2028] bg-[#10131A]/70 px-4 py-3 text-sm leading-relaxed text-[#A8ABB3]">
                <span className="font-semibold text-[#fbbf24]">ПРОЦЕСС: Чтение блоков памяти</span><br />
                <span>Диапазон адресов: 0x00400000 - 0x0085A000</span><br />
                <span>Скорость: 1.2 GB/сек (Дамп активен)</span>
              </div>
            </motion.div>

            <motion.div
              data-step="3"
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              className="flex min-h-[80vh] flex-col justify-center border-t border-[#1E2028]/40"
            >
              <div className="mb-4 font-mono text-xs text-[#7C5CFC]">Шаг 03 // Успех</div>
              <h2 className="mb-4 text-3xl font-bold">Декомпиляция и экспорт файлов</h2>
              <p className="mb-8 max-w-[500px] leading-relaxed text-[#8B8D94]">
                Ресурсы полностью расшифрованы. Утилита конвертирует .luac в .lua, сохраняет CEF-интерфейсы в HTML/CSS и выгружает 3D-модели в рабочую директорию.
              </p>
              <div className="rounded-xl border border-[#1E2028] bg-[#10131A]/70 px-4 py-3 text-sm leading-relaxed text-[#A8ABB3]">
                <span className="font-semibold text-[#10b981]">ГОТОВО: Извлечено 1,420 файлов</span><br />
                <span>Lua-скрипты (.lua, .ini) - 14 файлов</span><br />
                <span>3D-модели (.dff) и текстуры - 1,406 файлов</span>
              </div>
            </motion.div>
          </div>

          <div className={`relative min-h-[300vh] transition-transform duration-700 ${activeStep === 3 ? "lg:translate-y-14" : "lg:translate-y-0"}`}>
            <ScrollStory activeStep={activeStep} />
          </div>
        </div>

        <section id="features" className="mb-[20vh] border-t border-[#1E2028]/40 pt-14">
          <h2 className="mb-10 text-3xl font-bold tracking-tight lg:text-4xl">Что умеет софт</h2>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">
            <div className="space-y-4">
              <h3 className="font-semibold text-white">Извлечение</h3>
              <div className="space-y-3 text-[#D4D6DB]">
                <p>+ Дамп памяти процесса через MiniDumpWriteDump</p>
                <p>+ Парсинг и декомпиляция байт-кода скриптов Lua</p>
                <p>+ Выгрузка CEF-страниц (телефоны, HUD, инвентарь)</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-white">Анализ</h3>
              <div className="space-y-3 text-[#D4D6DB]">
                <p>+ Алгоритм автоматического поиска рецептов крафта</p>
                <p>+ База соответствия ID предметов и транспорта</p>
                <p>+ Считывание игровых координат и геометрии карт</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-white">Экспорт</h3>
              <div className="space-y-3 text-[#D4D6DB]">
                <p>+ Полностью чистые декомпилированные .lua файлы</p>
                <p>+ Полностью рабочие веб-интерфейсы HTML/CSS/JS</p>
                <p>+ Сборка экспорта в ZIP-архив в один клик</p>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="mb-[20vh] border-t border-[#1E2028]/40 pt-14">
          <h2 className="mb-4 text-center text-4xl font-bold">Тарифы</h2>
          <p className="mx-auto mb-12 max-w-[760px] text-center text-[#8B8D94]">
            Выберите подходящий план: от базового набора до полного пакета с автоматизацией и расширенным анализом.
          </p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="group relative overflow-hidden rounded-2xl border border-[#1E2028] transition-all duration-300 hover:-translate-y-2"
            >
              <img src="/images/starter.png" alt="Starter" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-[#0C0E12]" />

              <div className="relative z-10 flex h-[440px] flex-col justify-end p-6">
                <h3 className="text-xl font-semibold text-white">Starter</h3>
                <div className="mt-2 text-4xl font-extrabold text-white">
                  499₽
                  <span className="ml-1 text-sm text-[#8B8D94]">/мес</span>
                </div>

                <p className="mt-3 text-sm text-[#B0B3BD]">
                  Базовый набор инструментов для извлечения и просмотра ресурсов.
                </p>

                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => setOpenPlan(openPlan === "starter" ? null : "starter")}
                    className="flex-1 rounded-lg border border-white/20 py-2.5 text-sm font-medium transition-all hover:border-[#7C5CFC]"
                  >
                    Подробнее
                  </button>

                  <Link
                    href="/auth/signup?plan=starter"
                    className="flex-1 rounded-lg border border-white/20 py-2.5 text-center text-sm font-medium transition-all hover:bg-[#7C5CFC]"
                  >
                    Купить
                  </Link>
                </div>

                <div className={`overflow-hidden transition-all duration-500 ${openPlan === "starter" ? "mt-4 max-h-[400px]" : "max-h-0"}`}>
                  <div className="space-y-2 rounded-xl border border-[#1E2028] bg-[#13161D]/80 p-4 text-sm text-[#B0B3BD]">
                    <p>Поиск лаунчеров Arizona RP</p>
                    <p>Сбор моделей и текстур</p>
                    <p>Распаковка архивов</p>
                    <p>Парсинг JSON файлов</p>
                    <p>Просмотр Lua / JS / HTML / CSS</p>
                    <p>Базовый отчет</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-[#7C5CFC]/40 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="absolute top-4 right-4 z-20 rounded-full bg-[#7C5CFC] px-3 py-1 text-xs font-medium">
                Популярный
              </div>

              <img src="/images/pro.png" alt="Pro" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-[#0C0E12]" />

              <div className="relative z-10 flex h-[440px] flex-col justify-end p-6">
                <h3 className="text-xl font-semibold text-white">Pro</h3>
                <div className="mt-2 text-4xl font-extrabold text-white">
                  999₽
                  <span className="ml-1 text-sm text-[#8B8D94]">/мес</span>
                </div>

                <p className="mt-3 text-sm text-[#B0B3BD]">
                  Расширенный функционал для полного анализа ресурсов.
                </p>

                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => setOpenPlan(openPlan === "pro" ? null : "pro")}
                    className="flex-1 rounded-lg border border-white/20 py-2.5 text-sm font-medium transition-all hover:border-[#7C5CFC]"
                  >
                    Подробнее
                  </button>

                  <Link
                    href="/auth/signup?plan=pro"
                    className="flex-1 rounded-lg bg-[#7C5CFC] py-2.5 text-center text-sm font-medium transition-all hover:bg-[#6849df]"
                  >
                    Купить
                  </Link>
                </div>

                <div className={`overflow-hidden transition-all duration-500 ${openPlan === "pro" ? "mt-4 max-h-[400px]" : "max-h-0"}`}>
                  <div className="space-y-2 rounded-xl border border-[#1E2028] bg-[#13161D]/80 p-4 text-sm text-[#B0B3BD]">
                    <p>Все из Starter</p>
                    <p>Дамп памяти GTA SA</p>
                    <p>Lua Decompiler</p>
                    <p>CEF Extractor</p>
                    <p>Models Viewer</p>
                    <p>Audio Extractor</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="group relative overflow-hidden rounded-2xl border border-[#10b981]/40 transition-all duration-300 hover:-translate-y-2"
            >
              <img src="/images/ultimate.png" alt="Ultimate" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-[#0C0E12]" />

              <div className="relative z-10 flex h-[440px] flex-col justify-end p-6">
                <h3 className="text-xl font-semibold text-white">Ultimate</h3>
                <div className="mt-2 text-4xl font-extrabold text-white">
                  1999₽
                  <span className="ml-1 text-sm text-[#8B8D94]">/мес</span>
                </div>

                <p className="mt-3 text-sm text-[#B0B3BD]">
                  Максимальный набор инструментов и автоматизация всей архитектуры.
                </p>

                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => setOpenPlan(openPlan === "ultimate" ? null : "ultimate")}
                    className="flex-1 rounded-lg border border-white/20 py-2.5 text-sm font-medium transition-all hover:border-[#10b981]"
                  >
                    Подробнее
                  </button>

                  <Link
                    href="/auth/signup?plan=ultimate"
                    className="flex-1 rounded-lg border border-[#10b981]/50 py-2.5 text-center text-sm font-medium transition-all hover:bg-[#10b981] hover:text-black"
                  >
                    Купить
                  </Link>
                </div>

                <div className={`overflow-hidden transition-all duration-500 ${openPlan === "ultimate" ? "mt-4 max-h-[400px]" : "max-h-0"}`}>
                  <div className="space-y-2 rounded-xl border border-[#1E2028] bg-[#13161D]/80 p-4 text-sm text-[#B0B3BD]">
                    <p>Все из Starter и Pro</p>
                    <p>Easy Mode</p>
                    <p>Craft Analyzer</p>
                    <p>Interactive Map</p>
                    <p>ZIP Export</p>
                    <p>HTML Report</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="how-it-works" className="mb-[20vh] border-t border-[#1E2028]/50 pt-14">
          <h2 className="mb-12 text-3xl font-bold tracking-tight text-[#ECEFF5] lg:text-4xl">Как это работает</h2>

          <motion.div
            variants={stepsContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="relative"
          >
            <div className="absolute left-[11px] top-2 hidden h-[calc(100%-16px)] w-px bg-[#252B39] md:block" />

            <div className="space-y-10">
              <motion.div variants={stepItem} className="relative flex gap-5">
                <div className="mt-1 hidden h-6 w-6 shrink-0 items-center justify-center md:flex">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8A7CFF]" />
                </div>
                <div className="max-w-3xl">
                  <p className="mb-2 text-[14px] font-medium tracking-wide text-[#6A7082]">Step 1</p>
                  <h3 className="mb-3 text-2xl font-semibold text-[#F2F5FA]">Запустите софт</h3>
                  <p className="text-lg leading-relaxed text-[#98A0B3]">
                    Откройте утилиту на вашем ПК с Windows и активируйте ее лицензионным ключом.
                  </p>
                </div>
              </motion.div>

              <motion.div variants={stepItem} className="relative flex gap-5">
                <div className="mt-1 hidden h-6 w-6 shrink-0 items-center justify-center md:flex">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8A7CFF]" />
                </div>
                <div className="max-w-3xl">
                  <p className="mb-2 text-[14px] font-medium tracking-wide text-[#6A7082]">Step 2</p>
                  <h3 className="mb-3 text-2xl font-semibold text-[#F2F5FA]">Зайдите на сервер</h3>
                  <p className="text-lg leading-relaxed text-[#98A0B3]">
                    Утилита автоматически подключится к памяти в фоновом режиме.
                  </p>
                </div>
              </motion.div>

              <motion.div variants={stepItem} className="relative flex gap-5">
                <div className="mt-1 hidden h-6 w-6 shrink-0 items-center justify-center md:flex">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8A7CFF]" />
                </div>
                <div className="max-w-3xl">
                  <p className="mb-2 text-[14px] font-medium tracking-wide text-[#6A7082]">Step 3</p>
                  <h3 className="mb-3 text-2xl font-semibold text-[#F2F5FA]">Заберите ресурсы</h3>
                  <p className="text-lg leading-relaxed text-[#98A0B3]">
                    Все файлы автоматически сохранятся в вашу директорию.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </div>

      <footer className="relative z-10 mt-20 border-t border-[#1E2028] bg-black px-20 py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 text-sm">
            <h4 className="font-semibold text-white">Продукт</h4>
            <ul className="space-y-2 text-[#8B8D94]">
              <li><a href="#features">Функции</a></li>
              <li><a href="#pricing">Тарифы</a></li>
              <li><Link href="/auth/signup">Скачать софт</Link></li>
            </ul>
          </div>

          <div className="space-y-4 text-sm">
            <h4 className="font-semibold text-white">Ресурсы</h4>
            <ul className="space-y-2 text-[#8B8D94]">
              <li><span className="cursor-pointer" onClick={() => alert("Документация API загружена!")}>Документация API</span></li>
              <li><span className="cursor-pointer" onClick={() => alert("Инструкции декомпилятора загружены!")}>Руководство Lua Carver</span></li>
              <li><span className="cursor-pointer" onClick={() => alert("Обратная связь: help@extractor.pro")}>Поддержка</span></li>
            </ul>
          </div>

          <div className="space-y-4 text-sm">
            <h4 className="font-semibold text-white">Юридические данные</h4>
            <ul className="space-y-2 text-[#8B8D94]">
              <li><span className="cursor-pointer transition-colors hover:text-[#EDEDEF]" onClick={() => setActiveDoc("tos")}>Условия использования</span></li>
              <li><span className="cursor-pointer transition-colors hover:text-[#EDEDEF]" onClick={() => setActiveDoc("privacy")}>Политика конфиденциальности</span></li>
              <li><span className="cursor-pointer transition-colors hover:text-[#EDEDEF]" onClick={() => setActiveDoc("eula")}>Лицензионное соглашение</span></li>
            </ul>
          </div>

          <div className="space-y-4 text-sm">
            <h4 className="font-semibold text-white">Сообщество</h4>
            <ul className="space-y-2 text-[#8B8D94]">
              <li><a href="https://t.me" target="_blank" rel="noopener noreferrer">Наш Telegram</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub репозиторий</a></li>
              <li><a href="https://discord.gg" target="_blank" rel="noopener noreferrer">Discord-сервер</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#1E2028] pt-6 text-xs text-[#6C707A] md:flex-row md:justify-between">
          <span>© 2026 Arizona RP Extractor. Все права защищены. Не аффилировано с Arizona Games.</span>
          <span>Made by Stepa and TeamB</span>
        </div>
      </footer>

      {activeDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg">
          <div className="flex max-h-[80vh] w-full max-w-[600px] flex-col overflow-hidden rounded-2xl border border-[#1E2028] bg-[#13161D] shadow-2xl">
            <div className="flex h-12 items-center justify-between border-b border-[#1E2028] bg-white/[0.02] px-5">
              <span className="text-xs font-bold text-[#EDEDEF]">{legalContent[activeDoc].title}</span>
              <button onClick={() => setActiveDoc(null)} className="text-lg text-[#8B8D94] hover:text-white">
                x
              </button>
            </div>

            <div
              className="overflow-y-auto p-8 text-sm leading-relaxed text-[#8B8D94] select-text
              [&_h3]:mt-4 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-white
              [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-1"
              dangerouslySetInnerHTML={{ __html: legalContent[activeDoc].html }}
            />
          </div>
        </div>
      )}
    </div>
  );
}