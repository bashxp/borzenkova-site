import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowRight, ArrowDown, Gift, Menu, X, ChevronRight, ChevronDown, Send, MessageCircle, Phone, Copy, Check, ShieldCheck, Scale, Users, Brain, BriefcaseBusiness, MapPin, Mail} from 'lucide-react';
import './styles.css';
import {firstMeetingPost, type ArticleSection} from './firstMeetingPost';
import {impostorPost} from './impostorPost';
import {spotlightPost} from './spotlightPost';
import {ikeaRelationshipsPost} from './ikeaRelationshipsPost';
import {confirmationBiasPost} from './confirmationBiasPost';
import {proustPost} from './proustPost';
import {planningFallacyPost} from './planningFallacyPost';
import {hedonicAdaptationPost} from './hedonicAdaptationPost';

const asset=(name:string)=>`${import.meta.env.BASE_URL}assets/${name}`;

const businessServiceGroups=[
 {title:'Собственнику и руководителю',services:[
  {price:'6 000 ₽ / 60 минут',title:'Индивидуальная консультация бизнес-психолога',text:'Разбираем рабочую ситуацию, ваши переживания и возможные действия, чтобы определить следующий шаг.'},
  {price:'22 000 ₽ / 4 встречи по 60 минут',title:'Регулярное психологическое сопровождение руководителя',text:'Встречи для работы с повторяющимися трудностями, нагрузкой и отношениями в бизнесе.'},
  {price:'6 000 ₽ / 60 минут',title:'Работа с выгоранием, перегрузкой и потерей интереса к бизнесу',text:'Исследуем источники истощения, пересматриваем нагрузку и ищем способы восстановить силы и интерес к работе.'},
  {price:'8 000 ₽ / 90 минут',title:'Помощь в принятии сложных решений',text:'Проясняем варианты, внутренние противоречия и последствия. Решение остаётся за вами.'},
  {price:'6 000 ₽ / 60 минут',title:'Работа с гиперконтролем и трудностями делегирования',text:'Разбираем, что мешает доверять команде, и определяем границы контроля и передачи задач.'},
  {price:'22 000 ₽ / 4 встречи',title:'Сопровождение перехода в новую управленческую роль',text:'Помогаю освоиться после повышения, смены компании или выхода из операционного управления.'},
  {price:'8 000 ₽ / 90 минут',title:'Развитие управленческих навыков и лидерства',text:'На ваших рабочих ситуациях разбираем постановку задач, обратную связь, границы и ответственность руководителя.'}
 ]},
 {title:'Оценка кандидатов и сотрудников',services:[
  {price:'10 000 ₽ / человек',title:'Психологическая диагностика кандидата при приёме на работу',text:'Оцениваем мотивацию, стиль взаимодействия и поведение в рабочих ситуациях с учётом требований должности.'},
  {price:'от 20 000 ₽ / человек',title:'Углублённая оценка кандидата на руководящую должность',text:'Изучаем управленческий опыт, способы принятия решений и взаимодействия с командой. Обсуждаем сильные стороны и возможные риски.'},
  {price:'25 000 ₽ / пара',title:'Оценка особенностей взаимодействия кандидата с будущим руководителем',text:'Сопоставляем рабочие ожидания и стили общения, определяем возможные точки напряжения и условия сотрудничества.'},
  {price:'от 20 000 ₽ / человек',title:'Оценка действующего руководителя',text:'Исследуем компетенции, стиль управления и потенциал развития, формулируем рекомендации для дальнейшей работы.'},
  {price:'12 000 ₽ / человек',title:'Оценка сотрудников перед повышением или переводом',text:'Сопоставляем опыт и особенности сотрудника с новой ролью, определяем необходимую поддержку при переходе.'},
  {price:'от 60 000 ₽ / проект',title:'Оценка управленческой команды',text:'Рассматриваем сильные стороны участников, распределение ролей и то, как команда принимает совместные решения.'},
  {price:'от 15 000 ₽ / оцениваемый сотрудник',title:'Оценка «360 градусов»',text:'Собираем и разбираем обратную связь от руководителя, коллег и подчинённых, выделяем направления развития.'},
  {price:'от 80 000 ₽ / проект',title:'Ассессмент-центр',text:'Оценка рабочих компетенций через деловые задания и наблюдение по заранее согласованным критериям.'},
  {price:'от 60 000 ₽ / проект',title:'Формирование кадрового резерва и индивидуальных планов развития',text:'Определяем перспективные роли для сотрудников и составляем план развития под задачи компании.'}
 ]},
 {title:'Бизнес-партнёрам и предпринимательской семье',services:[
  {price:'от 40 000 ₽ / проект',title:'Подготовка договорённостей перед началом совместного бизнеса',text:'Обсуждаем цели, вклад, роли, деньги и порядок принятия решений до запуска партнёрства.'},
  {price:'30 000 ₽ / подготовка и встреча до 3 часов',title:'Рабочая встреча бизнес-партнёров',text:'Проясняем ожидания, роли и ответственность, фиксируем договорённости по вопросам, которые откладывались.'},
  {price:'от 60 000 ₽ / проект',title:'Сопровождение конфликта между совладельцами',text:'Помогаю организовать разговор об интересах сторон, причинах разногласий и возможных вариантах выхода из конфликта.'},
  {price:'от 40 000 ₽ / проект',title:'Пересмотр условий партнёрства',text:'Разбираем, какие договорённости перестали работать и что нужно изменить в распределении ролей и ответственности.'},
  {price:'от 80 000 ₽ / проект',title:'Сопровождение выхода одного из партнёров из бизнеса',text:'Помогаю подготовить сложные переговоры, обсудить ожидания сторон и последовательность перехода.'},
  {price:'от 100 000 ₽ / проект',title:'Психологическое сопровождение передачи семейного бизнеса и управления',text:'Работаем с ожиданиями поколений, доверием и изменением ролей в семье и компании.'},
  {price:'12 000 ₽ / совместная встреча до 90 минут',title:'Консультирование по вопросам семейных и деловых отношений',text:'Разбираем ситуации, в которых семейные переживания и решения в бизнесе влияют друг на друга.'}
 ]},
 {title:'Команда и система управления',services:[
  {price:'от 40 000 ₽ / проект',title:'Диагностика взаимодействия и распределения ролей в команде',text:'Выясняем, где возникают сбои в коммуникации, дублирование задач и размытая ответственность.'},
  {price:'от 30 000 ₽ / проект',title:'Разбор конфликтов между сотрудниками, руководителями или подразделениями',text:'Исследуем причины напряжения и помогаем участникам выработать рабочие договорённости.'},
  {price:'от 40 000 ₽ / сессия до 4 часов с подготовкой',title:'Командная сессия для выработки рабочих договорённостей',text:'Проводим общую встречу, чтобы согласовать правила взаимодействия, порядок решений и ответственность за задачи.'},
  {price:'от 70 000 ₽ / рабочий день с подготовкой',title:'Стратегическая сессия для руководителей',text:'Организуем обсуждение целей и приоритетов компании, фиксируем решения, ответственных и следующие шаги.'},
  {price:'от 60 000 ₽ / месяц',title:'Сопровождение организационных изменений',text:'Разбираем реакцию команды на перемены, готовим коммуникацию и поддержку руководителей в переходный период.'},
  {price:'от 60 000 ₽ / проект',title:'Разработка организационной структуры, распределение полномочий и ответственности',text:'Соотносим структуру с задачами бизнеса, проясняем роли, зоны ответственности и порядок взаимодействия.'},
  {price:'от 60 000 ₽ / проект',title:'Диагностика и развитие корпоративной культуры',text:'Исследуем действующие нормы и привычки команды, определяем, какие из них поддерживают цели компании, а какие мешают.'},
  {price:'15 000 ₽ / разбор до 2 часов с подготовкой',title:'Консультирование по мотивации персонала',text:'Разбираем, что влияет на вовлечённость сотрудников, и подбираем подходы к мотивации с учётом задач бизнеса.'}
 ]},
 {title:'Психологическая поддержка и обучение сотрудников',services:[
  {price:'4 000 ₽ / 60 минут',title:'Индивидуальные консультации сотрудников за счёт работодателя',text:'Личные встречи для работы с напряжением и трудными ситуациями. Границы конфиденциальности согласуются до начала работы.'},
  {price:'от 40 000 ₽ / месяц',title:'Регулярная программа психологической поддержки компании',text:'Составляем программу консультаций и групповых мероприятий с понятным порядком обращения и согласованным графиком.'},
  {price:'от 25 000 ₽ / групповой практикум до 3 часов',title:'Профилактика профессионального выгорания',text:'Помогаем замечать признаки перегрузки, обсуждаем рабочие условия и способы восстановления.'},
  {price:'от 20 000 ₽ / мероприятие до 2 часов',title:'Лекции и практикумы по управлению стрессом',text:'Разбираем реакции на стресс и осваиваем практические способы справляться с напряжением в рабочем дне.'},
  {price:'от 35 000 ₽ / тренинг до 4 часов',title:'Тренинги по коммуникации и работе с конфликтами',text:'На рабочих примерах тренируем обратную связь, сложные разговоры и поиск договорённостей.'},
  {price:'от 40 000 ₽ / тренинг до 4 часов',title:'Обучение руководителей взаимодействию с командой',text:'Практикуем постановку задач, обсуждение ошибок, поддержку сотрудников и разговоры о результатах.'}
 ]}
];

