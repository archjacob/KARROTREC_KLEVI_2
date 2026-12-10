/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';

export const LANGUAGES = [
  { code: 'sq', label: 'Shqip', flag: '🇦🇱' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'el', label: 'Ελληνικά', flag: '🇬🇷' },
  { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'ro', label: 'Română', flag: '🇷🇴' },
];

export const TRANSLATIONS: Record<string, Record<string, string>> = {
  sq: {
    // Header
    hero: 'Kreu',
    sherbimet: 'Shërbimet',
    rezervo: 'Rezervo Online',
    galeria: 'Galeria',
    klientet: 'Vlerësimet',
    urgency: 'Telefonatë Urgjente',
    language: 'Zgjidh Gjuhën',
    subText: 'Shërbim Profesional 24/7',
    safety: 'Siguri e plotë e mjetit',
    record: 'Shërbim në kohë rekord',

    // Hero Section
    monitoringStatus: '[ statusi: shërbim aktiv 24/7 ]',
    urgentAlert: 'SHËRBIM URGJENT NË KOHË REKORD',
    heroTitle1: '',
    heroTitle2: 'Karrotrec Klevi',
    heroSub: 'Transport premium në kohë rekord dhe me profesionalizëm maksimal. Mbështetje reale për defektet dhe incidentet tuaja rrugore në çdo orë të ditës apo natës.',
    contactMethod: 'ZGJIDHNI MËNYRËN E KONTAKTIT:',
    callTowingBtn: 'Thirr Karrotrecin Tani',
    whatsappGpsBtn: 'Dërgo Vendndodhjen GPS me WhatsApp',
    whatsappGpsBtnSub: 'Lokalizo automatikisht pa aplikacion shtesë',
    gpsNotice: 'Lidhje me GPS për të lexuar koordinatat e tua...',
    noGpsSupport: 'Sistemi juaj nuk e mbështet shërbimin e lokalizimit GPS.',
    gpsSuccess: 'Koordinatat u siguruan me sukses! Duke hapur WhatsApp...',
    gpsRefused: 'Leja për vendndodhje u refuzua nga ju ose shfletuesi juaj.',
    gpsFailed: 'Nuk mundëm t\'ju qasemi vendndodhjes suaj automatikisht.',
    fallbackWaMsg: 'Përshëndetje Karrotrec Klevi! Kam nevojë për shërbim karrotreci urgjent. Ju lutem më ndihmoni!',
    gpsAccuracy: 'Saktësia GPS',
    meters: 'metra',

    // Services Section
    proTowSolutions: 'ZGJIDHJE PROFESIONALE RRUGORE',
    ourMainServices: 'Shërbimet Tona ',
    mainWord: 'Kryesore',
    servicesSubText: 'Me flotë karrotrecash modernë dhe shoferë të kualifikuar, Karrotrec Klevi garanton sigurinë maksimale të automjeteve tuaja në çdo rrethanë.',
    slideHint: 'Rrëshqitni horizontalisht për të parë shërbimet',
    bookThisService: 'Rezervo këtë shërbim',

    // Booking Form
    onlineFormTitle: 'Formulari i Rezervimit ',
    onlineFormWord: 'Online',
    onlineFormSub: 'Plotësoni të dhënat më poshtë për të rezervuar shërbimin ose kërkuar ndihmë të shpejtë në rrugë.',
    urgentWarning: 'Kjo është një kërkesë emergjente e nivelit të lartë!',
    gpsStatusLabel: 'Lokalizimi Automatik GPS',
    gpsFetchedSuccess: 'Vendndodhja LIVE u lexua me sukses',
    gpsFetchTitle: 'Gjej Vendndodhjen LIVE',
    gpsReading: 'Duke lexuar vendndodhjen tuaj automatikisht...',
    savedToDevice: 'U ruajt automatikisht në pajisje',
    
    // Field Labels
    fullNameLabel: 'Emri & Mbiemri *',
    phoneLabel: 'Numri i Telefonit *',
    serviceTypeLabel: 'Lloji i Shërbimit të Kërkuar *',
    vehicleDetailsLabel: 'Të dhënat e Automjetit (Marka, Modeli, Viti) *',
    pickupLabel: 'Vendi i Marrjes (Adresa ose Pika e Referencës) *',
    dropoffLabel: 'Vendi i Dërgimit (Adresa, Servisi ose Qyteti) *',
    descriptionLabel: 'Përshkrim Shtesë / Defekti (Opsionale)',
    urgentLabelKey: 'Shërbim i Urgjent? (Vendos përparësi absolute maksimale)',
    
    // Form buttons/placeholders
    placeholderName: 'Psh. Klevi Hoxha',
    placeholderPhone: 'Psh. 068 363 1248',
    placeholderVehicle: 'Psh. Mercedes E-Class 220cdi (Viti 2017)',
    placeholderPickup: 'Duke lexuar koordinatat automatikisht...',
    placeholderDropoff: 'Psh. Servis XYZ, Tiranë ose Autostrada',
    placeholderDesc: 'Psh. Ka bllokuar frena e dorës apo nuk ndizet motori...',
    sendRequestBtn: 'DËRGO KËRKESËN E TRANSPORTIT',
    successMsg: 'Kërkesa juaj u dërgua me sukses dhe po procesohet!',

    // Simulated Tracking Overlay
    trackingTitle: 'Gjurmimi i Karrotrecit në Kohë Reale',
    trackingSub: 'Ekrani i përparimit të drejtpërdrejtë për transportin tuaj. Ju lutemi mos e mbyllni këtë faqe.',
    driverName: 'Shoferi: Klevi Hoxha',
    estimatedTime: 'Koha e mbetur: rreth 10 - 25 minuta',
    simulatingTowing: 'Po përgatitet karrotreci...',
    closeBtn: 'Mbyll',

    // Gallery Section
    galleryTitle: 'Galeria e Punëve ',
    galleryWord: 'Reale',
    gallerySub: 'Shikoni fotot reale nga operacionet tona të tërheqjes në të gjithë vendin. Çdo makinë trajtohet me përkushtim dhe pajisje të certifikuara rrugore.',

    // Review Section
    reviewsTitle: 'Çfarë thonë ',
    reviewsWord: 'klientët',
    reviewsSub: 'Mendimet e vërteta të shoferëve që u ndihmuan nga Karrotrec Klevi në çdo rrugë të Shqipërisë.',
    addReviewBtn: 'Shto Vlerësimin Tënd',
    writeReviewTitle: 'Shkruaj një vlerësim për shërbimin',
    writeReviewSub: 'Ndani përvojën tuaj me ne për të ndihmuar të tjerët në rrugë!',
    formRatingLabel: 'Vlerësimi me yje *',
    formCommentLabel: 'Komenti juaj *',
    formCommentPlaceholder: 'Psh. Erdhi jashtëzakonisht shpejt, sjellje shumë korrekte dhe kujdes maksimal për makinën tim.',
    submitReviewBtn: 'Dërgo Vlerësimin',
    uploadReviewPhoto: 'Zgjidhni një foto tipike ilustruese nga shërbimi ynë për të vërtetuar ndihmën rrugore:',
    starsRequired: 'Ju lutem jepni vlerësimin me yje.',
    commentLengthError: 'Komenti duhet të ketë të paktën 10 karaktere.',
    authorNameRequired: 'Emri juaj është i detyrueshëm.',

    // Insurance section (under services)
    licTitle: 'Dokumentacion dhe ',
    licTitleWord: 'Transport i Licencuar',
    licDesc: 'Çdo transport kryhet sipas ligjeve në fuqi, duke përfshirë CMR për rrugë ndërkombëtare dhe siguracion të plotë të ngarkesës. Ju mund të udhëtoni të qetë kur dini se mjeti juaj është në dorën e Klevit.',

    // Footer
    footerDesc: 'Zgjidhja juaj e parë dhe inteligjente në çdo aks rrugor kombëtar dhe ndërkombëtar. Mbështetje reale për defektet dhe incidentet në rrugë 24 orë në ditë.',
    quickContact: 'Kontakto Direkte',
    telWaLabel: 'Telefon/WhatsApp:',
    openHours: 'Shërbim i hapur: 24/7 (Çdo ditë të vitit)',
    coverageLabel: 'Mallakastër, Fier dhe mbarë Shqipërinë',
    commitmentTitle: 'Përkushtimi ynë',
    commitmentQuote: '“Sigurimi i transportit të pastër dhe korrekt është misioni ynë. Në rrugë të vështira dhe momente emergjence, jemi aty për ju.”',
    allRightsReserved: 'Të gjitha të drejtat të rezervuara.',
    poweredBy: 'Mundësuar me përkushtim për klientelë të shpejtë'
  },
  en: {
    // Header
    hero: 'Home',
    sherbimet: 'Services',
    rezervo: 'Book Online',
    galeria: 'Gallery',
    klientet: 'Reviews',
    urgency: 'Emergency Call',
    language: 'Select Language',
    subText: 'Professional Towing 24/7',
    safety: 'Full Vehicle Safety Secured',
    record: 'Record Response Time',

    // Hero Section
    monitoringStatus: '[ status: active monitoring 24/7 ]',
    urgentAlert: 'EMERGENCY TOWING IN RECORD TIME',
    heroTitle1: 'Roadside Rescue',
    heroTitle2: 'with Towing Klevi',
    heroSub: 'Premium vehicle transport in record time with absolute professionalism. Reliable roadside assistance for breakdowns and car accidents at any hour, day or night.',
    contactMethod: 'CHOOSE CONTACT METHOD:',
    callTowingBtn: 'Call Tow Truck Now',
    whatsappGpsBtn: 'Send GPS Location via WhatsApp',
    whatsappGpsBtnSub: 'Locate automatically with no extra app',
    gpsNotice: 'Connecting to GPS to acquire your coordinates...',
    noGpsSupport: 'Your system does not support GPS location services.',
    gpsSuccess: 'Coordinates retrieved! Opening WhatsApp...',
    gpsRefused: 'Location permission was denied by you or your browser.',
    gpsFailed: 'Failed to access your location automatically.',
    fallbackWaMsg: 'Hello Klevi Towing! I need urgent tow truck assistance. Please help me!',
    gpsAccuracy: 'GPS Accuracy',
    meters: 'meters',

    // Services Section
    proTowSolutions: 'PROFESSIONAL TOWING SOLUTIONS',
    ourMainServices: 'Our Main ',
    mainWord: 'Services',
    servicesSubText: 'Equipped with a modern fleet and certified drivers, Klevi Towing guarantees the absolute safety of your vehicles in any circumstances.',
    slideHint: 'Swipe horizontally to view all services',
    bookThisService: 'Book this service',

    // Booking Form
    onlineFormTitle: 'Online Booking ',
    onlineFormWord: 'Form',
    onlineFormSub: 'Enter the details below to schedule a route transport or request fast roadside assistance.',
    urgentWarning: 'This is a high-priority emergency request!',
    gpsStatusLabel: 'Automatic GPS Locator',
    gpsFetchedSuccess: 'LIVE Location successfully retrieved',
    gpsFetchTitle: 'Find LIVE Location',
    gpsReading: 'Retrieving your location automatically...',
    savedToDevice: 'Saved automatically to local device',
    
    // Field Labels
    fullNameLabel: 'Full Name *',
    phoneLabel: 'Phone Number *',
    serviceTypeLabel: 'Requested Service Type *',
    vehicleDetailsLabel: 'Vehicle Details (Make, Model, Year) *',
    pickupLabel: 'Pickup Location (Address or Landmark) *',
    dropoffLabel: 'Dropoff Location (Destination / Service Shop) *',
    descriptionLabel: 'Extra Description / Issue details (Optional)',
    urgentLabelKey: 'Urgent Service Required? (Sets absolute top priority)',
    
    // Form buttons/placeholders
    placeholderName: 'E.g. John Doe',
    placeholderPhone: 'E.g. +355 68 363 1248',
    placeholderVehicle: 'E.g. Volkswagen Golf 7 (2018)',
    placeholderPickup: 'Reading coordinates automatically...',
    placeholderDropoff: 'E.g. Repair Shop, Tirana highway',
    placeholderDesc: 'E.g. Handbrake is jammed or engine wont start...',
    sendRequestBtn: 'SEND TRANSPORT REQUEST',
    successMsg: 'Your request has been sent successfully and is being processed!',

    // Simulated Tracking Overlay
    trackingTitle: 'Real-time Towing Tracker',
    trackingSub: 'Live progress screen for your rescue truck. Please do not close this page.',
    driverName: 'Driver: Klevi Hoxha',
    estimatedTime: 'Estimated Arrival: 10 - 25 minutes',
    simulatingTowing: 'Preparing the tow truck...',
    closeBtn: 'Close',

    // Gallery Section
    galleryTitle: 'Our Real ',
    galleryWord: 'Works',
    gallerySub: 'Photos from our real transport operations across the country. Every vehicle is handled with complete care and certified towing equipment.',

    // Review Section
    reviewsTitle: 'What our clients ',
    reviewsWord: 'say',
    reviewsSub: 'Genuine testimonials from drivers helped by Klevi Towing on all major roads in Albania.',
    addReviewBtn: 'Add Your Review',
    writeReviewTitle: 'Write a Service Review',
    writeReviewSub: 'Share your roadside rescue experience with us to help other drivers!',
    formRatingLabel: 'Star Rating *',
    formCommentLabel: 'Your Comment *',
    formCommentPlaceholder: 'E.g. Arrived extremely fast, perfect handling, and treated my car with immense care.',
    submitReviewBtn: 'Submit Review',
    uploadReviewPhoto: 'Select a typical service photo from our gallery to verify roadside assistance:',
    starsRequired: 'Please select a star rating.',
    commentLengthError: 'Comment must be at least 10 characters.',
    authorNameRequired: 'Your name is required.',

    // Insurance section (under services)
    licTitle: 'Properly Insured & ',
    licTitleWord: 'Licensed Transport',
    licDesc: 'Every single transport is executed according to state laws, with complete cargo insurance (CMR/liability). You can rest assured knowing your vehicle is in Klevi’s professional hands.',

    // Footer
    footerDesc: 'Your primary and smart choice for local, national, and international towing. Real-time support for vehicle failures and accidents 24/7.',
    quickContact: 'Direct Contact',
    telWaLabel: 'Phone/WhatsApp:',
    openHours: 'Operating hours: 24/7 (Every single day)',
    coverageLabel: 'Mallakaster, Fier, and all over Albania',
    commitmentTitle: 'Our Dedication',
    commitmentQuote: '“Providing pristine and correct transportation is our absolute mission. On difficult roads and in moments of emergency, we are right there.”',
    allRightsReserved: 'All rights reserved.',
    poweredBy: 'Crafted with dedication for rapid customer support'
  },
  mk: {
    // Header
    hero: 'Почетна',
    sherbimet: 'Услуги',
    rezervo: 'Резервирај Онлајн',
    galeria: 'Галерија',
    klientet: 'Рецензии',
    urgency: 'Итен Повик',
    language: 'Избери Јазик',
    subText: 'Професионална услуга 24/7',
    safety: 'Целосна безбедност на возилото',
    record: 'Рекордно време на одговор',

    // Hero Section
    monitoringStatus: '[ статус: активен мониторинг 24/7 ]',
    urgentAlert: 'БРЗА ШЛЕП СЛУЖБА ВО РЕКОРДНО ВРЕМЕ',
    heroTitle1: 'Помош на Пат',
    heroTitle2: 'со Шлеп Служба Клеви',
    heroSub: 'Премиум транспорт на возила во рекордно време со максимална професионалност. Сигурна шлеп служба за дефекти и несреќи во секое време од денот или ноќта.',
    contactMethod: 'ИЗБЕРЕТЕ НАЧИН НА КОНТАКТ:',
    callTowingBtn: 'Повикај Шлепер Веднаш',
    whatsappGpsBtn: 'Испрати GPS Локација на WhatsApp',
    whatsappGpsBtnSub: 'Лоцирајте автоматски без дополнителна апликација',
    gpsNotice: 'Поврзување со GPS за читање на вашите координати...',
    noGpsSupport: 'Вашиот систем не поддржува GPS услуги за локација.',
    gpsSuccess: 'Координатите се обезбедени! Се отвора WhatsApp...',
    gpsRefused: 'Дозволата за локација е одбиена од вас или вашиот прелистувач.',
    gpsFailed: 'Неуспешно автоматско превземање на локацијата.',
    fallbackWaMsg: 'Здраво Клеви Шлеп Служба! Потребна ми е итна помош со шлепер.',
    gpsAccuracy: 'Точност на GPS',
    meters: 'метри',

    // Services Section
    proTowSolutions: 'ПРОФЕСИОНАЛНИ РЕШЕНИЈА НА ПАТ',
    ourMainServices: 'Нашите Главни ',
    mainWord: 'Услуги',
    servicesSubText: 'Со модерни шлепери и сертифицирани возачи, Шлеп Служба Клеви гарантира максимална безбедност за вашето возило во секоја ситуација.',
    slideHint: 'Повлечете хоризонтално за да ги видите сите услуги',
    bookThisService: 'Резервирај ја оваа услуга',

    // Booking Form
    onlineFormTitle: 'Онлајн Форма за ',
    onlineFormWord: 'Резервација',
    onlineFormSub: 'Пополнете ги податоците подолу за да резервирате транспорт или да побарате брза помош на пат.',
    urgentWarning: 'Ова е итна и високо приоритетна трансакција!',
    gpsStatusLabel: 'Автоматски GPS Локатор',
    gpsFetchedSuccess: 'Локацијата во живо е успешно вчитана',
    gpsFetchTitle: 'Најди Локација во Живо',
    gpsReading: 'Се вчитува вашата локација автоматски...',
    savedToDevice: 'Автоматски зачувано на локалниот уред',
    
    // Field Labels
    fullNameLabel: 'Име & Презиме *',
    phoneLabel: 'Телефонски Број *',
    serviceTypeLabel: 'Тип на Потребна Услуга *',
    vehicleDetailsLabel: 'Податоци за Возилото (Марка, Модел, Година) *',
    pickupLabel: 'Место на подигнување (Адреса или знаменитост) *',
    dropoffLabel: 'Место на испорака (Дестинација / Сервис) *',
    descriptionLabel: 'Дополнителен опис / Детали за дефектот (Опционално)',
    urgentLabelKey: 'Итна Услуга? (Поставува апсолутен максимален приоритет)',
    
    // Form buttons/placeholders
    placeholderName: 'Пр. Петре Петровски',
    placeholderPhone: 'Пр. +389 70 123 456',
    placeholderVehicle: 'Пр. Volkswagen Golf 7 (2018)',
    placeholderPickup: 'Се вчитуваат координатите автоматски...',
    placeholderDropoff: 'Пр. Сервис XYZ, Скопје или автопат',
    placeholderDesc: 'Пр. Рачната сопирачка е заглавена или моторот не пали...',
    sendRequestBtn: 'ИСПРАТИ БАРАЊЕ ЗА ТРАНСПОРТ',
    successMsg: 'Вашето барање е успешно испратено и се процесира!',

    // Simulated Tracking Overlay
    trackingTitle: 'Следење на Шлеперот во Реално Време',
    trackingSub: 'Екран за следење на напредокот на шлеперот во живо. Ве молиме не ја затворајте оваа страница.',
    driverName: 'Возач: Клеви Хоџа',
    estimatedTime: 'Проценето време на пристигнување: 10 - 25 минути',
    simulatingTowing: 'Се подготвува шлеперот...',
    closeBtn: 'Затвори',

    // Gallery Section
    galleryTitle: 'Нашата Реална ',
    galleryWord: 'Галерија',
    gallerySub: 'Погледнете реални фотографии од нашите зафати за зачувување и транспорт на возила низ целата земја. Секое возило се третира со максимално внимание.',

    // Review Section
    reviewsTitle: 'Што велат ',
    reviewsWord: 'клиентите',
    reviewsSub: 'Вистински мислења од возачи кои добија помош од Шлеп Служба Клеви на сите патишта.',
    addReviewBtn: 'Додај Ваша Рецензија',
    writeReviewTitle: 'Напиши Рецензија за Нашата Услуга',
    writeReviewSub: 'Споделете го вашето искуство за помош на пат за да им помогнете на другите возачи!',
    formRatingLabel: 'Оценка со ѕвездички *',
    formCommentLabel: 'Вашиот Коментар *',
    formCommentPlaceholder: 'Пр. Пристигна исклучително брзо, одличен и безбеден транспорт на мојата кола.',
    submitReviewBtn: 'Испрати Рецензија',
    uploadReviewPhoto: 'Изберете тип на илустративна фотографија за верификација:',
    starsRequired: 'Ве молиме изберете оценка со ѕвездички.',
    commentLengthError: 'Коментарот мора да има најмалку 10 карактери.',
    authorNameRequired: 'Вашето име е задолжително.',

    // Insurance section (under services)
    licTitle: 'Лиценциран и ',
    licTitleWord: 'Осигуран Транспорт',
    licDesc: 'Секој транспорт се врши во согласност со законите, вклучувајќи ЦМР осигурување за меѓународен транспорт. Возите без грижи знаејќи дека вашето возило е во рацете на професионалниот Клеви.',

    // Footer
    footerDesc: 'Вашиот прв и паметен избор за локална, национална и меѓународна шлеп служба. Поддршка на пат 24 часа дневно.',
    quickContact: 'Директен Контакт',
    telWaLabel: 'Телефон/WhatsApp:',
    openHours: 'Работно време: 24/7 (Секој ден од годината)',
    coverageLabel: 'Малакастра, Фир и цела Албанија',
    commitmentTitle: 'Нашиот завет',
    commitmentQuote: '“Обезбедувањето чист и коректен транспорт е наша мисија. На тешки патишта и во вонредни моменти, ние сме тука за вас.”',
    allRightsReserved: 'Сите права се задржани.',
    poweredBy: 'Изработено со посветеност за брза корисничка поддршка'
  },
  el: {
    // Header
    hero: 'Αρχική',
    sherbimet: 'Υπηρεσίες',
    rezervo: 'Κράτηση Online',
    galeria: 'Γκαλερί',
    klientet: 'Αξιολογήσεις',
    urgency: 'Έκτακτη Κλήση',
    language: 'Επιλέξτε Γλώσσα',
    subText: 'Επαγγελματική Εξυπηρέτηση 24/7',
    safety: 'Πλήρης Ασφάλεια Οχήματος',
    record: 'Χρόνος Ανταπόκρισης Ρεκόρ',

    // Hero Section
    monitoringStatus: '[ κατάσταση: 24/7 ενεργή παρακολούθηση ]',
    urgentAlert: 'ΕΠΕΙΓΟΥΣΑ ΟΔΙΚΗ ΒΟΗΘΕΙΑ ΣΕ ΧΡΟΝΟ ΡΕΚΟΡ',
    heroTitle1: 'Οδική Βοήθεια',
    heroTitle2: 'με την Οδική Klevi',
    heroSub: 'Premium μεταφορά οχημάτων σε χρόνο ρεκόρ και με μέγιστο επαγγελματισμό. Πραγματική υποστήριξη για βλάβες και ατυχήματα οποιαδήποτε ώρα της ημέρας ή της νύχτας.',
    contactMethod: 'ΕΠΙΛΕΞΤΕ ΜΕΘΟΔΟ ΕΠΙΚΟΙΝΩΝΙΑΣ:',
    callTowingBtn: 'Καλέστε την Οδική Τώρα',
    whatsappGpsBtn: 'Αποστολή Τοποθεσίας GPS με WhatsApp',
    whatsappGpsBtnSub: 'Εντοπισμός αυτόματα χωρίς επιπλέον εφαρμογή',
    gpsNotice: 'Σύνδεση με το GPS για λήψη των συντεταγμένων σας...',
    noGpsSupport: 'Το σύστημά σας δεν υποστηρίζει υπηρεσίες τοποθεσίας GPS.',
    gpsSuccess: 'Οι συντεταγμένες λήφθηκαν με επιτυχία! Άνοιγμα WhatsApp...',
    gpsRefused: 'Η προpermission τοποθεσίας απορρίφθηκε από εσάς ή το πρόγραμμα περιήγησης.',
    gpsFailed: 'Αδυναμία αυτόματης πρόσβασης στην τοποθεσία σας.',
    fallbackWaMsg: 'Γεια σας Οδική Βοήθεια Klevi! Χρειάζομαι επειγόντως οδική βοήθεια.',
    gpsAccuracy: 'Ακρίβεια GPS',
    meters: 'μέτρα',

    // Services Section
    proTowSolutions: 'ΕΠΑΓΓΕΛΜΑΤΙΚΕΣ ΛΥΣΕΙΣ ΟΔΙΚΗΣ ΒΟΗΘΕΙΑΣ',
    ourMainServices: 'Οι Κύριες ',
    mainWord: 'Υπηρεσίες μας',
    servicesSubText: 'Με σύγχρονο στόλο οχημάτων και πιστοποιημένους οδηγούς, η Οδική Βοήθεια Klevi εγγυάται τη μέγιστη ασφάλεια του οχήματός σας υπό οποιεσδήποτε συνθήκες.',
    slideHint: 'Σύρετε οριζόντια για να δείτε όλες τις υπηρεσίες',
    bookThisService: 'Κλείστε αυτή την υπηρεσία',

    // Booking Form
    onlineFormTitle: 'Φόρμα Online ',
    onlineFormWord: 'Κράτησης',
    onlineFormSub: 'Συμπληρώστε τα παρακάτω στοιχεία για να προγραμματίσετε μεταφορά ή να ζητήσετε άμεση οδική βοήθεια.',
    urgentWarning: 'Αυτό είναι ένα επείγον αίτημα υψηλής προτεραιότητας!',
    gpsStatusLabel: 'Αυτόματος Εντοπισμός GPS',
    gpsFetchedSuccess: 'Η LIVE Τοποθεσία λήφθηκε με επιτυχία',
    gpsFetchTitle: 'Βρείτε τη LIVE Τοποθεσία',
    gpsReading: 'Αυτόματη ανάγνωση της τοποθεσίας σας...',
    savedToDevice: 'Αποθηκεύτηκε αυτόματα στη συσκευή',
    
    // Field Labels
    fullNameLabel: 'Ονοματεπώνυμο *',
    phoneLabel: 'Αριθμός Τηλεφώνου *',
    serviceTypeLabel: 'Τύπος Ζητούμενης Υπηρεσίας *',
    vehicleDetailsLabel: 'Στοιχεία Οχήματος (Μάρκα, Μοντέλο, Έτος) *',
    pickupLabel: 'Σημείο Παραλαβής (Διεύθυνση ή Σημείο Αναφοράς) *',
    dropoffLabel: 'Σημείο Παράδοσης (Διεύθυνση, Συνεργείο ή Πόλη) *',
    descriptionLabel: 'Πρόσθετη Περιγραφή / Λεπτομέρειες Βλάβης (Προαιρετικό)',
    urgentLabelKey: 'Επείγουσα Υπηρεσία; (Θέτει μέγιστη προτεραιότητα)',
    
    // Form buttons/placeholders
    placeholderName: 'Π.χ. Γιώργος Παπαδόπουλος',
    placeholderPhone: 'Π.χ. +30 691 234 5678',
    placeholderVehicle: 'Π.χ. Volkswagen Golf 7 (2018)',
    placeholderPickup: 'Αυτόματη λήψη συντεταγμένων...',
    placeholderDropoff: 'Π.χ. Συνεργείο ΧΥΖ, Εθνική Οδός',
    placeholderDesc: 'Π.χ. Έχει κολλήσει το χειρόφρενο ή δεν παίρνει μπρος...',
    sendRequestBtn: 'ΑΠΟΣΤΟΛΗ ΑΙΤΗΜΑΤΟΣ ΜΕΤΑΦΟΡΑΣ',
    successMsg: 'Το αίτημά σας στάλθηκε με επιτυχία και επεξεργάζεται!',

    // Simulated Tracking Overlay
    trackingTitle: 'Παρακολούθηση Οδικής σε Πραγματικό Χρόνο',
    trackingSub: 'Οθόνη ζωντανής εξέλιξης του οχήματος διάσωσης. Παρακαλούμε μην κλείσετε αυτή τη σελίδα.',
    driverName: 'Οδηγός: Klevi Hoxha',
    estimatedTime: 'Εκτιμώμενος Χρόνος: 10 - 25 λεπτά',
    simulatingTowing: 'Προετοιμασία οχήματος οδικής βοηθείας...',
    closeBtn: 'Κλείσιμο',

    // Gallery Section
    galleryTitle: 'Η Πραγματική ',
    galleryWord: 'Γκαλερί μας',
    gallerySub: 'Δείτε πραγματικές φωτογραφίες από τις επιχειρήσεις μεταφοράς μας σε όλη τη χώρα. Κάθε όχημα αντιμετωπίζεται με απόλυτη φροντίδα.',

    // Review Section
    reviewsTitle: 'Τι λένε οι ',
    reviewsWord: 'πελάτες μας',
    reviewsSub: 'Πραγματικές κριτικές οδηγών που βοηθήθηκαν από την Οδική Klevi σε όλους τους δρόμους της Αλβανίας.',
    addReviewBtn: 'Προσθέστε την Κριτική σας',
    writeReviewTitle: 'Γράψτε μια κριτική για την υπηρεσία',
    writeReviewSub: 'Μοιραστείτε την εμπειρία οδικής βοήθειας μαζί μας για να βοηθήσετε άλλους οδηγούς!',
    formRatingLabel: 'Βαθμολογία με Αστέρια *',
    formCommentLabel: 'Το Σχόλιό σας *',
    formCommentPlaceholder: 'Π.χ. Έφτασε εξαιρετικά γρήγορα, άψογη συμπεριφορά και μέγιστη προσοχή για το αυτοκίνητό μου.',
    submitReviewBtn: 'Υποβολή Κριτικής',
    uploadReviewPhoto: 'Επιλέξτε μια φωτογραφία για να επαληθεύσετε την οδική βοήθεια:',
    starsRequired: 'Παρακαλούμε επιλέξτε βαθμολογία με αστέρια.',
    commentLengthError: 'Το σχόλιο πρέπει να έχει τουλάχιστον 10 χαρακτήρες.',
    authorNameRequired: 'Το όνομά σας είναι υποχρεωτικό.',

    // Insurance section (under services)
    licTitle: 'Νόμιμη & ',
    licTitleWord: 'Πιστοποιημένη Μεταφορά',
    licDesc: 'Κάθε μεταφορά εκτελείται σύμφωνα με τους ισχύοντες νόμους, συμπεριλαμβανομένης της πλήρους ασφάλισης φορτίου (CMR). Ταξιδέψτε ήσυχοι γνωρίζοντας ότι το όχημά σας είναι στα επαγγελματικά χέρια του Klevi.',

    // Footer
    footerDesc: 'Η πρώτη και έξυπνη επιλογή σας για τοπική, εθνική και διεθνή οδική βοήθεια. Πραγματική υποστήριξη 24 ώρες το 24ωρο.',
    quickContact: 'Άμεση Επικοινωνία',
    telWaLabel: 'Τηλέφωνο/WhatsApp:',
    openHours: 'Ώρες λειτουργίας: 24/7 (Κάθε μέρα του χρόνου)',
    coverageLabel: 'Μαλλακάστρα, Φιέρ και όλη την Αλβανία',
    commitmentTitle: 'Η Δέσμευσή μας',
    commitmentQuote: '«Η παροχή καθαρής και σωστής μεταφοράς είναι η απόλυτη αποστολή μας. Στους δύσκολους δρόμους και σε στιγμές ανάγκης, είμαστε εκεί για εσάς.»',
    allRightsReserved: 'Με την επιφύλαξη παντός δικαιώματος.',
    poweredBy: 'Δημιουργήθηκε με αφοσίωση για γρήγορη υποστήριξη πελατών'
  },
  it: {
    // Header
    hero: 'Inizio',
    sherbimet: 'Servizi',
    rezervo: 'Prenota Online',
    galeria: 'Galleria',
    klientet: 'Recensioni',
    urgency: 'Chiamata Urgente',
    language: 'Seleziona Lingua',
    subText: 'Servizio Professionale 24/7',
    safety: 'Sicurezza Totale del Veicolo',
    record: 'Servizio in Tempo Record',

    // Hero Section
    monitoringStatus: '[ stato: monitoraggio attivo 24/7 ]',
    urgentAlert: 'SOCCORSO STRADALE IN TEMPO RECORD',
    heroTitle1: 'Soccorso Stradale',
    heroTitle2: 'con Carroattrezzi Klevi',
    heroSub: 'Trasporto veicoli premium a tempo di record e con la massima professionalità. Supporto reale per guasti e incidenti su strada a qualsiasi ora del giorno o della notte.',
    contactMethod: 'SCEGLI IL METODO DI CONTATTO:',
    callTowingBtn: 'Chiama il Carroattrezzi Ora',
    whatsappGpsBtn: 'Invia Posizione GPS con WhatsApp',
    whatsappGpsBtnSub: 'Localizzazione automatica senza app aggiuntive',
    gpsNotice: 'Connessione al GPS per rilevare le tue coordinate...',
    noGpsSupport: 'Il tuo sistema non supporta i servizi di localizzazione GPS.',
    gpsSuccess: 'Coordinate acquisite con successo! Apertura di WhatsApp...',
    gpsRefused: 'Il permesso di localizzazione è stato negato da te o dal browser.',
    gpsFailed: 'Impossibile accedere alla tua posizione automaticamente.',
    fallbackWaMsg: 'Salve Soccorso Stradale Klevi! Ho bisogno urgente di un carroattrezzi.',
    gpsAccuracy: 'Accuratezza GPS',
    meters: 'metri',

    // Services Section
    proTowSolutions: 'SOLUZIONI PROFESSIONALI DI SOCCORSO STRADALE',
    ourMainServices: 'I Nostri Servizi ',
    mainWord: 'Principali',
    servicesSubText: 'Con una flotta moderna e autisti qualificati, Klevi Soccorso Stradale garantisce la massima sicurezza per i vostri veicoli in ogni circostanza.',
    slideHint: 'Scorri orizzontalmente per vedere tutti i servizi',
    bookThisService: 'Prenota questo servizio',

    // Booking Form
    onlineFormTitle: 'Modulo di Prenotazione ',
    onlineFormWord: 'Online',
    onlineFormSub: 'Compila i dettagli qui sotto per programmare un trasporto o richiedere assistenza stradale rapida.',
    urgentWarning: 'Questa è una richiesta di emergenza ad alta priorità!',
    gpsStatusLabel: 'Localizzatore GPS Automatico',
    gpsFetchedSuccess: 'Posizione LIVE acquisita con successo',
    gpsFetchTitle: 'Trova Posizione LIVE',
    gpsReading: 'Rilevamento automatico della tua posizione...',
    savedToDevice: 'Salvato automaticamente sul dispositivo locale',
    
    // Field Labels
    fullNameLabel: 'Nome & Cognome *',
    phoneLabel: 'Numero di Telefono *',
    serviceTypeLabel: 'Tipo di Servizio Richiesto *',
    vehicleDetailsLabel: 'Dettagli del Veicolo (Marca, Modello, Anno) *',
    pickupLabel: 'Punto di Partenza (Indirizzo o Punto di Riferimento) *',
    dropoffLabel: 'Punto di Arrivo (Indirizzo, Officina o Città) *',
    descriptionLabel: 'Descrizione Aggiuntiva / Dettagli Guasto (Opzionale)',
    urgentLabelKey: 'Servizio Urgente? (Imposta massima priorità assoluta)',
    
    // Form buttons/placeholders
    placeholderName: 'Es. Mario Rossi',
    placeholderPhone: 'Es. +39 333 123 4567',
    placeholderVehicle: 'Es. Volkswagen Golf 7 (2018)',
    placeholderPickup: 'Rilevamento coordinate automatico...',
    placeholderDropoff: 'Es. Officina XYZ, Autostrada',
    placeholderDesc: 'Es. Freno a mano bloccato o il motore non parte...',
    sendRequestBtn: 'INVIA RICHIESTA DI TRASPORTO',
    successMsg: 'La tua richiesta è stata inviata con successo ed è in fase di elaborazione!',

    // Simulated Tracking Overlay
    trackingTitle: 'Tracciamento Carroattrezzi in Tempo Reale',
    trackingSub: 'Schermata di avanzamento in tempo reale per il tuo veicolo di soccorso. Si prega di non chiudere questa pagina.',
    driverName: 'Conducente: Klevi Hoxha',
    estimatedTime: 'Arrivo Stimato: 10 - 25 minuti',
    simulatingTowing: 'Preparazione del carroattrezzi...',
    closeBtn: 'Chiudi',

    // Gallery Section
    galleryTitle: 'La Nostra Galleria ',
    galleryWord: 'Reale',
    gallerySub: 'Guarda le foto reali delle nostre operazioni di soccorso in tutto il paese. Ogni veicolo viene trattato con cura e attrezzature certificate.',

    // Review Section
    reviewsTitle: 'Cosa dicono i ',
    reviewsWord: 'nostri clienti',
    reviewsSub: 'Recensioni autentiche degli automobilisti aiutati da Soccorso Stradale Klevi su tutte le strade.',
    addReviewBtn: 'Aggiungi la tua Recensione',
    writeReviewTitle: 'Scrivi una Recensione sul Servizio',
    writeReviewSub: 'Condividi la tua esperienza di soccorso con noi per aiutare altri automobilisti!',
    formRatingLabel: 'Valutazione in Stelle *',
    formCommentLabel: 'Il Tuo Commento *',
    formCommentPlaceholder: 'Es. Arrivato velocissimo, guidatore molto cortese e massima attenzione alla mia macchina.',
    submitReviewBtn: 'Invia Recensione',
    uploadReviewPhoto: 'Seleziona una foto del servizio per verificare l\'assistenza stradale:',
    starsRequired: 'Si prega di selezionare una valutazione in stelle.',
    commentLengthError: 'Il commento deve contenere almeno 10 caratteri.',
    authorNameRequired: 'Il tuo nome è obbligatorio.',

    // Insurance section (under services)
    licTitle: 'Trasporto Assicurato ',
    licTitleWord: 'e Autorizzato',
    licDesc: 'Ogni trasporto viene eseguito conformemente alle leggi in vigore, inclusa l\'assicurazione completa della merce (CMR). Viaggia sereno sapendo che il tuo veicolo è nelle mani professionali di Klevi.',

    // Footer
    footerDesc: 'La tua scelta numero uno e intelligente per il soccorso stradale locale, nazionale e internazionale. Supporto 24 ore su 24.',
    quickContact: 'Contatto Diretto',
    telWaLabel: 'Telefono/WhatsApp:',
    openHours: 'Orari di servizio: 24/7 (Tutti i giorni dell\'anno)',
    coverageLabel: 'Mallakastër, Fier e tutta l\'Albania',
    commitmentTitle: 'Il nostro impegno',
    commitmentQuote: '“Garantire un trasporto corretto e impeccabile è la nostra missione. Sulle strade difficili e nei momenti di emergenza, noi ci siamo.”',
    allRightsReserved: 'Tutti i diritti riservati.',
    poweredBy: 'Realizzato con dedizione per un rapido supporto clienti'
  },
  de: {
    // Header
    hero: 'Startseite',
    sherbimet: 'Dienstleistungen',
    rezervo: 'Online Buchen',
    galeria: 'Galerie',
    klientet: 'Bewertungen',
    urgency: 'Dringender Anruf',
    language: 'Sprache Wählen',
    subText: 'Professioneller Service 24/7',
    safety: 'Volle Fahrzeugsicherheit',
    record: 'Service in Rekordzeit',

    // Hero Section
    monitoringStatus: '[ Status: aktive Überwachung 24/7 ]',
    urgentAlert: 'NOTFALL-ABSCHLEPPDIENST IN REKORDZEIT',
    heroTitle1: 'Pannenhilfe &',
    heroTitle2: 'Abschleppdienst Klevi',
    heroSub: 'Premium-Fahrzeugtransport in Rekordzeit und mit maximaler Professionalität. Echte Unterstützung bei Pannen und Unfällen zu jeder Tages- und Nachtzeit.',
    contactMethod: 'KONTAKTMETHODE WÄHLEN:',
    callTowingBtn: 'Abschleppwagen Jetzt Rufen',
    whatsappGpsBtn: 'GPS-Standort per WhatsApp Senden',
    whatsappGpsBtnSub: 'Automatisch lokalisieren ohne zusätzliche App',
    gpsNotice: 'Verbindung mit GPS wird hergestellt, um Koordinaten zu lesen...',
    noGpsSupport: 'Ihr System unterstützt keine GPS-Ortungsdienste.',
    gpsSuccess: 'Koordinaten erfolgreich ermittelt! WhatsApp wird geöffnet...',
    gpsRefused: 'Standortberechtigung wurde von Ihnen oder Ihrem Browser verweigert.',
    gpsFailed: 'Automatischer Zugriff auf Ihren Standort fehlgeschlagen.',
    fallbackWaMsg: 'Hallo Abschleppdienst Klevi! Ich benötige dringend einen Abschleppwagen.',
    gpsAccuracy: 'GPS-Genauigkeit',
    meters: 'Meter',

    // Services Section
    proTowSolutions: 'PROFESSIONELLE ABSCHLEPPLÖSUNGEN',
    ourMainServices: 'Unsere Haupt ',
    mainWord: 'dienstleistungen',
    servicesSubText: 'Mit einer modernen Flotte und hochqualifizierten Fahrern garantiert Abschleppdienst Klevi die maximale Sicherheit Ihrer Fahrzeuge in jeder Lebenslage.',
    slideHint: 'Wischen Sie horizontal, um alle Dienste anzuzeigen',
    bookThisService: 'Diesen Service buchen',

    // Booking Form
    onlineFormTitle: 'Online-Buchungs ',
    onlineFormWord: 'formular',
    onlineFormSub: 'Füllen Sie die folgenden Felder aus, um einen Fahrzeugtransport zu planen oder schnelle Pannenhilfe anzufordern.',
    urgentWarning: 'Dies ist eine dringende Anfrage mit höchster Priorität!',
    gpsStatusLabel: 'Automatischer GPS-Empfänger',
    gpsFetchedSuccess: 'LIVE-Standort erfolgreich erfasst',
    gpsFetchTitle: 'LIVE-Standort Finden',
    gpsReading: 'Ihr Standort wird automatisch ermittelt...',
    savedToDevice: 'Automatisch auf dem Gerät gespeichert',
    
    // Field Labels
    fullNameLabel: 'Vor- & Nachname *',
    phoneLabel: 'Telefonnummer *',
    serviceTypeLabel: 'Gewünschte Serviceart *',
    vehicleDetailsLabel: 'Fahrzeughinweise (Marke, Modell, Baujahr) *',
    pickupLabel: 'Abholort (Adresse oder Orientierungspunkt) *',
    dropoffLabel: 'Abgabeort (Adresse, Werkstatt oder Stadt) *',
    descriptionLabel: 'Zusätzliche Beschreibung / Details zur Panne (Optional)',
    urgentLabelKey: 'Dringender Service erforderlich? (Setzt absolute Höchstpriorität)',
    
    // Form buttons/placeholders
    placeholderName: 'Z.B. Max Mustermann',
    placeholderPhone: 'Z.B. +49 170 1234567',
    placeholderVehicle: 'Z.B. Volkswagen Golf 7 (2018)',
    placeholderPickup: 'Koordinaten werden automatisch ermittelt...',
    placeholderDropoff: 'Z.B. Werkstatt XYZ, Autobahn',
    placeholderDesc: 'Z.B. Handbremse blockiert oder Motor springt nicht an...',
    sendRequestBtn: 'TRANSPORTANFRAGE ABSENDEN',
    successMsg: 'Ihre Anfrage wurde erfolgreich gesendet und wird bearbeitet!',

    // Simulated Tracking Overlay
    trackingTitle: 'Abschleppwagen-Tracking in Echtzeit',
    trackingSub: 'Echtzeit-Fortschrittsanzeige für Ihr Einsatzfahrzeug. Bitte schließen Sie diese Seite nicht.',
    driverName: 'Fahrer: Klevi Hoxha',
    estimatedTime: 'Geschätzte Ankunftszeit: 10 - 25 Minuten',
    simulatingTowing: 'Abschleppwagen wird vorbereitet...',
    closeBtn: 'Schließen',

    // Gallery Section
    galleryTitle: 'Unsere Rechten ',
    galleryWord: 'Galeriestücke',
    gallerySub: 'Sehen Sie echte Fotos von unseren Abschlepp- und Bergungseinsätzen im ganzen Land. Jedes Auto wird mit Sorgfalt und zertifizierter Ausrüstung behandelt.',

    // Review Section
    reviewsTitle: 'Kunden ',
    reviewsWord: 'bewertungen',
    reviewsSub: 'Echte Meinungen von Fahrern, denen der Abschleppdienst Klevi auf allen albanischen Straßen geholfen hat.',
    addReviewBtn: 'Bewertung Hinzufügen',
    writeReviewTitle: 'Schreiben Sie eine Bewertung',
    writeReviewSub: 'Teilen Sie Ihre Pannenhilfe-Erfahrung mit uns, um anderen Fahrern zu helfen!',
    formRatingLabel: 'Sternebewertung *',
    formCommentLabel: 'Ihr Kommentar *',
    formCommentPlaceholder: 'Z.B. Kam extrem schnell, sehr freundlicher Fahrer und maximale Vorsicht beim Transport meines Autos.',
    submitReviewBtn: 'Bewertung Absenden',
    uploadReviewPhoto: 'Wählen Sie ein Beispielfoto aus, um den Pannenservice zu verifizieren:',
    starsRequired: 'Bitte wählen Sie eine Sternebewertung.',
    commentLengthError: 'Der Kommentar muss mindestens 10 Zeichen lang sein.',
    authorNameRequired: 'Ihr Name ist erforderlich.',

    // Insurance section (under services)
    licTitle: 'Lizensierter & ',
    licTitleWord: 'Versicherter Transport',
    licDesc: 'Jeder Transport wird gesetzeskonform durchgeführt, inklusive vollständiger CMR-Transportversicherung. Fahren Sie beruhigt in dem Wissen, dass Ihr Fahrzeug in Klevis Händen ist.',

    // Footer
    footerDesc: 'Ihre erste und kluge Wahl für lokalen, nationalen und internationalen Abschleppdienst. Unterstützung rund um die Uhr, 24 Stunden am Tag.',
    quickContact: 'Direktkontakt',
    telWaLabel: 'Telefon/WhatsApp:',
    openHours: 'Betriebszeiten: 24/7 (365 Tage im Jahr)',
    coverageLabel: 'Mallakastra, Fier und in ganz Albanien',
    commitmentTitle: 'Unser Versprechen',
    commitmentQuote: '„Einen sauberen und korrekten Transport zu gewährleisten ist unsere Mission. Auf schwierigen Wegen und in Notmomenten sind wir für Sie da.“',
    allRightsReserved: 'Alle Rechte vorbehalten.',
    poweredBy: 'Mit Engagement für schnellen Kundenservice erstellt'
  },
  es: {
    // Header
    hero: 'Inicio',
    sherbimet: 'Servicios',
    rezervo: 'Reservar Online',
    galeria: 'Galería',
    klientet: 'Reseñas',
    urgency: 'Llamada Urgente',
    language: 'Seleccionar Idioma',
    subText: 'Servicio Profesional 24/7',
    safety: 'Seguridad Total del Vehículo',
    record: 'Servicio en Tiempo Récord',

    // Hero Section
    monitoringStatus: '[ estado: monitoreo activo 24/7 ]',
    urgentAlert: 'SERVICIO DE GRÚA DE EMERGENCIA EN TIEMPO RÉCORD',
    heroTitle1: 'Rescate de Carretera',
    heroTitle2: 'con Grúas Klevi',
    heroSub: 'Transporte de vehículos premium en tiempo récord y con la máxima profesionalidad. Soporte real para averías e incidentes viales a cualquier hora del día o de la noche.',
    contactMethod: 'ELIZA EL METODO DE CONTACTO:',
    callTowingBtn: 'Llamar a la Grúa Ahora',
    whatsappGpsBtn: 'Enviar Ubicación GPS por WhatsApp',
    whatsappGpsBtnSub: 'Localización automática sin aplicaciones adicionales',
    gpsNotice: 'Conectando con el GPS para leer sus coordenadas...',
    noGpsSupport: 'Su sistema no soporta los servicios de localización GPS.',
    gpsSuccess: '¡Coordenadas obtenidas con éxito! Abriendo WhatsApp...',
    gpsRefused: 'El permiso de ubicación fue denegado por usted o su navegador.',
    gpsFailed: 'No se pudo acceder a su ubicación automáticamente.',
    fallbackWaMsg: '¡Hola Grúas Klevi! Necesito servicios de grúa urgentes.',
    gpsAccuracy: 'Precisión del GPS',
    meters: 'metros',

    // Services Section
    proTowSolutions: 'SOLUCIONES PROFESIONALES DE REMOLQUE',
    ourMainServices: 'Nuestros Servicios ',
    mainWord: 'Principales',
    servicesSubText: 'Con una flota de grúas modernas y conductores calificados, Grúas Klevi garantiza la máxima seguridad de sus vehículos bajo cualquier circunstancia.',
    slideHint: 'Deslice horizontalmente para ver todos los servicios',
    bookThisService: 'Reservar este servicio',

    // Booking Form
    onlineFormTitle: 'Formulario de Reserva ',
    onlineFormWord: 'Online',
    onlineFormSub: 'Complete los detalles a continuación para programar un traslado de vehículos o solicitar asistencia vial rápida.',
    urgentWarning: '¡Esta es una solicitud de emergencia de alta prioridad!',
    gpsStatusLabel: 'Localizador GPS Automático',
    gpsFetchedSuccess: 'Ubicación en vivo obtenida con éxito',
    gpsFetchTitle: 'Buscar Ubicación en Vivo',
    gpsReading: 'Obteniendo su ubicación automáticamente...',
    savedToDevice: 'Guardado automáticamente en el dispositivo',
    
    // Field Labels
    fullNameLabel: 'Nombre y Apellido *',
    phoneLabel: 'Número de Teléfono *',
    serviceTypeLabel: 'Tipo de Servicio Requerido *',
    vehicleDetailsLabel: 'Datos del Vehículo (Marca, Modelo, Año) *',
    pickupLabel: 'Lugar de Recogida (Dirección o Punto de Referencia) *',
    dropoffLabel: 'Lugar de Entrega (Dirección, Taller o Ciudad) *',
    descriptionLabel: 'Descripción Adicional / Detalles de Avería (Opcional)',
    urgentLabelKey: '¿Servicio Urgente? (Establece prioridad máxima absoluta)',
    
    // Form buttons/placeholders
    placeholderName: 'Ej. Juan Pérez',
    placeholderPhone: 'Ej. +34 612 345 678',
    placeholderVehicle: 'Ej. Volkswagen Golf 7 (2018)',
    placeholderPickup: 'Leyendo las coordenadas automáticamente...',
    placeholderDropoff: 'Ej. Taller mecánico XYZ, Autopista',
    placeholderDesc: 'Ej. Freno de mano bloqueado o el motor no enciende...',
    sendRequestBtn: 'ENVIAR SOLICITUD DE TRANSPORTE',
    successMsg: '¡Su solicitud ha sido enviada con éxito y está siendo procesada!',

    // Simulated Tracking Overlay
    trackingTitle: 'Seguimiento de la Grúa en Tiempo Real',
    trackingSub: 'Pantalla de progreso en tiempo real para su vehículo de auxilio. No cierre esta página.',
    driverName: 'Conductor: Klevi Hoxha',
    estimatedTime: 'Llegada Estimada: 10 - 25 minutos',
    simulatingTowing: 'Preparando la grúa...',
    closeBtn: 'Cerrar',

    // Gallery Section
    galleryTitle: 'Nuestros Trabajos ',
    galleryWord: 'Reales',
    gallerySub: 'Vea las fotos reales de nuestras operaciones de remolque en todo el país. Cada automóvil se trata con cuidado y equipo certificado.',

    // Review Section
    reviewsTitle: 'Qué dicen ',
    reviewsWord: 'los clientes',
    reviewsSub: 'Opiniones auténticas de conductores asistidos por Grúas Klevi en todas las carreteras albanesas.',
    addReviewBtn: 'Añadir Tu Reseña',
    writeReviewTitle: 'Escribir una Reseña sobre el Servicio',
    writeReviewSub: '¡Comparte tu experiencia de rescate con nosotros para ayudar a otros conductores!',
    formRatingLabel: 'Evaluación en Estrellas *',
    formCommentLabel: 'Tu Comentario *',
    formCommentPlaceholder: 'Ej. Llegó súper rápido, trato muy profesional y máximo cuidado con mi coche.',
    submitReviewBtn: 'Enviar Reseña',
    uploadReviewPhoto: 'Elija una imagen para verificar la asistencia en carretera:',
    starsRequired: 'Por favor, seleccione una calificación de estrellas.',
    commentLengthError: 'El comentario debe tener al menos 10 caracteres.',
    authorNameRequired: 'Su nombre es obligatorio.',

    // Insurance section (under services)
    licTitle: 'Transporte Asegurado ',
    licTitleWord: 'y Autorizado',
    licDesc: 'Cada traslado se realiza de acuerdo con las leyes vigentes, incluido el seguro de carga total (CMR). Conduzca tranquilo sabiendo que su vehículo está en las manos profesionales de Klevi.',

    // Footer
    footerDesc: 'Su opción número uno e inteligente para servicios de grúa locales, nacionales e internacionales. Soporte las 24 horas del día.',
    quickContact: 'Contacto Directo',
    telWaLabel: 'Teléfono/WhatsApp:',
    openHours: 'Horario de atención: 24/7 (Todos los días del año)',
    coverageLabel: 'Mallakastër, Fier y en toda Albania',
    commitmentTitle: 'Nuestro compromiso',
    commitmentQuote: '“Garantizar un transporte limpio y correcto es nuestra misión. En caminos difíciles y momentos de emergencia, estamos ahí para usted.”',
    allRightsReserved: 'Todos los derechos reservados.',
    poweredBy: 'Creado con dedicación para una asistencia al cliente súper rápida'
  },
  ro: {
    // Header
    hero: 'Acasă',
    sherbimet: 'Servicii',
    rezervo: 'Rezervă Online',
    galeria: 'Galerie',
    klientet: 'Recenzii',
    urgency: 'Apel de Urgență',
    language: 'Selectează Limba',
    subText: 'Serviciu Profesional 24/7',
    safety: 'Siguranță Totală Vehicul',
    record: 'Serviciu în Timp Record',

    // Hero Section
    monitoringStatus: '[ status: asistență activă 24/7 ]',
    urgentAlert: 'SERVICIU DE TRACTARE DE URGENȚĂ ÎN TIMP RECORD',
    heroTitle1: 'Asistență Rutieră',
    heroTitle2: 'cu Tractări Klevi',
    heroSub: 'Transport auto premium în timp record și cu profesionalism maxim. Sprijin real pentru defecțiuni și accidente rutiere la orice oră din zi sau din noapte.',
    contactMethod: 'ALEGE METODA DE CONTACT:',
    callTowingBtn: 'Sună acum Platforma Auto',
    whatsappGpsBtn: 'Trimite Locația GPS prin WhatsApp',
    whatsappGpsBtnSub: 'Localizare automată fără alte aplicații',
    gpsNotice: 'Se conectează la GPS pentru a obține coordonatele dvs...',
    noGpsSupport: 'Sistemul dvs. nu acceptă serviciile de localizare de tip GPS.',
    gpsSuccess: 'Coordonatele au fost obținute! Se dă drumul la WhatsApp...',
    gpsRefused: 'Permisiunea de locație a fost refuzată de dvs. sau de browser.',
    gpsFailed: 'Nu am putut accesa locația dvs. în mod automat.',
    fallbackWaMsg: 'Bună ziua Tractări Klevi! Am nevoie urgentă de asistență rutieră.',
    gpsAccuracy: 'Precizie GPS',
    meters: 'metri',

    // Services Section
    proTowSolutions: 'SOLUȚII PROFESIONALE DE TRACTARE',
    ourMainServices: 'Serviciile Noastre ',
    mainWord: 'Principale',
    servicesSubText: 'Cu o flotă modernă de platforme și șoferi calificați, Tractări Klevi garantează siguranța maximă a vehiculelor dvs. în orice circumstanță.',
    slideHint: 'Glisați orizontal pentru a vedea serviciile',
    bookThisService: 'Rezervă acest serviciu',

    // Booking Form
    onlineFormTitle: 'Formular de Rezervare ',
    onlineFormWord: 'Online',
    onlineFormSub: 'Completați detaliile de mai jos pentru a programa un transport sau pentru a solicita asistență rutieră în regim de urgență.',
    urgentWarning: 'Aceasta este o solicitare de urgență cu prioritate maximă!',
    gpsStatusLabel: 'Localizator GPS Automat',
    gpsFetchedSuccess: 'Locația LIVE a fost preluată cu succes',
    gpsFetchTitle: 'Găsește Locația LIVE',
    gpsReading: 'Se preia locația automat...',
    savedToDevice: 'Salvat automat pe acest dispozitiv local',
    
    // Field Labels
    fullNameLabel: 'Nume & Prenume *',
    phoneLabel: 'Număr de Telefon *',
    serviceTypeLabel: 'Tipul de Serviciu Solicitat *',
    vehicleDetailsLabel: 'Detalii Vehicul (Marcă, Model, An) *',
    pickupLabel: 'Locul de Preluare (Adresă sau Punct de Reper) *',
    dropoffLabel: 'Locul de Livrare (Adresă, Service sau Oraș) *',
    descriptionLabel: 'Descriere Suplimentară / Detalii Defecțiune (Opțional)',
    urgentLabelKey: 'Serviciu în Regim de Urgență? (Prioritate maximă)',
    
    // Form buttons/placeholders
    placeholderName: 'De ex. Ioan Popescu',
    placeholderPhone: 'De ex. +40 721 123 456',
    placeholderVehicle: 'De ex. Volkswagen Golf 7 (2018)',
    placeholderPickup: 'Se citesc coordonatele în mod automat...',
    placeholderDropoff: 'De ex. Service auto XYZ, Autostradă',
    placeholderDesc: 'De ex. Frâna de mână blocată sau motorul nu pornește...',
    sendRequestBtn: 'TRIMITE SOLICITAREA DE TRANSPORT',
    successMsg: 'Solicitarea dvs. a fost trimisă cu succes și se procesează!',

    // Simulated Tracking Overlay
    trackingTitle: 'Urmărire platformă auto în timp real',
    trackingSub: 'Ecran cu progresul în timp real pentru platforma auto trimisă la dvs. Nu închideți această pagină.',
    driverName: 'Șofer: Klevi Hoxha',
    estimatedTime: 'Sosire estimată: 10 - 25 minute',
    simulatingTowing: 'Se pregătește platforma auto...',
    closeBtn: 'Închide',

    // Gallery Section
    galleryTitle: 'Lucrările Noastre ',
    galleryWord: 'Reale',
    gallerySub: 'Vedeți fotografii reale din operațiunile noastre de tractare în toată țara. Fiecare mașină este tratată cu atenție deosebită.',

    // Review Section
    reviewsTitle: 'Ce spun ',
    reviewsWord: 'clienții',
    reviewsSub: 'Recenzii veritabile ale șoferilor ajutați de Tractări Klevi pe toate șoselele din Albania.',
    addReviewBtn: 'Adaugă Recenzia Ta',
    writeReviewTitle: 'Scrie o recenzie despre serviciu',
    writeReviewSub: 'Împărtășește experiența ta de ajutor rutier pentru a sprijini alți șoferi!',
    formRatingLabel: 'Evaluare cu Stele *',
    formCommentLabel: 'Comentariul Tău *',
    formCommentPlaceholder: 'De ex. A sosit extrem de repede, atitudine corectă și grijă maximă pentru mașina mea.',
    submitReviewBtn: 'Trimite Recenzia',
    uploadReviewPhoto: 'Alegeți o imagine pentru a verifica asistența rutieră:',
    starsRequired: 'Vă rugăm să alegeți o evaluare cu stele.',
    commentLengthError: 'Comentariul trebuie să conțină cel puțin 10 caractere.',
    authorNameRequired: 'Numele dvs. este obligatoriu.',

    // Insurance section (under services)
    licTitle: 'Transport Asigurat ',
    licTitleWord: 'și Autorizat',
    licDesc: 'Orice transport se desfășoară conform legilor în vigoare, incluzând asigurarea completă a mărfii transportate (CMR). Călătoriți liniștit știind că vehiculul este pe mâinile lui Klevi.',

    // Footer
    footerDesc: 'Prima și cea mai inteligentă alegere pentru tractări auto locale, naționale și internaționale. Sprijin non-stop 24 ore din 24.',
    quickContact: 'Contact Direct',
    telWaLabel: 'Telefon/WhatsApp:',
    openHours: 'Program de funcționare: 24/7 (În fiecare zi)',
    coverageLabel: 'Mallakastër, Fier și în toată Albania',
    commitmentTitle: 'Angajamentul nostru',
    commitmentQuote: '“Asigurarea unui transport curat și corect este misiunea noastră. Pe drumuri grele și în momente de urgență, suntem alături de voi.”',
    allRightsReserved: 'Toate drepturile rezervate.',
    poweredBy: 'Realizat cu dedicare pentru asistență rapidă a clienților'
  },
  tr: {
    hero: 'Ana Sayfa',
    sherbimet: 'Hizmetler',
    rezervo: 'Rezervoni Online',
    galeria: 'Galeri',
    klientet: 'Vlerësimet',
    urgency: 'Telefonatë Urgjente',
    language: 'Dil Seçin',
    subText: '7/24 Profesyonel Hizmet',
    safety: 'Tam Araç Güvenliği',
    record: 'Rekor Sürede Hizmet',

    monitoringStatus: '[ durum: 7/24 aktif hizmet ]',
    urgentAlert: 'REKOR SÜREDE ACİL ÇEKİCİ HİZMETİ',
    heroTitle1: 'Oto Kurtarma',
    heroTitle2: 'Klevi Çekici',
    heroSub: 'Rekor sürede ve maksimum profesyonellikle premium oto kurtarma ve çekici hizmeti. Günün veya gecenin her saatinde yol yardımı ve acil durum desteği.',
    contactMethod: 'İLETİŞİM YÖNTEMİ SEÇİN:',
    callTowingBtn: 'Çekiciyi Şimdi Ara',
    whatsappGpsBtn: 'Dërgo Vendndodhjen GPS me WhatsApp',
    whatsappGpsBtnSub: 'Ek uygulama olmadan otomatik konum belirleme',
    gpsNotice: 'Koordinatlarınızı almak için GPS\'e bağlanıyor...',
    noGpsSupport: 'Cihazınız GPS konum belirleme hizmetini desteklemiyor.',
    gpsSuccess: 'Koordinatlar başarıyla alındı! WhatsApp açılıyor...',
    gpsRefused: 'Konum izni tarafınızca veya tarayıcınız tarafından reddedildi.',
    gpsFailed: 'Konumunuza otomatik olarak erişilemedi.',
    fallbackWaMsg: 'Merhaba Klevi Çekici! Acil çekici hizmetine ihtiyacım var. Lütfen yardımcı olun!',
    gpsAccuracy: 'GPS Saktësia',
    meters: 'metre',

    proTowSolutions: 'PROFESYONEL YOL YARDIM ÇÖZÜMLERİ',
    ourMainServices: 'Ana ',
    mainWord: 'Hizmetlerimiz',
    servicesSubText: 'Modern çekici filosu ve kalifiye sürücüleri ile Klevi Çekici, her koşulda araçlarınızın maksimum güvenliğini garanti eder.',
    slideHint: 'Hizmetleri görmek için kaydırın',
    bookThisService: 'Bu hizmet için rezervasyon yap',

    onlineFormTitle: 'Çevrimiçi ',
    onlineFormWord: 'Rezervasyon Formu',
    onlineFormSub: 'Çekici hizmeti rezervasyonu yapmak veya acil yol yardımı talep etmek için aşağıdaki bilgileri doldurun.',
    urgentWarning: 'Bu yüksek öncelikli bir acil durum talebidir!',
    gpsStatusLabel: 'Otomatik GPS Konumu',
    gpsFetchedSuccess: 'Canlı konum başarıyla alındı',
    gpsFetchTitle: 'Canlı Konumu Bul',
    gpsReading: 'Konumunuz otomatik olarak okunuyor...',
    savedToDevice: 'Cihaza otomatik olarak kaydedildi',
    
    fullNameLabel: 'Ad Soyad *',
    phoneLabel: 'Telefon Numarası *',
    serviceTypeLabel: 'Talep Edilen Hizmet Türü *',
    vehicleDetailsLabel: 'Araç Bilgileri (Marka, Model, Yıl) *',
    pickupLabel: 'Alınacak Konum (Adres veya Referans Noktası) *',
    dropoffLabel: 'Teslim Edilecek Yer (Adres, Servis veya Şehir) *',
    descriptionLabel: 'Ek Açıklama / Arıza Detayı (İsteğe bağlı)',
    urgentLabelKey: 'Acil Hizmet mi? (Mutlak maksimum öncelik verilir)',
    
    placeholderName: 'Örn. Klevi Hoxha',
    placeholderPhone: 'Örn. 068 363 1248',
    placeholderVehicle: 'Örn. Mercedes E-Class 220cdi (Yıl 2017)',
    placeholderPickup: 'Konum otomatik olarak alınıyor...',
    placeholderDropoff: 'Örn. XYZ Otoservis, Tiran veya Otoyol',
    placeholderDesc: 'Örn. El freni kilitlendi veya motor çalışmıyor...',
    sendRequestBtn: 'ÇEKİCİ TALEBİNİ GÖNDER',
    successMsg: 'Talebiniz başarıyla gönderildi ve işleme alınıyor!',

    trackingTitle: 'Gerçek Zamanlı Çekici Takibi',
    trackingSub: 'Çekicinin canlı ilerleme ekranı. Lütfen bu sayfayı kapatmayın.',
    driverName: 'Sürücü: Klevi Hoxha',
    estimatedTime: 'Kalan süre: yaklaşık 10 - 25 dakika',
    simulatingTowing: 'Çekici araç hazırlanıyor...',
    closeBtn: 'Kapat',

    galleryTitle: 'Gerçek ',
    galleryWord: 'Galeri',
    gallerySub: 'Ülke genelindeki gerçek oto kurtarma operasyonlarımızdan fotoğraflara göz atın. Her araç özenle ve sertifikalı ekipmanlarla taşınır.',

    reviewsTitle: 'Müşterilerimiz ',
    reviewsWord: 'Ne Diyor',
    reviewsSub: 'Arnavutluk genelinde Klevi Çekici\'den yardım alan sürücülerin gerçek yorumları.',
    addReviewBtn: 'Yorumunu Ekle',
    writeReviewTitle: 'Hizmet hakkında bir değerlendirme yazın',
    writeReviewSub: 'Yoldaki diğer sürücülere yardımcı olmak için deneyiminizi bizimle paylaşın!',
    formRatingLabel: 'Yıldız Değerlendirmesi *',
    formCommentLabel: 'Yorumunuz *',
    formCommentPlaceholder: 'Örn. Son derece hızlı geldi, çok kibar ve profesyonel davrandı, aracıma çok dikkat etti.',
    submitReviewBtn: 'Değerlendirmeyi Gönder',
    uploadReviewPhoto: 'Yol yardımını doğrulamak için temsili bir fotoğraf seçin:',
    starsRequired: 'Lütfen yıldız verek değerlendirin.',
    commentLengthError: 'Yorum en az 10 karakter olmalıdır.',
    authorNameRequired: 'Adınız zorunludur.',

    licTitle: 'Lisanslı ve ',
    licTitleWord: 'Güvenli Taşımacılık',
    licDesc: 'Her taşıma işlemi, uluslararası yollar için CMR belgesi ve tam yük sigortası dahil olmak üzere yürürlükteki yasalara göre gerçekleştirilir. Aracınızın Klevi\'nin ellerinde güvende olduğunu bilerek huzurla seyahat edebilirsiniz.',

    footerDesc: 'Ulusal ve uluslararası yollarda ilk ve akıllı tercihiniz. Günün 24 saati arıza ve kaza durumlarında gerçek destek.',
    quickContact: 'Doğrudan İletişim',
    telWaLabel: 'Telefon/WhatsApp:',
    openHours: 'Hizmet saatleri: 7/24 (Yılın her günü)',
    coverageLabel: 'Mallakastır, Fier ve tüm Arnavutluk',
    commitmentTitle: 'Taahhüdümüz',
    commitmentQuote: '“Profesyonel ve dürüst taşımacılık bizim misyonumuzdur. Zor yollarda ve acil durumlarda her zaman yanınızdayız.”',
    allRightsReserved: 'Tüm hakları saklıdır.',
    poweredBy: 'Müşterilerimize hızlı destek sağlamak için sevgiyle üretilmiştir'
  },
  fr: {
    hero: 'Accueil',
    sherbimet: 'Services',
    rezervo: 'Réserver en Ligne',
    galeria: 'Galerie',
    klientet: 'Avis',
    urgency: 'Appel d\'Urgence',
    language: 'Choisir la Langue',
    subText: 'Service Professionnel 24/7',
    safety: 'Sécurité Totale du Véhicule',
    record: 'Service en Temps Record',

    monitoringStatus: '[ statut: service actif 24/7 ]',
    urgentAlert: 'SERVICE DE DÉPANNAGE D\'URGENCE EN TEMPS RECORD',
    heroTitle1: 'Dépannage',
    heroTitle2: 'Remorquage Klevi',
    heroSub: 'Transport de véhicules haut de gamme en temps record avec un professionnalisme maximal. Assistance routière et dépannage d\'urgence à toute heure du jour ou de la nuit.',
    contactMethod: 'CHOISISSEZ LE MODE DE CONTACT :',
    callTowingBtn: 'Appeler le Dépanneur Maintenant',
    whatsappGpsBtn: 'Dërgo Vendndodhjen GPS me WhatsApp',
    whatsappGpsBtnSub: 'Géolocalisation automatique sans application supplémentaire',
    gpsNotice: 'Connexion au GPS pour obtenir vos coordonnées...',
    noGpsSupport: 'Votre appareil ne prend pas en charge la géolocalisation GPS.',
    gpsSuccess: 'Coordonnées obtenues avec succès! Ouverture de WhatsApp...',
    gpsRefused: 'Accès à la position refusé par l\'utilisateur ou le navigateur.',
    gpsFailed: 'Impossible d\'obtenir votre position automatiquement.',
    fallbackWaMsg: 'Bonjour Remorquage Klevi! J\'ai besoin d\'un service de dépannage d\'urgence. Merci de m\'aider!',
    gpsAccuracy: 'Précision GPS',
    meters: 'mètres',

    proTowSolutions: 'SOLUTIONS DE DÉPANNAGE PROFESSIONNELLES',
    ourMainServices: 'Nos principaux ',
    mainWord: 'Services',
    servicesSubText: 'Avec une flotte moderne de dépanneuses et des chauffeurs qualifiés, Remorquage Klevi garantit la sécurité maximale de vos véhicules en toutes circonstances.',
    slideHint: 'Glissez horizontalement pour voir les services',
    bookThisService: 'Réserver ce service',

    onlineFormTitle: 'Formulaire de ',
    onlineFormWord: 'Réservation en Ligne',
    onlineFormSub: 'Remplissez les informations ci-dessous pour réserver un transport ou demander une assistance routière d\'urgence.',
    urgentWarning: 'Il s\'agit d\'une demande d\'urgence de haute priorité !',
    gpsStatusLabel: 'Géolocalisation GPS Automatique',
    gpsFetchedSuccess: 'Position en direct obtenue avec succès',
    gpsFetchTitle: 'Trouver ma position LIVE',
    gpsReading: 'Lecture automatique de votre position...',
    savedToDevice: 'Enregistré automatiquement sur l\'appareil',
    
    fullNameLabel: 'Nom & Prénom *',
    phoneLabel: 'Numéro de Téléphone *',
    serviceTypeLabel: 'Type de Service Requis *',
    vehicleDetailsLabel: 'Détails du Véhicule (Marque, Modèle, Année) *',
    pickupLabel: 'Lieu de Prise en Charge (Adresse ou Point de Repère) *',
    dropoffLabel: 'Lieu de Destination (Adresse, Garage ou Ville) *',
    descriptionLabel: 'Description/Détails de la panne (Optionnel)',
    urgentLabelKey: 'Service Urgent ? (Priorité absolue maximale)',
    
    placeholderName: 'Ex. Klevi Hoxha',
    placeholderPhone: 'Ex. 068 363 1248',
    placeholderVehicle: 'Ex. Mercedes Classe E 220cdi (Année 2017)',
    placeholderPickup: 'Coordonnées en cours de lecture automatique...',
    placeholderDropoff: 'Ex. Garage XYZ, Tirana ou Autoroute',
    placeholderDesc: 'Ex. Frein à main bloqué ou le moteur ne démarre pas...',
    sendRequestBtn: 'ENVOYER LA DEMANDE DE REMORQUAGE',
    successMsg: 'Votre demande a été envoyée avec succès et est en cours de traitement !',

    trackingTitle: 'Suivi Tracker en Temps Réel',
    trackingSub: 'Écran de progression en direct pour votre dépannage. Veuillez ne pas fermer cette page.',
    driverName: 'Chauffeur : Klevi Hoxha',
    estimatedTime: 'Temps restant : environ 10 - 25 minutes',
    simulatingTowing: 'Préparation de la dépanneuse...',
    closeBtn: 'Fermer',

    galleryTitle: 'Galerie de travaux ',
    galleryWord: 'Réels',
    gallerySub: 'Découvrez des photos réelles de nos interventions de dépannage dans tout le pays. Chaque véhicule est traité avec soin et un équipement certifié.',

    reviewsTitle: 'Ce que disent ',
    reviewsWord: 'les clients',
    reviewsSub: 'Avis authentiques de conducteurs assistés par Remorquage Klevi sur les routes d\'Albanie.',
    addReviewBtn: 'Ajouter votre Avis',
    writeReviewTitle: 'Écrire un avis sur le service',
    writeReviewSub: 'Partagez votre expérience pour aider d\'autres conducteurs en détresse!',
    formRatingLabel: 'Note en étoiles *',
    formCommentLabel: 'Votre commentaire *',
    formCommentPlaceholder: 'Ex. Arrivé extrêmement vite, comportement très professionnel, soin maximal de ma voiture.',
    submitReviewBtn: 'Envoyer l\'Avis',
    uploadReviewPhoto: 'Choisissez une image pour prouver le dépannage routier :',
    starsRequired: 'Veuillez laisser une note en étoiles.',
    commentLengthError: 'Le commentaire doit contenir au moins 10 caractères.',
    authorNameRequired: 'Votre nom est obligatoire.',

    licTitle: 'Transport Agréé ',
    licTitleWord: 'et Sécurisé',
    licDesc: 'Chaque transport est effectué selon les lois en vigueur, y compris les documents CMR pour le transport international et l\'assurance chargement complète. Vous voyagez l\'esprit tranquille avec Klevi.',

    footerDesc: 'Votre premier choix intelligent sur tous les axes routiers nationaux et internationaux. Assistance complète face aux pannes et accidents 24h/24.',
    quickContact: 'Contact Direct',
    telWaLabel: 'Téléphone/WhatsApp :',
    openHours: 'Heures d\'ouverture : 24/7 (365 jours par an)',
    coverageLabel: 'Mallakastër, Fier et toute l\'Albanie',
    commitmentTitle: 'Notre Engagement',
    commitmentQuote: '« Assurer un transport de qualité en toute intégrité est notre mission. Dans les moments difficiles et les urgences, nous sommes là pour vous. »',
    allRightsReserved: 'Tous droits réservés.',
    poweredBy: 'Conçu avec dévouement pour une assistance client ultra-rapide'
  }
};