const businessPricingNotes=[
 'Пакет из четырёх встреч — согласованный объём работы. Продолжительность сопровождения зависит от задачи и обсуждается индивидуально.',
 'Индивидуальная диагностика включает интервью, согласованные методики, письменное заключение и обсуждение результатов. Для командных проектов заранее определяем число участников и объём оценки.',
 'Состав юридической работы согласуется заранее: изучение документов, подготовка соглашений и участие в переговорах включаются в стоимость в пределах оговорённого объёма.',
 'Для месячного сопровождения заранее устанавливаем количество встреч и перечень работ. Разработка системы мотивации целиком рассчитывается отдельно от консультации.',
 'Базовая программа за 40 000 ₽ в месяц включает восемь индивидуальных консультаций и одну групповую встречу до часа. Число участников групповых мероприятий согласуется заранее.'
];

const personalSituations=[
 {title:'Не понимаю, куда двигаться дальше',text:'Когда прежние ориентиры больше не помогают, а новое решение ещё не появилось.'},
 {title:'Тревога не отпускает',text:'Когда мысли постоянно возвращаются к плохому сценарию и трудно почувствовать опору.'},
 {title:'Отношения стали источником боли',text:'Когда разговоры не помогают, близость исчезает или один и тот же конфликт повторяется.'},
 {title:'Переживаю расставание или развод',text:'Когда нужно выдержать перемены, сохранить себя и принимать непростые решения.'},
 {title:'Трудно защищать свои границы',text:'Когда сложно отказать, попросить о важном или перестать жить по чужим ожиданиям.'},
 {title:'Внешне всё хорошо, а внутри пусто',text:'Когда привычная жизнь продолжается, но в ней больше нет радости, смысла или живого интереса.'}
];

const psychologistLegalSituations=[
 {title:'Договор с клиентом',text:'Подготовка понятных условий работы: формат встреч, оплата, отмена, перенос и границы ответственности.'},
 {title:'Персональные данные',text:'Согласия, анкеты и правила хранения информации, которую психолог получает от клиента.'},
 {title:'Сайт и запись на консультацию',text:'Проверка формы записи, обязательных документов, описания услуг и публичных текстов.'},
 {title:'Конфликт или претензия клиента',text:'Разбор ситуации, переписки и возможных действий без лишней эскалации.'},
 {title:'Начало частной практики',text:'Юридическая основа работы, порядок оплаты и документы, необходимые на старте.'},
 {title:'Реклама и экспертный контент',text:'Проверка формулировок, обещаний результата и границ между психологической и медицинской помощью.'}
];

type BlogPost = {slug:string;tag:string;title:string;lead:string;read:string;body:string[];sections?:ArticleSection[];cover?:boolean|'impostor'|'spotlight'|'ikea'|'confirmation'|'hedonic'|'planning'|'proust';ctaTitle?:string};
const posts:BlogPost[]=[
 proustPost,
 planningFallacyPost,
 hedonicAdaptationPost,
 confirmationBiasPost,
 ikeaRelationshipsPost,
 spotlightPost,
 impostorPost,
 firstMeetingPost,
];

const products=[
 {kicker:'ЛЁГКИЙ ПЛАТНЫЙ ВХОД',title:'Карта решения',price:'Пилот · 4 900 ₽',text:'35–45 минут и письменная карта: факты, главный узел, цена паузы, зона контроля и ближайший исполнимый шаг.'},
 {kicker:'ОСНОВНОЙ B2C-ПРОДУКТ',title:'Точка ясности',price:'4 недели · пилот 39 000 ₽',text:'Четыре встречи, критерии решения, подготовка сложного разговора и план действий на ближайшие 30 дней.'},
 {kicker:'ОСНОВНОЙ B2B-ПРОДУКТ',title:'Передача без потери',price:'Диагностика · пилот 120 000 ₽',text:'Карта полномочий, риски перехода, правила эскалации и дорожная карта передачи управления на 30/60/90 дней.'}
];

// Полночь 1 февраля по иркутскому времени.
const newYearOfferEnd = Date.parse('2027-02-01T00:00:00+08:00');
const singleSession = {regular: 4000, discounted: 3000};
const sessionInTen = {regular: 3500, discounted: 2500};