export const SERVICES_LIST_T: Record<string, Array<{
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  subServices?: string[];
}>> = {
  sq: [
    {
      id: 'broken-down',
      title: 'Tërheqje automjetesh të prishura',
      description: 'Kur makina nuk ndizet ose ka defekt mekanik, karrotreci e transporton atë në servis ose në destinacionin që zgjedh klienti.',
      iconName: 'Wrench',
      badge: 'Më e kërkuara',
    },
    {
      id: 'accident-transport',
      title: 'Transport pas aksidenteve',
      description: 'Në rast aksidenti, karrotreci tërheq automjetin e dëmtuar nga vendngjarja dhe e dërgon në servis, magazinë apo pikë siguracioni me kujdes maksimal.',
      iconName: 'ShieldAlert',
      badge: 'Urgjencë 24/7',
    },
    {
      id: 'roadside-assistance',
      title: 'Ndihmë në rrugë (Roadside Assistance)',
      description: 'Zgjidhje të shpejta në vend për qetësinë tuaj gjatë rrugëtimit:',
      subServices: [
        'Ndërrim gome të shpuar në kohë rekord',
        'Ndezje baterie (boost/kabllo urgjente)',
        'Furnizim me karburant emergjent në vendndodhje',
        'Riparime të vogla mekanike ose elektrike në vend'
      ],
      iconName: 'Zap',
      badge: 'Super i shpejtë',
    },
    {
      id: 'luxury-cars',
      title: 'Transport i automjeteve të reja ose luksoze',
      description: 'Karrotreci përdoret edhe për transport të sigurt të makinave të reja, sportive, klasike ose luksoze pa asnjë gërvishtje, me platformë të mbrojtur.',
      iconName: 'Sparkles',
      badge: 'Premium',
    },
    {
      id: 'other-vehicles',
      title: 'Transport i motorëve dhe mjeteve të tjera',
      description: 'Përveç makinave standarde, ne transportojmë me siguri të plotë:',
      subServices: [
        'Motorë dhe skuterë të çdo lloji',
        'ATV / Quad',
        'Jet ski dhe Varka të vogla',
        'Furgonë dhe mjete të lehta tregtare'
      ],
      iconName: 'Truck',
    },
    {
      id: 'heavy-recovery',
      title: 'Tërheqje nga vende të vështira',
      description: 'Nëse automjeti juaj ka dalë nga rruga, është bllokuar në baltë, dëborë apo terren të vështirë, karrotreci përdor vinç ose pajisje speciale për ta nxjerrë pa dëmtime shtesë.',
      iconName: 'Compass',
      badge: 'Pajisje Speciale',
    },
    {
      id: 'long-distance',
      title: 'Transport ndërqytetas dhe ndërkombëtar',
      description: 'Ofrojmë lëvizjen e automjeteve nga një qytet në tjetrin ose edhe jashtë shtetit (Greqi, Kosovë, Mal i Zi, etj.), me dokumentacion doganor dhe siguri të plotë.',
      iconName: 'Globe',
    },
    {
      id: 'service-24x7',
      title: 'Shërbim i garantuar 24/7',
      description: 'Ska rëndësi nëse është mesnatë apo fundjavë, ne jemi gjithmonë të gatshëm me ekipin tonë për t\'ju ofruar zgjidhje të menjëhershme.',
      iconName: 'Clock',
      badge: 'Non-Stop',
    },
    {
      id: 'secure-parking',
      title: 'Magazinim dhe parkim i sigurt',
      description: 'Ofrojmë ruajtje të automjeteve në ambiente të sigurta dhe të mbrojtura 24 orë nën vëzhgim kamerash, derisa klienti të vendosë për riparimin ose tërheqjen.',
      iconName: 'Lock',
    }
  ],
  en: [
    {
      id: 'broken-down',
      title: 'Towing of broken down vehicles',
      description: 'When the car won\'t start or has a mechanical failure, the tow truck carries it to the garage or the client\'s custom destination.',
      iconName: 'Wrench',
      badge: 'Most Popular',
    },
    {
      id: 'accident-transport',
      title: 'Post-Accident Towing',
      description: 'In case of an accident, our tow truck recovers the damaged vehicle and delivers it safely to any service garage or warehouse with extreme caution.',
      iconName: 'ShieldAlert',
      badge: 'Emergency 24/7',
    },
    {
      id: 'roadside-assistance',
      title: 'Roadside Assistance Solutions',
      description: 'Fast, on-the-spot roadside solutions for your peace of mind:',
      subServices: [
        'Flat tire replacement in record times',
        'Emergency Battery jumpstart (cables and boost pack)',
        'On-the-spot emergency fuel delivery',
        'Minor electrical or mechanical roadside repairs'
      ],
      iconName: 'Zap',
      badge: 'Lightning Fast',
    },
    {
      id: 'luxury-cars',
      title: 'New or Luxury Automobile Transport',
      description: 'Our specialized vehicle transport handles luxury, exotic, and vintage vehicles with zero scratches using private secure platforms.',
      iconName: 'Sparkles',
      badge: 'Premium',
    },
    {
      id: 'other-vehicles',
      title: 'Motorcycles and Light Commercials',
      description: 'Beyond everyday cars, we also carry with absolute safety:',
      subServices: [
        'Motorcycles and scooters of any engine size',
        'ATVs / Quads',
        'Jet skis and small motorboats',
        'Vans and light commercial operations'
      ],
      iconName: 'Truck',
    },
    {
      id: 'heavy-recovery',
      title: 'Offroad Recovery Services',
      description: 'If your vehicle slid off the road, is stuck in mud, deep snow, or heavy terrain, we utilize heavy winches to recover it safely.',
      iconName: 'Compass',
      badge: 'Special Equipment',
    },
    {
      id: 'long-distance',
      title: 'Intercity and international routes',
      description: 'Secure, licensed vehicle haulage from town to town or cross-border (Greece, Kosovo, Montenegro, etc.) with customs documentation.',
      iconName: 'Globe',
    },
    {
      id: 'service-24x7',
      title: 'Guaranteed 24x7 Coverage',
      description: 'No matter if it is the middle of the night or a public holiday, we are online with dedicated trucks to rescue you.',
      iconName: 'Clock',
      badge: 'Non-Stop',
    },
    {
      id: 'secure-parking',
      title: 'Secure Vehicle Storage & Parking',
      description: 'We offer safe overnight vehicle storage in fenced parking areas covered by active security cameras.',
      iconName: 'Lock',
    }
  ],
  mk: [
    {
      id: 'broken-down',
      title: 'Шлепање на расипани возила',
      description: 'Кога колата нема да запали или има механички дефект, шлеперот ја транспортира до сервис или саканата дестинација.',
      iconName: 'Wrench',
      badge: 'Најбарано',
    },
    {
      id: 'accident-transport',
      title: 'Транспорт после сообраќајна несреќа',
      description: 'Во случај на незгода, со максимално внимание го шлепаме оштетеното возило до сервис, магацин или осигурителна куќа.',
      iconName: 'ShieldAlert',
      badge: 'Итно 24/7',
    },
    {
      id: 'roadside-assistance',
      title: 'Помош на пат (Roadside Assistance)',
      description: 'Брзи решенија на самото место за вашиот мирен пат:',
      subServices: [
        'Итна замена на дупната гума во рекордно време',
        'Штартување на празен акумулатор (кабли за палење)',
        'Еколошка достава на гориво на ваша локација',
        'Мали механички или електрични поправки на самото место'
      ],
      iconName: 'Zap',
      badge: 'Супер брзо',
    },
    {
      id: 'luxury-cars',
      title: 'Транспорт на нови или луксузни коли',
      description: 'Специјална хидраулична платформа за сигурен транспорт на луксузни, нови или класични коли без гребнатини.',
      iconName: 'Sparkles',
      badge: 'Премиум',
    },
    {
      id: 'other-vehicles',
      title: 'Транспорт на мотори и други возила',
      description: 'Покрај стандардите коли, со целосна безбедност шлепаме:',
      subServices: [
        'Мотори и скутери од сите класи',
        'Квадови / ATV',
        'Џет-ски и мали чамци',
        'Комби возила и лесни товарни возила'
      ],
      iconName: 'Truck',
    },
    {
      id: 'heavy-recovery',
      title: 'Влечење од тешки терени',
      description: 'Доколку вашата кола излегла од пат, е заглавена во кал, снег или тежок терен, влечеме со специјални винтови.',
      iconName: 'Compass',
      badge: 'Специјална Опрема',
    },
    {
      id: 'long-distance',
      title: 'Меѓуградски и меѓународен транспорт',
      description: 'Превоз на возила од еден град во друг или во странство (Грција, Косово, Црна Гора) со целосна погранична документација.',
      iconName: 'Globe',
    },
    {
      id: 'service-24x7',
      title: 'Гарантирана услуга 24/7',
      description: 'Не е важно дали е полноќ или за време на викенд, нашиот тим е секогаш спремен за итна интервенција.',
      iconName: 'Clock',
      badge: 'Без прекин',
    },
    {
      id: 'secure-parking',
      title: 'Безбедно складирање и паркинг',
      description: 'Нудиме чување на возилата во безбеден простор со 24-часовен видео надзор за ваша сигурност.',
      iconName: 'Lock',
    }
  ],
  el: [
    {
      id: 'broken-down',
      title: 'Μεταφορά χαλασμένων οχημάτων',
      description: 'Όταν το αυτοκίνητο δεν παίρνει μπρος ή έχει μηχανική βλάβη, το μεταφέρουμε στο συνεργείο ή σε προορισμό της επιλογής σας.',
      iconName: 'Wrench',
      badge: 'Δημοφιλέστερο',
    },
    {
      id: 'accident-transport',
      title: 'Μεταφορά μετά από ατύχημα',
      description: 'Σε περίπτωση ατυχήματος, μεταφέρουμε με μέγιστη προσοχή το κατεστραμμένο όχημα σε συνεργείο ή ασφαλιστική εταιρεία.',
      iconName: 'ShieldAlert',
      badge: 'Επείγον 24/7',
    },
    {
      id: 'roadside-assistance',
      title: 'Οδική Βοήθεια επί Τόπου',
      description: 'Γρήγορες λύσεις επί τόπου για ήσυχο ταξίδι:',
      subServices: [
        'Αλλαγή σκασμένου ελαστικού σε χρόνο ρεκόρ',
        'Εκκίνηση μπαταρίας (καλώδια / booster)',
        'Παράδοση καυσίμων έκτακτης ανάγκης',
        'Μικροεπισκευές μηχανικών ή ηλεκτρικών βλαβών'
      ],
      iconName: 'Zap',
      badge: 'Αστραπιαίο',
    },
    {
      id: 'luxury-cars',
      title: 'Μεταφορά καινούργιων ή πολυτελών οχημάτων',
      description: 'Μεταφορά πολυτελών, σπορ ή κλασικών αυτοκινήτων χωρίς καμία γρατζουνιά, με ειδική προστατευμένη πλατφόρμα.',
      iconName: 'Sparkles',
      badge: 'Premium',
    },
    {
      id: 'other-vehicles',
      title: 'Μεταφορά μοτοσυκλετών και άλλων μέσων',
      description: 'Εκτός από αυτοκίνητα, μεταφέρουμε με απόλυτη ασφάλεια:',
      subServices: [
        'Μοτοσυκλέτες και σκούτερ κάθε τύπου',
        'ATVs / Quads / Γουρούνες',
        'Jet ski και μικρά σκάφη',
        'Βαν και ελαφρά επαγγελματικά οχήματα'
      ],
      iconName: 'Truck',
    },
    {
      id: 'heavy-recovery',
      title: 'Απεγκλωβισμός από δύσκολα σημεία',
      description: 'Αν any όχημα έχει βγει από το δρόμο, έχει κολλήσει σε λάσπη, χιόνι ή δύσκολο έδαφος, χρησιμοποιούμε ειδικό γερανό.',
      iconName: 'Compass',
      badge: 'Ειδικός Εξοπλισμός',
    },
    {
      id: 'long-distance',
      title: 'Υπεραστικές και διεθνείς μεταφορές',
      description: 'Μεταφορά οχημάτων από πόλη σε πόλη ή και στο εξωτερικό (Ελλάδα, Κόσοβο, Μαυροβούνιο, κ.λπ.) με πλήρη έγγραφα.',
      iconName: 'Globe',
    },
    {
      id: 'service-24x7',
      title: 'Εγγυημένη εξυπηρέτηση 24/7',
      description: 'Δεν έχει σημασία αν είναι μεσάνυχτα ή Σαββατοκύριακο, είμαστε πάντα έτοιμοι να σας βοηθήσουμε.',
      iconName: 'Clock',
      badge: 'Non-Stop',
    },
    {
      id: 'secure-parking',
      title: 'Ασφαλής φύλαξη και πάρκινγκ',
      description: 'Προσφέρουμε φύλαξη των οχημάτων σε προστατευμένο χώρο με 24ωρη παρακολούθηση από κάμερες ασφαλείας.',
      iconName: 'Lock',
    }
  ],
  it: [
    {
      id: 'broken-down',
      title: 'Trainer veicoli in panne',
      description: 'Se l\'auto ha un guasto di trazione o meccanico, il carroattrezzi la trasporta all\'officina o alla destinazione scelta dal cliente.',
      iconName: 'Wrench',
      badge: 'Più richiesto',
    },
    {
      id: 'accident-transport',
      title: 'Trasporto post-incidente',
      description: 'In caso di incidente, recuperiamo il veicolo danneggiato dal luogo del sinistro e lo consegniamo ad un\'officina con cura chirurgica.',
      iconName: 'ShieldAlert',
      badge: 'Emergenza 24/7',
    },
    {
      id: 'roadside-assistance',
      title: 'Soccorso stradale immediato',
      description: 'Riparazioni pronte sul posto per garantirti un viaggio sereno:',
      subServices: [
        'Sostituzione pneumatico bucato a tempo di record',
        'Riavvio batteria con cavi booster professionali',
        'Rifornimento di carburante d\'emergenza in loco',
        'Piccole riparazioni meccaniche o elettriche rapide'
      ],
      iconName: 'Zap',
      badge: 'Velocissimo',
    },
    {
      id: 'luxury-cars',
      title: 'Trasporto veicoli di lusso o d\'epoca',
      description: 'Usiamo una piattaforma protetta a pianale ribassato per auto sportive, di lusso ed d\'epoca, garantendo zero graffi.',
      iconName: 'Sparkles',
      badge: 'Premium',
    },
    {
      id: 'other-vehicles',
      title: 'Trasporto moto e mezzi leggeri',
      description: 'Oltre alle normali vetture, offriamo trasporto sicuro per:',
      subServices: [
        'Motociclette e scooter di ogni cilindrata',
        'Quad / ATV',
        'Jet ski e piccole imbarcazioni',
        'Furgoni e mezzi commerciali leggeri'
      ],
      iconName: 'Truck',
    },
    {
      id: 'heavy-recovery',
      title: 'Recupero mezzi bloccati in fuoristrada',
      description: 'Per auto uscite di strada, bloccate nel fango, nella neve o in fossati, provvediamo con verricelli pesanti.',
      iconName: 'Compass',
      badge: 'Mezzi Speciali',
    },
    {
      id: 'long-distance',
      title: 'Trasporto nazionale ed estero',
      description: 'Spedizioni di vetture tra città diverse e verso l\'estero (Grecia, Kosovo, Montenegro, Italia, ecc.) con sdoganamento.',
      iconName: 'Globe',
    },
    {
      id: 'service-24x7',
      title: 'Servizio assicurato 24 ore su 24',
      description: 'Che sia notte fonda o un giorno festivo, la nostra squadra è costantemente all\'opera per te.',
      iconName: 'Clock',
      badge: 'Non-Stop',
    },
    {
      id: 'secure-parking',
      title: 'Deposito e parcheggio protetto',
      description: 'Parcheggio di custodia videosorvegliato 24 ore su 24 per depositare i veicolo prima delle riparazioni.',
      iconName: 'Lock',
    }
  ],
  de: [
    {
      id: 'broken-down',
      title: 'Abschleppen von Pannenfahrzeugen',
      description: 'Wenn das Auto nicht anspringt oder einen Motorschaden hat, transportiert der Abschleppdienst es sicher zur Wunschwerkstatt.',
      iconName: 'Wrench',
      badge: 'Meistgefragt',
    },
    {
      id: 'accident-transport',
      title: 'Unfallfahrzeug-Transport',
      description: 'Nach einem Autounfall holen wir das deformierte Fahrzeug ab und bringen es sicher und professionell zu Depots.',
      iconName: 'ShieldAlert',
      badge: 'Notfall 24/7',
    },
    {
      id: 'roadside-assistance',
      title: 'Schnelle Vor-Ort-Pannenhilfe',
      description: 'Sofortige Lösungen vor Ort für Ihre sorgenfreie Fahrt:',
      subServices: [
        'Reifenwechsel bei Reifenpanne in Rekordzeit',
        'Batteriestarthilfe (Profi-Überbrückungskabel)',
        'Notfall-Kraftstofflieferung direkt an die Straße',
        'Kleinere mechanische/elektrische Notreparaturen'
      ],
      iconName: 'Zap',
      badge: 'Exzellenz',
    },
    {
      id: 'luxury-cars',
      title: 'Edel- & Neufahrzeug-Transporte',
      description: 'Spezielle gesicherte Plattformen garantieren den kratzerfreien Transport von Luxusautos, Sportwagen und Oldtimern.',
      iconName: 'Sparkles',
      badge: 'Premium',
    },
    {
      id: 'other-vehicles',
      title: 'Motorrad- & Kleintransporter-Bergung',
      description: 'Neben gängigen PKWs transportieren wir mit hoher Sicherheit:',
      subServices: [
        'Motorräder und Motorroller jeder Leistungsklasse',
        'ATVs / Quads',
        'Jetskis und kleinere Sportboote',
        'Lieferwagen und leichte Nutzfahrzeuge'
      ],
      iconName: 'Truck',
    },
    {
      id: 'heavy-recovery',
      title: 'Schwierige Bergungen & Seilwinden',
      description: 'Schwierige Fahrzeugbergungen aus Gräben, tiefem Matsch, schweren Schneeverwehungen mit modernen Winden.',
      iconName: 'Compass',
      badge: 'Spezialgerät',
    },
    {
      id: 'long-distance',
      title: 'Fern- & Auslandstransporte',
      description: 'Zuverlässiger Fahrzeugtransport über weite Strecken und ins europäische Ausland (Griechenland, Kosovo, Montenegro etc.).',
      iconName: 'Globe',
    },
    {
      id: 'service-24x7',
      title: 'Garantierter 24/7 Bereitschaftsdienst',
      description: 'Egal zu welcher Stunde, ob Festtag oder Wochenende, Klevi ist allzeit bereit für Ihren Notruf.',
      iconName: 'Clock',
      badge: 'Rund um die Uhr',
    },
    {
      id: 'secure-parking',
      title: 'Gesicherte Fahrzeugunterstellung',
      description: 'Wir bewahren Ihr verunfalltes/defektes Kraftfahrzeug in videoüberwachten Parkhöfen sicher auf.',
      iconName: 'Lock',
    }
  ],
  es: [
    {
      id: 'broken-down',
      title: 'Remolque de vehículos averiados',
      description: 'Si su vehículo no arranca o tiene averías, la grúa lo traslada al taller o a la dirección seleccionada.',
      iconName: 'Wrench',
      badge: 'Más popular',
    },
    {
      id: 'accident-transport',
      title: 'Transporte de coches accidentados',
      description: 'Recogemos y trasladamos vehículos dañados por colisiones viales con extrema delicadeza hacia compañías de seguros o talleres.',
      iconName: 'ShieldAlert',
      badge: 'Urgente 24/7',
    },
    {
      id: 'roadside-assistance',
      title: 'Auxilio rápido en carretera',
      description: 'Soluciones inmediatas en ruta para su total tranquilidad:',
      subServices: [
        'Cambio de neumático pinchado en tiempo récord',
        'Arrancar batería descargada con pinzas profesionales',
        'Suministro de combustible de emergencia',
        'Pequeñas reparaciones mecánicas mecánicas in situ'
      ],
      iconName: 'Zap',
      badge: 'Muy rápido',
    },
    {
      id: 'luxury-cars',
      title: 'Traslado de vehículos nuevos o de alta gama',
      description: 'Grúas equipadas con plataformas de nivel plano y amarres de alta gama para deportivos y clásicos sin un solo rasguño.',
      iconName: 'Sparkles',
      badge: 'Premium',
    },
    {
      id: 'other-vehicles',
      title: 'Motos, quads y vehículos comerciales ligeros',
      description: 'Transportamos otros medios con total confianza y anclajes seguros:',
      subServices: [
        'Motos y scooters de cualquier cilindrada',
        'ATVs y Quads',
        'Motos de agua y embarcaciones ligeras',
        'Furgonetas y vehículos comerciales'
      ],
      iconName: 'Truck',
    },
    {
      id: 'heavy-recovery',
      title: 'Rescate de vehículos encallados',
      description: 'Si su coche ha caído por zanjas, lodo, nieve o terrenos de díficil acceso viales, usamos cabrestantes industriales.',
      iconName: 'Compass',
      badge: 'Equipo Especial',
    },
    {
      id: 'long-distance',
      title: 'Traslado de vehículos a larga distancia',
      description: 'Servicio de grúa interurbano y de cruce de fronteras (Grecia, Kosovo, Montenegro, etc.) con papeles aduaneros listos.',
      iconName: 'Globe',
    },
    {
      id: 'service-24x7',
      title: 'Servicio permanente de grúa 24/7',
      description: 'Sin importar festivos ni horas intempestivas de madrugada, siempre tenemos operadores activos para salir a su ruta.',
      iconName: 'Clock',
      badge: 'Sin pausas',
    },
    {
      id: 'secure-parking',
      title: 'Custodia y estacionamiento de seguridad',
      description: 'Aparcamiento cerrado y vigilante por cámaras 24/7 para el resguardo de vehículos siniestrados.',
      iconName: 'Lock',
    }
  ],
  ro: [
    {
      id: 'broken-down',
      title: 'Tractare mașini defecte',
      description: 'Când automobilul are avarii mecanice sau nu mai pornește, platforma o transportă până la vulcanizare, service auto sau adresa dorită.',
      iconName: 'Wrench',
      badge: 'Cel mai popular',
    },
    {
      id: 'accident-transport',
      title: 'Tractare auto avariate sau accidentate',
      description: 'Preluare securizată din locurile unor accidente auto, livrare fără efort la companii de asigurare sau service-uri.',
      iconName: 'ShieldAlert',
      badge: 'Urgență 24/7',
    },
    {
      id: 'roadside-assistance',
      title: 'Asistență tehnică rutieră la fața locului',
      description: 'Servicii rutiere de urgență pentru siguranță rutierei tale pe parcursul călătoriilor:',
      subServices: [
        'Schimb rapid anvelopă desumflată sau spartă',
        'Curent pornire baterie descărcată (cabluri speciale)',
        'Alimentare cu benzină/motorină la kilometrul blocat',
        'Mici remedieri electrice sau mecanice pe marginea drumului'
      ],
      iconName: 'Zap',
      badge: 'Rapiditate',
    },
    {
      id: 'luxury-cars',
      title: 'Transport vehicule premium sau retro',
      description: 'Tractare securizată cu bride moi pentru mașini luxoase, sport, decapotabile, clasice sau de colecție fără nicio zgârietură.',
      iconName: 'Sparkles',
      badge: 'Premium',
    },
    {
      id: 'other-vehicles',
      title: 'Tractări motociclete, atv-uri și utilitare',
      description: 'Suntem dotați cu rampe speciale de încărcare pentru vehicule diverse:',
      subServices: [
        'Motociclete, scutere și choppere',
        'Sanie, ATV-uri sau Quad-uri',
        'Jet-skiuri sau bărci motorizate mici',
        'Camionete, dube și autospeciale utile'
      ],
      iconName: 'Truck',
    },
    {
      id: 'heavy-recovery',
      title: 'Recuperare auto din locuri greu accesibile',
      description: 'Dacă mașina a derapat în șanțuri, este blocată în nămol, zăpadă mare, folosim trolii puternice de remorcare.',
      iconName: 'Compass',
      badge: 'Troliu Special',
    },
    {
      id: 'long-distance',
      title: 'Transport auto pe distanțe lungi și granițe',
      description: 'Livrare autoturisme dintr-un județ în altul sau direct în afara granițelor (Grecia, Kosovo, Muntenegru etc.).',
      iconName: 'Globe',
    },
    {
      id: 'service-24x7',
      title: 'Asistență disponibilă 24/7 non-stop',
      description: 'Nu contează dacă ne contactați duminica sau în toiul nopții, dispeceratul nostru este pregătit de drum.',
      iconName: 'Clock',
      badge: 'Non-Stop',
    },
    {
      id: 'secure-parking',
      title: 'Parcare securizată sub supraveghere',
      description: 'Gazduire auto temporară pe termen lung pe parcări dotate non-stop cu camere de luat vederi active.',
      iconName: 'Lock',
    }
  ],
  tr: [
    {
      id: 'broken-down',
      title: 'Arızalı Araç Taşıma',
      description: 'Motor çalışmadığında veya mekanik arıza durumunda, çekicimiz aracınızı dilediğiniz servise veya adrese taşır.',
      iconName: 'Wrench',
      badge: 'En Popüler',
    },
    {
      id: 'accident-transport',
      title: 'Kaza Sonrası Taşıma',
      description: 'Kaza durumunda, hasarlı aracı olay yerinden çekip oto servise, depoya veya sigorta noktasına titizlikle teslim ediyoruz.',
      iconName: 'ShieldAlert',
      badge: '7/24 Acil',
    },
    {
      id: 'roadside-assistance',
      title: 'Yol Yardım (Roadside Assistance)',
      description: 'Yolculuğunuzun güvenliği için yerinde hızlı çözümler:',
      subServices: [
        'Rekor sürede lastik değişimi',
        'Akü takviyesi ve kablo desteği',
        'Yolda kalan araca acil yakıt ikmali',
        'Küçük elektrik veya mekanik onarımlar'
      ],
      iconName: 'Zap',
      badge: 'Hızlı',
    },
    {
      id: 'luxury-cars',
      title: 'Lüks ve Klasik Araç Taşımacılığı',
      description: 'Spor, klasik, lüks veya yeni araçlarınızı sıfır çizik garantisi ve özel koruma sistemleriyle güvenli şekilde taşıyoruz.',
      iconName: 'Sparkles',
      badge: 'Premium',
    },
    {
      id: 'other-vehicles',
      title: 'Motosiklet, ATV ve Ticari Araç Taşıma',
      description: 'Çeşitli araçlar için özel rampa ve aparatlarla donatılmış taşıma hizmeti:',
      subServices: [
        'Motosikletler, scooterlar ve chopperlar',
        'Kar motorları, ATV veya Quadlar',
        'Jet-ski veya küçük motorlu tekneler',
        'Kamyonetler, minibüsler ve hafif ticari araçlar'
      ],
      iconName: 'Truck',
    },
    {
      id: 'heavy-recovery',
      title: 'Zor Alanlardan Araç Kurtarma',
      description: 'Aracınız hendeklere düştüyse, çamura, kara battıysa sanayi tipi güçlü vinçlerimizle kurtarıyoruz.',
      iconName: 'Compass',
      badge: 'Özel Ekipman',
    },
    {
      id: 'long-distance',
      title: 'Şehirlerarası ve Uluslararası Sevk',
      description: 'Aracınızı şehirden şehre veya gümrük belgeleri dahil olarak yurt dışına (Yunanistan, Kosova, Karadağ vb.) güvenle naklediyoruz.',
      iconName: 'Globe',
    },
    {
      id: 'service-24x7',
      title: '7/24 Kesintisiz Çekici Hizmeti',
      description: 'Resmi tatillerde veya gecenin bir yarısında dahi her zaman aktif çekici ekiplerimiz hizmetinizdedir.',
      iconName: 'Clock',
      badge: 'Kesintisiz',
    },
    {
      id: 'secure-parking',
      title: 'Güvenli Araç Muhafazası ve Otopark',
      description: 'Hasarlı veya muhafaza edilmesi gereken araçlar için 24 saat kameralarla izlenen kapalı otopark alanı.',
      iconName: 'Lock',
    }
  ],
  fr: [
    {
      id: 'broken-down',
      title: 'Remorquage de véhicules en panne',
      description: 'Lorsque le véhicule ne démarre pas ou présente un problème mécanique, la dépanneuse le transporte au garage de votre choix.',
      iconName: 'Wrench',
      badge: 'Plus demandé',
    },
    {
      id: 'accident-transport',
      title: 'Transport après accident',
      description: 'En cas d\'accident, nous dégageons le véhicule endommagé de la scène et le livrons avec précaution à l\'adresse indiquée ou à l\'assurance.',
      iconName: 'ShieldAlert',
      badge: 'Urgence 24/7',
    },
    {
      id: 'roadside-assistance',
      title: 'Assistance Routière sur Place',
      description: 'Des solutions rapides directement sur la route pour votre sérénité :',
      subServices: [
        'Changement de pneu crevé en temps record',
        'Démarrage de batterie (boost/câbles d\'urgence)',
        'Livraison de carburant d\'urgence sur place',
        'Petites réparations électriques ou mécaniques'
      ],
      iconName: 'Zap',
      badge: 'Rapidité',
    },
    {
      id: 'luxury-cars',
      title: 'Transport de véhicules de luxe ou rétro',
      description: 'Remorquage ultra-sécurisé pour voitures de sport, de luxe, classiques ou de collection, garanti sans aucune rayure.',
      iconName: 'Sparkles',
      badge: 'Premium',
    },
    {
      id: 'other-vehicles',
      title: 'Motos, ATVs et véhicules utilitaires',
      description: 'Nous disposons de rampes de chargement spécifiques pour différents types de véhicules :',
      subServices: [
        'Motos, scooters et choppers',
        'Motoneiges, ATVs ou Quads',
        'Jet-skis et petits bateaux à moteur',
        'Fourgonnettes, camionnettes et utilitaires'
      ],
      iconName: 'Truck',
    },
    {
      id: 'heavy-recovery',
      title: 'Dépannage en zones difficiles',
      description: 'Si votre voiture a glissé dans un fossé, est bloquée dans la boue ou la neige, nous utilisons nos treuils de remorquage industriels.',
      iconName: 'Compass',
      badge: 'Équipement Spécial',
    },
    {
      id: 'long-distance',
      title: 'Rapatriement longue distance et frontière',
      description: 'Service de transport de ville à ville ou de passage de frontières (Grèce, Kosovo, Monténégro, etc.) avec documents douaniers.',
      iconName: 'Globe',
    },
    {
      id: 'service-24x7',
      title: 'Assistance permanente 24h/24 et 7j/7',
      description: 'Samedis, dimanches ou jours fériés, à toute heure du jour ou de la nuit, nos équipes sont prêtes à intervenir.',
      iconName: 'Clock',
      badge: 'Non-Stop',
    },
    {
      id: 'secure-parking',
      title: 'Gardiennage et parking de sécurité',
      description: 'Parking fermé et sécurisé par caméras de surveillance 24/7 pour l\'entreposage temporaire de véhicules accidentés.',
      iconName: 'Lock',
    }
  ]
};

export function getTranslatedServices(lang: string) {
  return SERVICES_LIST_T[lang] || SERVICES_LIST_T.sq;
}

export function useTranslation() {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('klevi_lang') || 'sq';
  });

  useEffect(() => {
    const handleLanguageChange = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      setLang(customEvent.detail || 'sq');
    };

    window.addEventListener('klevi_language_change', handleLanguageChange);
    return () => {
      window.removeEventListener('klevi_language_change', handleLanguageChange);
    };
  }, []);

  const t = (key: string) => {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.sq;
    return dict[key] || TRANSLATIONS.sq[key] || key;
  };

  const getServices = () => {
    const defaultList = SERVICES_LIST_T[lang] || SERVICES_LIST_T.sq;
    try {
      const saved = localStorage.getItem('klevi_services_custom');
      if (saved) {
        const customData = JSON.parse(saved);
        return defaultList.map((service) => {
          if (customData[service.id]) {
            return {
              ...service,
              ...customData[service.id],
            };
          }
          return service;
        });
      }
    } catch (e) {
      console.error("Error reading custom services:", e);
    }
    return defaultList;
  };

  return { lang, t, getServices };
}