function HolidayLights(){
  return <svg className="offerLights" viewBox="0 0 200 24" aria-hidden="true" focusable="false">
    <path d="M0 1 Q50 19 100 3 Q150 19 200 1" fill="none" stroke="#c9b991" strokeWidth="1.2"/>
    {[
      [12, 5, -18, '#ffd274'], [30, 9, -8, '#fb947a'], [50, 10.5, 5, '#ffe5ac'],
      [70, 9.5, 12, '#a7ded9'], [90, 6, 18, '#ffd274'], [110, 6, -18, '#fb947a'],
      [130, 9.5, -12, '#ffe5ac'], [150, 10.5, -5, '#a7ded9'], [170, 9, 8, '#ffd274'],
      [188, 5, 18, '#fb947a']
    ].map(([x, y, angle, color]) => <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`} fill={String(color)}>
      <circle cy="6" r="6" opacity=".14"/>
      <path d="M-1.5 0h3v3h-3z" fill="#c9b991"/>
      <ellipse cy="6" rx="2.8" ry="3.8"/>
      <circle cx="-.8" cy="5" r=".9" fill="#fff"/>
    </g>)}
  </svg>;
}

function useNewYearOffer(){
  const [onSale, setOnSale] = useState(() => Date.now() < newYearOfferEnd);
  useEffect(() => {
    if (!onSale) return;
    let timer: number;
    function checkEnd(){
      const remaining = newYearOfferEnd - Date.now();
      if (remaining <= 0) {
        setOnSale(false);
        return;
      }
      // Период акции длиннее максимального интервала одного таймера браузера.
      timer = window.setTimeout(checkEnd, Math.min(remaining, 86400000));
    }
    checkEnd();
    return () => window.clearTimeout(timer);
  }, [onSale]);
  return onSale;
}

const rubles = (amount: number) => amount.toLocaleString('ru-RU') + '\u00a0₽';
const giftPrice = rubles(7000);
const bookingTelegram = 'https://t.me/Olga_Sergeevna_Borzenkova';
const giftMessage = `Здравствуйте, Ольга! Хочу оформить подарочный сертификат на 3 сессии терапии за ${giftPrice}.`;

function GiftAnnouncement(){
  return <a className="giftAnnouncement" href="#gift">
    <Gift size={21} strokeWidth={1.5} aria-hidden="true"/>
    <span>Новогодний сертификат <span>3 сессии терапии за {giftPrice}</span></span>
    <ArrowDown size={18} aria-hidden="true"/>
  </a>;
}

function useCopyText(text: string){
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  async function copy(){
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }
  return {status, copy, reset: () => setStatus('idle')};
}

function GiftOrder({onClose}: {onClose: () => void}){
  const dialog = React.useRef<HTMLDialogElement>(null);
  const message = useCopyText(giftMessage);
  useEffect(() => { dialog.current?.showModal(); }, []);

  return <dialog className="giftDialog" ref={dialog} aria-labelledby="orderTitle" aria-describedby="orderIntro"
    onClose={onClose} onClick={event => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    }}>
    <div className="giftPanel">
      <button type="button" className="giftClose" aria-label="Закрыть" onClick={() => dialog.current?.close()}><X size={21}/></button>
      <p className="giftLabel">3 сессии терапии · {giftPrice}</p>
      <h3 id="orderTitle">Оформить сертификат</h3>
      <p id="orderIntro">Напишите мне в MAX или Telegram. В переписке договоримся, как оплатить и получить сертификат.</p>
      <div className="giftMessage">
        <p>{giftMessage}</p>
        <button type="button" onClick={message.copy} onBlur={message.status === 'copied' ? message.reset : undefined}>
          {message.status === 'copied' ? <Check size={16} aria-hidden="true"/> : <Copy size={16} aria-hidden="true"/>}
          <span aria-live="polite">{message.status === 'copied' ? 'Текст скопирован' : 'Скопировать текст'}</span>
        </button>
        {message.status === 'manual' && <p role="status">Выделите и скопируйте текст вручную.</p>}
      </div>
      <a className="giftTelegram button" href={`${bookingTelegram}?text=${encodeURIComponent(giftMessage)}`} target="_blank" rel="noreferrer">
        <Send size={18} aria-hidden="true"/>Написать в Telegram<ArrowRight size={18} aria-hidden="true"/>
      </a>
      <MaxBooking/>
      <p className="giftHint">В Telegram откроется черновик. В MAX можно вставить текст из этого окна. Отправьте сообщение в чате.</p>
    </div>
  </dialog>;
}

function GiftCertificate(){
  const [ordering, setOrdering] = useState(false);
  return <section className="giftCertificate" id="gift" aria-labelledby="giftTitle">
    <img className="giftImage" src={asset('new-year-gift.webp')} width="1254" height="1254" alt="Открытка «Для тебя» в тёмно-зелёном конверте с медной лентой и еловой веточкой" />
    <div className="giftCopy">
      <p className="giftLabel">Новогодний подарочный сертификат</p>
      <h2 id="giftTitle">Подарите тому, кто вам дорог,<br/> <em>шанс начать новую жизнь</em></h2>
      <div className="giftStory">
        <p>Возможно, ответ на вопрос «Что тебе подарить на Новый год?» вы услышали ещё летом.</p>
        <blockquote>«Я давно хочу к психологу, но всё откладываю…»</blockquote>
        <p>Иногда события, которые давно остались в прошлом, продолжают управлять нашей сегодняшней жизнью.</p>
        <p>Терапия помогает переработать болезненный опыт, чтобы прошлое меньше влияло на настоящее.</p>
      </div>
      <div className="giftOffer">
        <div className="giftPrice">
          <span>3 сессии терапии</span>
          <del aria-label="Обычная стоимость трёх сессий">{rubles(3 * singleSession.regular)}</del>{' '}
          <strong>{giftPrice}</strong>
        </div>
        <button type="button" className="button" aria-haspopup="dialog" onClick={() => setOrdering(true)}>
          <Gift size={19} strokeWidth={1.6} aria-hidden="true"/>Подарить сертификат
        </button>
      </div>
      {ordering && <GiftOrder onClose={() => setOrdering(false)}/>}
    </div>
  </section>;
}

function PersonalPricing({onSale}: {onSale: boolean}){
  function price({regular, discounted}: typeof singleSession, count = 1){
    const regularPrice = rubles(regular * count);
    if (!onSale) return regularPrice;
    return <><del aria-label={`Прежняя цена ${regularPrice}`}>{regularPrice}</del> {rubles(discounted * count)}</>;
  }

  return <article className="pricingCard pricingPersonal">
    <h3>Личные вопросы</h3>
    {onSale && <p className="pricingOffer">
      <strong><HolidayLights/>Новогодняя скидка</strong>{' '}
      <span>до <time dateTime="2027-01-31">31 января 2027 года</time> включительно</span>
    </p>}
    <dl className="pricingOptions">
      <div>
        <dt>Одна сессия</dt>
        <dd>{price(singleSession)}</dd>
      </div>
      <div>
        <dt>При бронировании 10 сессий</dt>
        <dd>{price(sessionInTen)} <span>за сессию</span></dd>
        <dd className="pricingNote">{price(sessionInTen, 10)} за 10 сессий</dd>
      </div>
    </dl>
    <a className="pricingCta" href="#contact">Записаться на встречу <ArrowRight size={17}/></a>
  </article>
}

const bookingNumber = '(904) 126-30-02';
const bookingPhone = '+7' + bookingNumber.replace(/\D/g, '');

function MaxBooking(){
  const phone = useCopyText(bookingPhone);

  return <details className="maxBooking" onToggle={event => {
    if (!event.currentTarget.open) phone.reset();
  }}>
    <summary className="button ivory">
      <MessageCircle size={18} aria-hidden="true"/>Написать в MAX<ChevronDown size={18} aria-hidden="true"/>
    </summary>
    <div className="maxInstructions">
      <div className="maxNumber">
        <strong>+7 {bookingNumber}</strong>
        <button type="button" onClick={phone.copy} onBlur={phone.status === 'copied' ? phone.reset : undefined}>
          {phone.status === 'copied' ? <Check size={16} aria-hidden="true"/> : <Copy size={16} aria-hidden="true"/>}
          <span aria-live="polite">{phone.status === 'copied' ? 'Скопировано' : 'Скопировать'}</span>
        </button>
      </div>
      {phone.status === 'manual' && <p role="status">Скопируйте номер вручную или введите его в MAX.</p>}
      <p>В MAX откройте «Чаты», вставьте мой номер в поиск и нажмите «Найти по номеру». В открывшемся чате напишите мне.</p>
      <a href="https://web.max.ru/" target="_blank" rel="noreferrer">Открыть веб-версию MAX <ArrowRight size={16} aria-hidden="true"/></a>
    </div>
  </details>;
}

function Logo(){return <a className="logo" href="#top"><span>ОЛЬГА</span><small>БОРЗЕНКОВА</small></a>}
function Header(){const [open,setOpen]=useState(false);return <header><div className="headerBrand"><Logo/><span className="headerRole">Кризисный консультант с высшим юридическим и психологическим образованием<span className="headerFormat">Очно в Иркутске · Онлайн из любой точки мира</span></span></div><button className="menuButton" aria-label="Меню" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav className={open?'open':''} onClick={()=>setOpen(false)}><a href="#socials">Социальные сети</a><a className="navCta" href="#contact">Записаться на встречу</a><a className="navPrice" href="#pricing">Стоимость</a><a href="#documents">Документы</a><a href="#office">Адрес</a></nav></header>}

function Home(){
  const onSale = useNewYearOffer();
  return <><div id="top"/>
{onSale && <GiftAnnouncement/>}
<section className="hero"><Header/><div className="heroShade"/><div className="heroCopy"><p className="eyebrow light">ЧЕЛОВЕК · СИСТЕМА · ПРАВО</p><h1 className="heroPromise">Я буду держать тебя за руку,<br/><span>пока твой привычный мир разваливается на части,</span></h1><p className="heroPromiseContinuation">помогая вернуть ясность, найти опору, принять решение и сделать следующий шаг.</p><div className="heroActions"><a className="button copper" href="#personal">Личные вопросы <ArrowRight size={18}/></a><a className="button outline" href="#business">Бизнес <ArrowRight size={18}/></a><a className="button outline" href="#psychologist-law">Юрист для психологов <ArrowRight size={18}/></a></div></div></section>
{onSale && <GiftCertificate/>}
<main>
<section className="about aboutFacts" id="about">
<div className="sectionHead"><h2>Обо мне в фактах</h2></div>

<div className="factsGrid">
<div className="aboutFact"><h3>Высшее образование</h3><p>Иркутский государственный университет, юридический институт.</p><p>Иркутский государственный университет, факультет психологии.</p></div>
<div className="aboutFact"><h3>Магистратура</h3><p>Иркутский государственный медицинский университет<br/>Консультативная психология и психотерапия</p></div>
<div className="aboutFact"><h3>Аспирантура</h3><p>Байкальский государственный университет<br/>Кафедра уголовного права и криминологии</p></div>
<div className="aboutFact"><h3>EMDR-терапевт</h3><p>Член Национальной ассоциации EMDR России.</p></div>
<div className="aboutFact"><h3>22 года — в корпоративном праве и адвокатуре.</h3></div>
<div className="aboutFact"><h3>Аттестованный специалист по управлению персоналом и кадровой работе.</h3></div>
<div className="aboutFact"><p><strong>Консалтинг и инхаус крупного бизнеса</strong> — нефтяные компании, строительные холдинги, университеты, собственники и руководители.</p></div>
<div className="aboutFact"><p><strong>Преподаватель</strong> — криминология, уголовное право, уголовно-исполнительное право, трудовое право, гражданский и арбитражный процесс.</p></div>
<div className="aboutFact"><p><strong>3 языка</strong> — русский, английский, французский.</p></div>
<div className="aboutFact"><p><strong>4 детей</strong> — мой личный курс по управлению хаосом, переговорам и многозадачности и о том, как восстать из декрета.</p></div>
<div className="aboutFact"><p><strong>КМС по плаванию</strong> — умею держать темп и не тонуть, даже когда дистанция длинная.</p></div>
<div className="aboutFact"><p><strong>Победитель городских соревнований по смешанным единоборствам</strong> — знаю, что иногда для движения вперёд нужна не только голова, но и характер.</p></div>
<div className="aboutFact"><p><strong>Лучший молодой писатель года России</strong> — умею придавать форму тому, что трудно выразить словами.</p></div>
</div>
</section>
<section className="statement" id="approach"><p className="eyebrow">ГЛАВНЫЙ ПРИНЦИП</p><h2>У каждой сложной ситуации<br/><em>три измерения.</em></h2><p>Каждый личный выбор всегда затрагивает жизнь самого человека, систему, в которой он существует, и имеет правовые последствия. Я помогаю увидеть все три измерения проблемы и собрать решение, которое можно реализовать.</p><div className="triad"><div><span>01</span><h3>Человек</h3><p>Его чувства, мотивы, потребности и способность выполнить решение.</p></div><div><span>02</span><h3>Система</h3><p>Семья, бизнес, общество и государство: связи, роли и последствия для других людей.</p></div><div><span>03</span><h3>Право</h3><p>Юридические риски, обязанности, границы и действия, необходимые для реализации решения.</p></div></div></section>
<section className="directions"><div className="sectionHead"><p className="eyebrow">ТРИ НАПРАВЛЕНИЯ РАБОТЫ</p><h2>С чем вы хотите<br/><em>разобраться?</em></h2><p>Какой бы путь вы ни выбрали, мы будем смотреть на ситуацию целиком: что происходит с человеком, как устроена окружающая его система и какие правовые последствия может иметь решение.</p></div><div className="directionGrid"><a href="#personal" className="directionCard personalDirection"><span>01</span><h3>Личные вопросы</h3><p>Человек, его отношения и жизненные решения — с учётом интересов семьи, работы и возможных последствий.</p><b>Посмотреть ситуации <ArrowRight size={17}/></b></a><a href="#business" className="directionCard businessDirection"><span>02</span><h3>Бизнес</h3><p>Собственник, команда и компания — с учётом человеческих мотивов, бизнес-процессов и требований законодательства.</p><b>Посмотреть ситуации <ArrowRight size={17}/></b></a><a href="#psychologist-law" className="directionCard legalDirection"><span>03</span><h3>Юрист для психологов</h3><p>Создание юридически защищённой системы частной практики с учётом прав и законных интересов психолога и клиента.</p><b>Посмотреть ситуации <ArrowRight size={17}/></b></a></div></section>
<section className="personalServices" id="personal"><div className="sectionIntroWithPhoto servicePhotoBackground"><div className="sectionHead"><p className="eyebrow">ЛИЧНЫЕ ВОПРОСЫ</p><p>Психологические консультации в Иркутске</p><h2>Когда важно разобраться<br/><em>в себе и своей жизни</em></h2></div><img className="sectionInsetPhoto wideCrop" src={asset('olga-personal-window.webp')} width={1800} height={2400} alt="Ольга Борзенкова"/></div><div className="personalGrid">{personalSituations.map((s,i)=><article className="personalCard" key={s.title}><span>0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p><a href="#contact">Обсудить на встрече <ArrowRight size={17}/></a></article>)}</div><article className="divorceSupport" id="couples-therapy"><div className="divorceIntro"><p className="eyebrow">ПСИХОЛОГИЧЕСКОЕ КОНСУЛЬТИРОВАНИЕ ПАР</p><h3>Парная терапия</h3><p>Для пар, которые хотят лучше понимать друг друга, разобраться в повторяющихся конфликтах и определить, как строить отношения дальше. Можно обратиться на любом этапе отношений, независимо от того, состоите ли вы в браке.</p><a className="button copper" href="#contact">Обсудить на встрече <ArrowRight size={18}/></a></div><div className="divorceDetails"><ul><li><h4>Общение и повторяющиеся конфликты</h4><p>Разбираем, как возникают ссоры и взаимные обиды. Учимся говорить о потребностях и слышать друг друга.</p></li><li><h4>Доверие и эмоциональная близость</h4><p>Работаем с отчуждением, ревностью и переживаниями после измены. Обсуждаем, что каждому нужно для восстановления доверия.</p></li><li><h4>Границы, ожидания и договорённости</h4><p>Проясняем личные границы, распределение обязанностей, вопросы денег, времени вдвоём и отношений с родственниками.</p></li><li><h4>Семейные перемены и родительство</h4><p>Помогаю обсуждать изменения после рождения ребёнка, различия в подходах к воспитанию, переезд и другие переходные периоды.</p></li><li><h4>Решения о будущем отношений</h4><p>Исследуем ожидания обоих партнёров и возможные следующие шаги — в том числе, если вы сомневаетесь, продолжать ли отношения.</p></li></ul><p className="divorceNote">На первой встрече каждый сможет обозначить свой взгляд на ситуацию. Вместе согласуем цели, формат и продолжительность работы. Стоимость парной консультации обсуждается при записи.</p></div></article><article className="divorceSupport"><div className="divorceIntro"><p className="eyebrow">КОМПЛЕКСНОЕ СОПРОВОЖДЕНИЕ</p><h3>Развод под ключ</h3><p>Когда расставание затрагивает не только отношения, но и детей, имущество и дальнейшую жизнь. Помогаю пройти этот период, соединяя юридическую работу и психологическую поддержку.</p><a className="button copper" href="#contact">Обсудить задачу <ArrowRight size={18}/></a></div><div className="divorceDetails"><ul><li><h4>Сопровождение переговоров</h4><p>Подготовка к разговору с супругом, участие в переговорах и помощь в выработке договорённостей.</p></li><li><h4>Юридические консультации</h4><p>Разбор вопросов расторжения брака, алиментов, проживания детей и порядка общения с ними.</p></li><li><h4>Раздел имущества</h4><p>Анализ активов и обязательств, обсуждение вариантов раздела, подготовка договорённостей и документов.</p></li><li><h4>Психологическая поддержка взрослого</h4><p>Помощь в переживании расставания, восстановлении опоры и принятии решений в период перемен.</p></li><li><h4>Поддержка детей и родителей</h4><p>Психологическая помощь детям в переживании развода. Консультации родителей о том, как говорить с ребёнком о расставании и снизить влияние конфликта на него.</p></li></ul><p className="divorceNote">Состав сопровождения, количество встреч и стоимость согласуем после обсуждения ситуации. Досудебную работу и представительство в суде оговариваем отдельно.</p></div></article></section>
<section className="situations" id="business"><div className="sectionIntroWithPhoto servicePhotoBackground"><div className="sectionHead"><p className="eyebrow">БИЗНЕС</p><h2>Когда решение влияет<br/>не только на вас</h2><p>В бизнесе личное решение собственника меняет всю систему: команду, деньги, отношения и ответственность. Поэтому мы одновременно учитываем человека, устройство бизнеса и право.</p></div><img className="sectionInsetPhoto" src={asset('olga-about.webp')} width={1350} height={1800} alt="Ольга Борзенкова в золотистом жакете у стола"/></div><div className="businessServices"><p className="businessServicesHint">Выберите направление — раскройте список услуг</p>{businessServiceGroups.map((group,i)=><details className="businessServiceGroup" key={group.title}><summary><span className="businessGroupNumber">0{i+1}</span><span className="businessGroupTitle">{group.title}</span><span className="businessGroupCount">{group.services.length} услуг</span><ChevronRight className="businessGroupChevron" size={24}/></summary><div className="businessGroupContent"><ul className="businessServiceList">{group.services.map(service=><li key={service.title}><h3>{service.title}</h3><p>{service.text}</p></li>)}</ul><a className="businessGroupCta" href="#contact">Обсудить задачу<ArrowRight size={18}/></a></div></details>)}</div></section>
<section className="lawForPsychologists" id="psychologist-law"><div className="sectionIntroWithPhoto servicePhotoBackground"><div className="sectionHead"><p className="eyebrow">ЮРИСТ ДЛЯ ПСИХОЛОГОВ</p><h2>Чтобы практика была<br/><em>понятной и защищённой</em></h2><p>Документы должны защищать право, поддерживать рабочую систему и оставаться понятными живым людям — психологу и его клиенту.</p></div><img className="sectionInsetPhoto" src={asset('olga-law-sofa.webp')} alt="Ольга Борзенкова в чёрном жакете на светлом диване рядом с книгой Фрейда"/></div><div className="legalGrid">{psychologistLegalSituations.map((s,i)=><article className="legalCard" key={s.title}><span>0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p><a href="#contact">Обсудить задачу <ArrowRight size={17}/></a></article>)}</div></section>

<section className="pricing" id="pricing">
<div className="sectionHead"><p className="eyebrow">СТОИМОСТЬ УСЛУГ</p><h2>Форматы и стоимость</h2></div>
<div className="pricingGrid">
<PersonalPricing onSale={onSale}/>
<article className="pricingCard pricingLegal"><h3>Юрист для психологов</h3><dl className="pricingOptions"><div><dt>Консультация</dt><dd>5 000 ₽</dd></div><div><dt>Пакет документов</dt><dd>20 000 ₽</dd></div></dl><a className="pricingCta" href="#contact">Обсудить задачу <ArrowRight size={17}/></a></article>
<article className="pricingCard pricingBusiness"><h3>Бизнес</h3><p className="pricingDetails">Пять направлений работы — выберите блок, чтобы посмотреть стоимость услуг. Окончательная стоимость проектов определяется после обсуждения задачи, числа участников и объёма работы.</p><div className="businessServices">{businessServiceGroups.map((group,i)=><details className="businessServiceGroup" key={group.title}><summary><span className="businessGroupNumber">0{i+1}</span><span className="businessGroupTitle">{group.title}</span><span className="businessGroupCount">{group.services.length} услуг</span><ChevronRight className="businessGroupChevron" size={24}/></summary><div className="businessGroupContent"><dl className="businessPriceList">{group.services.map(service=><div key={service.title}><dt>{service.title}{service.title==='Ассессмент-центр'&&' (оценка рабочих и управленческих компетенций с помощью деловых заданий, моделирования рабочих ситуаций и наблюдения экспертов)'}</dt><dd>{service.price}</dd></div>)}</dl><p className="businessPriceNote">{businessPricingNotes[i]}</p><a className="businessGroupCta" href="#contact">Обсудить задачу<ArrowRight size={18}/></a></div></details>)}</div></article>
</div></section>
<section className="documents" id="documents"><div className="sectionHead"><p className="eyebrow light">ДОКУМЕНТЫ</p><h2>Всё важное —<br/><em>до первой встречи</em></h2></div><div className="documentGrid"><article><Scale size={28}/><h3>Договор об оказании услуг</h3><p>Предмет работы, формат встреч, стоимость, порядок оплаты, отмены и прекращения работы.</p><span>Направляется после записи на встречу</span></article><article><ShieldCheck size={28}/><h3>Согласие на обработку данных</h3><p>Какие сведения нужны для записи, для чего они используются и как защищаются.</p><span>Направляется после записи на встречу</span></article><article><Brain size={28}/><h3>Информированное согласие</h3><p>Возможности и границы психологического консультирования, права клиента и порядок взаимодействия.</p><span>Направляется после записи на встречу</span></article></div></section>
<section className="blog" id="blog"><div className="sectionHead"><p className="eyebrow">ЛИЧНЫЙ БЛОГ ПСИХОЛОГА</p><h2>Психология:<br/><em>великая и ужасная</em></h2><p>О том, как внутренние переживания человека становятся решениями, меняют систему отношений и иногда приводят к правовым последствиям.</p></div><div className="postGrid">{posts.map(p=><a className="post" href={`#/blog/${p.slug}`} key={p.slug}>{p.cover&&<PostCover post={p} compact/>}<span>{p.tag}</span><h3>{p.title}</h3><p>{p.lead}</p><small>{p.read} <ArrowRight size={15}/></small></a>)}</div></section>
<section className="socials" id="socials"><div className="sectionHead"><p className="eyebrow">ОСТАВАЙТЕСЬ НА СВЯЗИ</p><h2>Больше мыслей и разговоров<br/><em>в моих каналах.</em></h2><p>Выберите удобную площадку — короткие видео, заметки и материалы о сложных решениях.</p></div><div className="socialGrid"><a href="https://www.instagram.com/olgaborzenkovapsy/" target="_blank" rel="noreferrer"><span className="socialMark">IG</span><span>Instagram</span><ArrowRight size={17}/></a><a href="https://max.ru/join/nt1En70ad4uq4RO3Rh2e1HK0SFfUoISLDRxKTrJoL-A" target="_blank" rel="noreferrer"><span className="socialMark">M</span><span>MAX канал</span><ArrowRight size={17}/></a><a href="https://t.me/tochkayasno" target="_blank" rel="noreferrer"><span className="socialMark">TG</span><span>Telegram канал</span><ArrowRight size={17}/></a><a href="https://m.tenchat.ru/u/lo5xce9o" target="_blank" rel="noreferrer"><span className="socialMark">T</span><span>TenChat</span><ArrowRight size={17}/></a><a href="https://youtube.com/channel/UC2ZPOXNBx7PzwgtqHkazaRg?si=ESOn5pOVVXnTy_wx" target="_blank" rel="noreferrer"><span className="socialMark">YT</span><span>YouTube</span><ArrowRight size={17}/></a></div></section>
<section className="contact" id="contact">
  <div className="contactIntro"><p className="eyebrow light">ПЕРВЫЙ ШАГ</p><h2>Записаться<br/>на встречу.</h2><p>Напишите мне или позвоните и коротко опишите ситуацию. На встрече мы рассмотрим её в трёх измерениях: человек, система и право — и определим понятный следующий шаг.</p></div>
  <div className="contactActions">
    <a className="button ivory" href={bookingTelegram} target="_blank" rel="noreferrer"><Send size={18} aria-hidden="true"/>Написать в Telegram</a>
    <MaxBooking/>
    <a className="button ivory" href={`tel:${bookingPhone}`}><Phone size={18} aria-hidden="true"/>Позвонить <span>8 {bookingNumber}</span></a>
  </div>
</section>
<section className="office" id="office"><div className="officeTitle"><p className="eyebrow">ЛИЧНАЯ ВСТРЕЧА</p><h2>Пространство для<br/><em>важного разговора.</em></h2><p>г. Иркутск, ул. Горная, 24<br/>бизнес-центр «Зеркальный», 8 этаж, офис 804</p><img className="officePhoto" src={asset('olga-office.webp')} alt="Ольга Борзенкова у офиса"/></div><div className="officeMap"><MapPin size={34}/><h3>Как меня найти</h3><p>Постройте маршрут в удобном приложении.</p><div><a href="https://yandex.ru/maps/?text=%D0%98%D1%80%D0%BA%D1%83%D1%82%D1%81%D0%BA%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%93%D0%BE%D1%80%D0%BD%D0%B0%D1%8F%2C%2024" target="_blank" rel="noreferrer">Открыть в Яндекс Картах <ArrowRight size={16}/></a><a href="https://2gis.ru/irkutsk/search/%D0%98%D1%80%D0%BA%D1%83%D1%82%D1%81%D0%BA%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%93%D0%BE%D1%80%D0%BD%D0%B0%D1%8F%2024" target="_blank" rel="noreferrer">Открыть в 2ГИС <ArrowRight size={16}/></a></div></div></section>
</main><footer><Logo/><a href="#documents">Документы</a><span>© 2026</span></footer></>}

function PostCover({post,compact=false}:{post:BlogPost;compact?:boolean}){
 if(post.cover==='proust') return <img className={`articleImageCover${compact?' articleImageCoverCompact':''}`} src={asset('proust-cover.webp')} alt="И вам снова семь лет" width={1600} height={900} loading={compact?'lazy':'eager'}/>;
 if(post.cover==='planning') return <img className={`articleImageCover${compact?' articleImageCoverCompact':''}`} src={asset('planning-fallacy-cover.webp')} alt="Первого откроемся?" width={1600} height={900} loading={compact?'lazy':'eager'}/>;
 if(post.cover==='hedonic') return <img className={`articleImageCover${compact?' articleImageCoverCompact':''}`} src={asset('hedonic-adaptation-cover.webp')} alt="Помните свою первую машину?" width={1600} height={900} loading={compact?'lazy':'eager'}/>;
 if(post.cover==='confirmation') return <img className={`articleImageCover${compact?' articleImageCoverCompact':''}`} src={asset('confirmation-bias-cover.webp')} alt="Вам нужен честный ответ. Или согласие?" width={1600} height={900} loading={compact?'lazy':'eager'}/>;
 if(post.cover==='ikea') return <img className={`articleImageCover${compact?' articleImageCoverCompact':''}`} src={asset('ikea-relationships-cover.webp')} alt="Я столько вложила. Как теперь уйти?" width={1600} height={900} loading={compact?'lazy':'eager'}/>;
 if(post.cover==='spotlight') return <div className={`firstMeetingCover impostorCover${compact?' firstMeetingCoverCompact':''}`}><span className="coverKicker">ЭФФЕКТ ПРОЖЕКТОРА</span><p>Вы ещё не начали.<br/>А вас уже <em>обсуждают?</em></p><span className="coverFootnote">Как отличить чужое внимание от собственного страха.</span></div>;
 if(post.cover!=='impostor') return <FirstMeetingCover compact={compact}/>;
 return <div className={`firstMeetingCover impostorCover${compact?' firstMeetingCoverCompact':''}`}><span className="coverKicker">СИНДРОМ САМОЗВАНЦА</span><p>Вам опять<br/>просто <em>повезло?</em></p><span className="coverFootnote">Ошибка — доказательство. Успех — исключение.</span></div>;
}

function FirstMeetingCover({compact=false}:{compact?:boolean}){
 return <div className={`firstMeetingCover${compact?' firstMeetingCoverCompact':''}`}><span className="coverKicker">ПЕРВЫЙ ШАГ</span><p>На первую встречу<br/>не нужно приносить<br/><em>катастрофу.</em></p><span className="coverFootnote">Можно начать с разговора.</span></div>;
}

function Article({post}:{post:BlogPost}){
 useEffect(()=>{
  const previousTitle=document.title;
  const description=document.querySelector('meta[name="description"]');
  const previousDescription=description?.getAttribute('content');
  document.title=`${post.title} — Ольга Борзенкова`;
  description?.setAttribute('content',post.lead);
  return ()=>{document.title=previousTitle;if(previousDescription!==null&&previousDescription!==undefined)description?.setAttribute('content',previousDescription)};
 },[post]);
 return <><Header/><main className={`article${post.sections?' articleLongform':''}`}><a href="#blog" className="back">← Вернуться в блог</a><p className="eyebrow">{post.tag} · {post.read}</p><h1>{post.title}</h1><p className="articleLead">{post.lead}</p>{post.cover&&<PostCover post={post}/>}{post.sections?post.sections.map((section,index)=>section.heading?<h2 className="articleHeading" key={index}>{section.heading}</h2>:section.items?<ul className="articleQuestions" key={index}>{section.items.map(item=><li key={item}>{item}</li>)}</ul>:<p key={index}>{section.strong?<strong>{section.text}</strong>:section.text}{section.source&&<> <a className="articleSource" href={section.source.url} target="_blank" rel="noreferrer">{section.source.label}</a>.</>}</p>):post.body.map(x=><p key={x}>{x}</p>)}<div className="articleCta"><h2>{post.ctaTitle||'Сложность уже влияет на решение?'}</h2><a className="button copper" href="#contact">Записаться на встречу <ArrowRight size={18}/></a></div></main></>;
}
function App(){const [hash,setHash]=useState(location.hash);useEffect(()=>{const f=()=>setHash(location.hash);addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);useEffect(()=>{const frame=requestAnimationFrame(()=>{const target=document.getElementById(hash.slice(1));if(target){target.scrollIntoView()}else{scrollTo(0,0)}});return()=>cancelAnimationFrame(frame)},[hash]);const slug=hash.match(/^#\/blog\/(.+)$/)?.[1];const post=posts.find(p=>p.slug===slug);return post?<Article post={post}/>:<Home/>}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
