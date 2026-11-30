// ==========================================================================
// PALO SECO - JAVASCRIPT LOGIC (SHARED data.json + CALENDAR + GITHUB PUBLISH)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // --- CONSTANTS & DEFAULTS ---
    const DEFAULT_GITHUB_CONFIG = {
        owner: 'gmdei',
        repo: 'paloseco',
        branch: 'main',
        path: 'data.json'
    };

    const MONTH_NAMES = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    const DAY_NAMES = [
        'Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'
    ];

    const DEFAULT_SERVICES = [
        { num: '01', title: 'Taller Multidisciplinario', desc: 'Espacio creativo ideal para aprender técnicas avanzadas en diseño textil, pintura, madera y resina con guía profesional.' },
        { num: '02', title: 'Tienda de Insumos', desc: 'Contamos con un amplio catálogo de materiales de alta calidad cuidadosamente seleccionados para crear tus propias obras de arte.' },
        { num: '03', title: 'Restauración Experta', desc: 'Servicio especializado de reparación y renovación profesional que devuelve la vida y el esplendor a tus muebles y piezas de madera.' },
        { num: '04', title: 'Bendición de Puertas', desc: 'Creadores de las exclusivas Bendiciones de Puertas únicas en el mercado; con certificado de derecho de autor y marca registrada.', highlight: true },
        { num: '05', title: 'Tarjetería Personalizada', desc: 'Diseños únicos en papel y papelería fina elaborados a mano para complementar cualquier obsequio o evento especial.' }
    ];

    // Fallback data (used only if data.json cannot be fetched, e.g., opening file:// locally)
    const DEFAULT_SITE_DATA = {
        version: 2,
        siteInfo: {
            heroTitle: 'Artesanías y educación artística elevadas a su mayor expresión',
            heroDesc: 'Combinamos el rescate de piezas en madera con la educación artística y la creación de obras únicas que resaltan la identidad local.'
        },
        contact: {
            whatsappNumber: '18295550199'
        },
        carouselImages: [
            'PHOTO-2026-07-07-13-41-25.jpg',
            'PHOTO-2026-07-07-13-41-28.jpg',
            'PHOTO-2026-07-07-13-41-30.jpg'
        ],
        calendarEvents: [
            {
                id: 'ev-2026-08-08-1',
                date: '2026-08-08',
                title: 'Taller de Pintura Textil',
                tag: 'Diseño Textil',
                time: '10:00 AM - 1:00 PM',
                desc: 'Aprende a plasmar tus diseños artísticos sobre telas utilizando técnicas de fijación y pintura acrílica especializada para tejidos.'
            },
            {
                id: 'ev-2026-08-15-1',
                date: '2026-08-15',
                title: 'Taller Iniciación al Arte con Resina',
                tag: 'Resina',
                time: '2:00 PM - 5:00 PM',
                desc: 'Crea hermosas piezas decorativas y portavasos experimentando con resina epóxica, flores prensadas y pigmentos metálicos.'
            },
            {
                id: 'ev-2026-08-22-1',
                date: '2026-08-22',
                title: 'Restauración de Muebles Rústicos',
                tag: 'Madera',
                time: '9:00 AM - 1:00 PM',
                desc: 'Aprende el proceso básico de lijado, curado de madera, técnicas de pintura a la tiza y encerado tradicional para dar nueva vida a tus muebles.'
            },
            {
                id: 'ev-2026-08-29-1',
                date: '2026-08-29',
                title: 'Exhibición de Bendición de Puertas',
                tag: 'Arte Sacro',
                time: '4:00 PM - 7:00 PM',
                desc: 'Ven a conocer de cerca nuestra exclusiva colección de Bendición de Puertas firmadas, con certificado de derecho de autor.'
            }
        ],
        galleryImages: [
            { src: 'PHOTO-2026-07-07-13-41-25.jpg', alt: 'Restauración de madera Palo Seco', desc: 'Rescate de piezas y muebles antiguos', category: 'madera' },
            { src: 'PHOTO-2026-07-07-13-41-26.jpg', alt: 'Pieza de madera rústica Palo Seco', desc: 'Trabajos detallados y texturas', category: 'madera' },
            { src: 'PHOTO-2026-07-07-13-41-27.jpg', alt: 'Proceso de lijado y acabado', desc: 'Técnicas de barnizado y protección', category: 'madera' },
            { src: 'PHOTO-2026-07-07-13-41-28.jpg', alt: 'Taller de arte en resina', desc: 'Combinación de color y transparencia', category: 'resina' },
            { src: 'PHOTO-2026-07-07-13-41-29.jpg', alt: 'Clase de resina y pintura', desc: 'Alumnos creando piezas personalizadas', category: 'resina' },
            { src: 'PHOTO-2026-07-07-13-41-30.jpg', alt: 'Bendición de puertas de autor', desc: 'Diseño exclusivo y marca registrada', category: 'sacro' },
            { src: 'PHOTO-2026-07-07-13-41-31.jpg', alt: 'Souvenirs denarios y mini bendiciones', desc: 'Artesanía fina de arte sacro', category: 'sacro' },
            { src: 'PHOTO-2026-07-07-13-41-27(1).jpg', alt: 'Artesanía y tarjetería fina', desc: 'Detalles decorados con algodón y papel fino', category: 'sacro' }
        ]
    };

    // SHA-256 of default access code (avoids storing plain-text password in source)
    const DEFAULT_ADMIN_HASH = '5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5';

    // --- SAFE HELPERS ---
    function safeJsonParse(raw, fallback) {
        if (!raw) return fallback;
        try {
            const parsed = JSON.parse(raw);
            return parsed ?? fallback;
        } catch {
            return fallback;
        }
    }

    function cloneData(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function isSafeImageUrl(url) {
        if (typeof url !== 'string') return false;
        const trimmed = url.trim();
        if (!trimmed) return false;
        if (/^(javascript|vbscript|data):/i.test(trimmed)) return false;
        if (/^https?:\/\//i.test(trimmed)) return true;
        // Relative repo image path (disallow traversal or quotes)
        return !trimmed.includes('..') && !/['"<>]/.test(trimmed);
    }

    function pad2(num) {
        return String(num).padStart(2, '0');
    }

    // Location-agnostic calendar date helpers (prefer native Temporal.PlainDate, fallback to integer tuples)
    function parsePlainDate(isoStr) {
        if (typeof isoStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return null;
        if (typeof globalThis.Temporal !== 'undefined' && globalThis.Temporal.PlainDate) {
            try {
                const pd = globalThis.Temporal.PlainDate.from(isoStr);
                return { year: pd.year, month: pd.month, day: pd.day, iso: pd.toString(), dayOfWeek: pd.dayOfWeek % 7 };
            } catch {
                return null;
            }
        }
        const [year, month, day] = isoStr.split('-').map(Number);
        const check = new Date(year, month - 1, day);
        if (check.getFullYear() !== year || check.getMonth() !== month - 1 || check.getDate() !== day) {
            return null;
        }
        return { year, month, day, iso: `${year}-${pad2(month)}-${pad2(day)}`, dayOfWeek: check.getDay() };
    }

    function getTodayPlainDate() {
        if (typeof globalThis.Temporal !== 'undefined' && globalThis.Temporal.Now) {
            const pd = globalThis.Temporal.Now.plainDateISO();
            return { year: pd.year, month: pd.month, day: pd.day, iso: pd.toString(), dayOfWeek: pd.dayOfWeek % 7 };
        }
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1;
        const day = now.getDate();
        return { year, month, day, iso: `${year}-${pad2(month)}-${pad2(day)}`, dayOfWeek: now.getDay() };
    }

    function getMonthMeta(year, monthIndex0) {
        const month1 = monthIndex0 + 1;
        if (typeof globalThis.Temporal !== 'undefined' && globalThis.Temporal.PlainDate) {
            const first = globalThis.Temporal.PlainDate.from({ year, month: month1, day: 1 });
            return {
                firstDayIndex: first.dayOfWeek % 7,
                totalDays: first.daysInMonth
            };
        }
        return {
            firstDayIndex: new Date(year, monthIndex0, 1).getDay(),
            totalDays: new Date(year, monthIndex0 + 1, 0).getDate()
        };
    }

    function formatSpanishDate(isoStr, includeWeekday = true) {
        const parsed = parsePlainDate(isoStr);
        if (!parsed) return isoStr;
        const monthName = MONTH_NAMES[parsed.month - 1];
        if (!includeWeekday) {
            return `${parsed.day} de ${monthName} de ${parsed.year}`;
        }
        return `${DAY_NAMES[parsed.dayOfWeek]}, ${parsed.day} de ${monthName.toLowerCase()} de ${parsed.year}`;
    }

    function generateEventId(dateIso) {
        const rand = Math.random().toString(36).slice(2, 7);
        return `ev-${dateIso}-${Date.now().toString(36)}-${rand}`;
    }

    function normalizeEvents(rawEvents) {
        if (Array.isArray(rawEvents)) {
            return rawEvents
                .filter(ev => ev && typeof ev === 'object' && parsePlainDate(ev.date))
                .map((ev, idx) => ({
                    id: ev.id || `ev-${ev.date}-${idx + 1}`,
                    date: parsePlainDate(ev.date).iso,
                    title: String(ev.title || '').trim(),
                    tag: String(ev.tag || 'Actividad').trim(),
                    time: String(ev.time || '').trim(),
                    desc: String(ev.desc || '').trim()
                }))
                .filter(ev => ev.title);
        }
        // Migrate legacy object format { "2026-7-8": { title, tag, time, desc } } (0-indexed month)
        if (rawEvents && typeof rawEvents === 'object') {
            const migrated = [];
            Object.entries(rawEvents).forEach(([key, ev], idx) => {
                const parts = key.split('-').map(Number);
                if (parts.length !== 3 || parts.some(Number.isNaN)) return;
                const [y, m0, d] = parts;
                const iso = `${y}-${pad2(m0 + 1)}-${pad2(d)}`;
                if (!parsePlainDate(iso) || !ev || !ev.title) return;
                migrated.push({
                    id: `ev-${iso}-${idx + 1}`,
                    date: iso,
                    title: String(ev.title).trim(),
                    tag: String(ev.tag || 'Actividad').trim(),
                    time: String(ev.time || '').trim(),
                    desc: String(ev.desc || '').trim()
                });
            });
            return migrated;
        }
        return [];
    }

    function parseStartMinutes(timeStr) {
        if (typeof timeStr !== 'string') return 9999;
        const m = timeStr.match(/(\d{1,2})(?::(\d{2}))?\s*(a\.?\s*m\.?|p\.?\s*m\.?)?/i);
        if (!m) return 9999;
        let hours = parseInt(m[1], 10);
        const minutes = m[2] ? parseInt(m[2], 10) : 0;
        const period = m[3] ? m[3].replace(/[\s.]/g, '').toLowerCase() : '';
        if (period === 'pm' && hours < 12) hours += 12;
        if (period === 'am' && hours === 12) hours = 0;
        return hours * 60 + minutes;
    }

    function sortEventsChronologically(events) {
        return [...events].sort((a, b) => {
            const dateCmp = a.date.localeCompare(b.date);
            if (dateCmp !== 0) return dateCmp;
            const timeDiff = parseStartMinutes(a.time) - parseStartMinutes(b.time);
            if (timeDiff !== 0) return timeDiff;
            return a.time.localeCompare(b.time);
        });
    }

    function normalizeSiteData(raw) {
        const base = cloneData(DEFAULT_SITE_DATA);
        if (!raw || typeof raw !== 'object') return base;
        return {
            version: 2,
            updatedAt: raw.updatedAt || new Date().toISOString(),
            siteInfo: {
                heroTitle: typeof raw.siteInfo?.heroTitle === 'string' && raw.siteInfo.heroTitle.trim()
                    ? raw.siteInfo.heroTitle.trim()
                    : base.siteInfo.heroTitle,
                heroDesc: typeof raw.siteInfo?.heroDesc === 'string' && raw.siteInfo.heroDesc.trim()
                    ? raw.siteInfo.heroDesc.trim()
                    : base.siteInfo.heroDesc
            },
            contact: {
                whatsappNumber: typeof raw.contact?.whatsappNumber === 'string' && /^\d{10,15}$/.test(raw.contact.whatsappNumber.replace(/\D/g, ''))
                    ? raw.contact.whatsappNumber.replace(/\D/g, '')
                    : base.contact.whatsappNumber
            },
            carouselImages: Array.isArray(raw.carouselImages)
                ? raw.carouselImages.filter(isSafeImageUrl)
                : base.carouselImages,
            calendarEvents: raw.calendarEvents !== undefined
                ? sortEventsChronologically(normalizeEvents(raw.calendarEvents))
                : base.calendarEvents,
            galleryImages: Array.isArray(raw.galleryImages)
                ? raw.galleryImages
                    .filter(img => img && isSafeImageUrl(img.src))
                    .map(img => ({
                        src: img.src.trim(),
                        alt: String(img.alt || 'Obra Palo Seco').trim(),
                        desc: String(img.desc || '').trim(),
                        category: ['madera', 'resina', 'sacro'].includes(img.category) ? img.category : 'madera'
                    }))
                : base.galleryImages
        };
    }

    async function sha256Hex(text) {
        if (globalThis.crypto && globalThis.crypto.subtle && typeof TextEncoder !== 'undefined') {
            const data = new TextEncoder().encode(text);
            const hashBuf = await globalThis.crypto.subtle.digest('SHA-256', data);
            return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
        }
        // Fallback when crypto.subtle is unavailable (e.g. non-localhost HTTP)
        return `plain:${text}`;
    }

    function utf8ToBase64(str) {
        const bytes = new TextEncoder().encode(str);
        return bytesToBase64(bytes);
    }

    function bytesToBase64(bytes) {
        let binary = '';
        const chunkSize = 0x8000;
        for (let i = 0; i < bytes.length; i += chunkSize) {
            const slice = bytes.subarray(i, i + chunkSize);
            binary += String.fromCharCode.apply(null, slice);
        }
        return btoa(binary);
    }

    const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MB raw input cap
    const uploadedPreviewMap = new Map();

    function resolveDisplaySrc(src) {
        return uploadedPreviewMap.get(src) || src;
    }

    function getStoredGithubToken() {
        const inputVal = (document.getElementById('gh-token')?.value || '').trim();
        if (inputVal) return inputVal;
        try {
            const sessionVal = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('ps_gh_token') : '';
            if (sessionVal) return sessionVal;
        } catch { /* ignore */ }
        return localStorage.getItem('ps_gh_token') || '';
    }

    function saveGithubToken(token, remember) {
        try {
            if (typeof sessionStorage !== 'undefined') {
                sessionStorage.setItem('ps_gh_token', token);
            }
        } catch { /* ignore */ }
        if (remember) {
            localStorage.setItem('ps_gh_token', token);
        } else {
            localStorage.removeItem('ps_gh_token');
        }
    }

    function clearStoredGithubToken(clearPersistent = true) {
        try {
            if (typeof sessionStorage !== 'undefined') {
                sessionStorage.removeItem('ps_gh_token');
            }
        } catch { /* ignore */ }
        if (clearPersistent) {
            localStorage.removeItem('ps_gh_token');
        }
    }

    function validateImageFile(file) {
        if (!file) return 'No se seleccionó ningún archivo.';
        if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
            return 'Formato no permitido. Usa JPG, PNG, WebP o GIF.';
        }
        if (file.size > MAX_UPLOAD_BYTES) {
            return 'La foto supera los 15 MB. Selecciona una imagen más liviana.';
        }
        return null;
    }

    async function optimizeImageToBase64(file, maxDimension = 1600) {
        // Keep animated GIFs intact or fallback when canvas/Image aren't available
        if (file.type === 'image/gif' || typeof document === 'undefined' || typeof Image === 'undefined') {
            const buf = await file.arrayBuffer();
            const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : file.type === 'image/gif' ? 'gif' : 'jpg';
            return { base64: bytesToBase64(new Uint8Array(buf)), ext };
        }

        const dataUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(new Error('No se pudo leer la imagen seleccionada.'));
            reader.readAsDataURL(file);
        });

        const img = await new Promise((resolve, reject) => {
            const el = new Image();
            el.onload = () => resolve(el);
            el.onerror = () => reject(new Error('El archivo no es una imagen válida.'));
            el.src = dataUrl;
        });

        let { naturalWidth: w, naturalHeight: h } = img;
        if (w > maxDimension || h > maxDimension) {
            const scale = maxDimension / Math.max(w, h);
            w = Math.round(w * scale);
            h = Math.round(h * scale);
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            const buf = await file.arrayBuffer();
            return { base64: bytesToBase64(new Uint8Array(buf)), ext: 'jpg' };
        }
        ctx.drawImage(img, 0, 0, w, h);

        // Prefer WebP for smaller size; fallback to JPEG if browser lacks WebP canvas encoder
        let outMime = 'image/webp';
        let outExt = 'webp';
        let blob = await new Promise(resolve => canvas.toBlob(resolve, outMime, 0.84));
        if (!blob || blob.type !== 'image/webp') {
            outMime = 'image/jpeg';
            outExt = 'jpg';
            blob = await new Promise(resolve => canvas.toBlob(resolve, outMime, 0.85));
        }

        const buf = await blob.arrayBuffer();
        return { base64: bytesToBase64(new Uint8Array(buf)), ext: outExt };
    }

    function buildUploadPath(prefix, ext) {
        const now = new Date();
        const stamp = `${now.getFullYear()}${pad2(now.getMonth() + 1)}${pad2(now.getDate())}-${pad2(now.getHours())}${pad2(now.getMinutes())}${pad2(now.getSeconds())}`;
        const rand = Math.random().toString(36).slice(2, 6);
        return `uploads/${prefix}-${stamp}-${rand}.${ext}`;
    }

    function showBanner(el, message, type = 'success') {
        if (!el) return;
        el.textContent = message;
        el.className = `status-banner status-banner--${type}`;
        el.classList.remove('hidden');
    }

    function hideBanner(el) {
        if (!el) return;
        el.textContent = '';
        el.classList.add('hidden');
    }

    // --- STATE ---
    let isAdminLoggedIn = localStorage.getItem('ps_admin_logged') === 'true';
    let hasUnpublishedChanges = localStorage.getItem('ps_has_draft') === 'true';
    let siteData = cloneData(DEFAULT_SITE_DATA);

    let administrators = safeJsonParse(localStorage.getItem('ps_administrators'), [
        { email: 'mgregoriomartinez@gmail.com', codeHash: DEFAULT_ADMIN_HASH }
    ]);

    let githubConfig = Object.assign(
        {},
        DEFAULT_GITHUB_CONFIG,
        safeJsonParse(localStorage.getItem('ps_gh_config'), {})
    );

    const today = getTodayPlainDate();
    let activeYear = today.year;
    let activeMonth = today.month - 1; // 0-indexed for UI month array
    let selectedDateIso = null;

    let currentSlideIndex = 0;
    let carouselIntervalId = null;

    // --- SYNC STATE & PERSISTENCE ---
    const adminSyncBadge = document.getElementById('admin-sync-badge');
    const quickDiscardBtn = document.getElementById('quick-discard-btn');

    function updateSyncBadge() {
        if (adminSyncBadge) {
            if (hasUnpublishedChanges) {
                adminSyncBadge.textContent = 'Cambios sin publicar';
                adminSyncBadge.className = 'sync-badge sync-badge--draft';
            } else {
                adminSyncBadge.textContent = 'Publicado';
                adminSyncBadge.className = 'sync-badge sync-badge--saved';
            }
        }
        if (quickDiscardBtn) {
            quickDiscardBtn.classList.toggle('hidden', !hasUnpublishedChanges);
        }
    }

    function markDraftDirty() {
        siteData.updatedAt = new Date().toISOString();
        hasUnpublishedChanges = true;
        localStorage.setItem('ps_draft_data', JSON.stringify(siteData));
        localStorage.setItem('ps_has_draft', 'true');
        updateSyncBadge();
    }

    function clearDraftDirty() {
        hasUnpublishedChanges = false;
        localStorage.removeItem('ps_draft_data');
        localStorage.removeItem('ps_has_draft');
        updateSyncBadge();
    }

    async function loadSiteData({ forceRemote = false } = {}) {
        // Admin with unpublished draft keeps their draft until published or discarded
        if (!forceRemote && isAdminLoggedIn && hasUnpublishedChanges) {
            const draft = safeJsonParse(localStorage.getItem('ps_draft_data'), null);
            if (draft) {
                siteData = normalizeSiteData(draft);
                updateSyncBadge();
                return;
            }
        }

        try {
            if (typeof fetch === 'function') {
                const response = await fetch(`data.json?t=${Date.now()}`, { cache: 'no-store' });
                if (response.ok) {
                    const remoteData = await response.json();
                    siteData = normalizeSiteData(remoteData);
                    if (forceRemote) clearDraftDirty();
                    return;
                }
            }
        } catch {
            // Fall through to embedded defaults (e.g., offline or file://)
        }

        // Legacy migration fallback if old localStorage keys exist and no data.json was fetched
        const legacyEvents = safeJsonParse(localStorage.getItem('ps_calendar_events'), null);
        if (legacyEvents && !forceRemote && isAdminLoggedIn) {
            siteData = normalizeSiteData({
                siteInfo: safeJsonParse(localStorage.getItem('ps_site_info'), DEFAULT_SITE_DATA.siteInfo),
                carouselImages: safeJsonParse(localStorage.getItem('ps_carousel_images'), DEFAULT_SITE_DATA.carouselImages),
                calendarEvents: legacyEvents,
                galleryImages: safeJsonParse(localStorage.getItem('ps_gallery_images'), DEFAULT_SITE_DATA.galleryImages)
            });
            return;
        }

        siteData = cloneData(DEFAULT_SITE_DATA);
    }

    // --- RENDER PUBLIC SECTIONS (SAFE DOM NODES, NO UNTRUSTED innerHTML) ---
    function renderStaticContent() {
        const heroTitleEl = document.getElementById('editable-hero-title');
        const heroDescEl = document.getElementById('editable-hero-desc');
        if (heroTitleEl) heroTitleEl.textContent = siteData.siteInfo.heroTitle;
        if (heroDescEl) heroDescEl.textContent = siteData.siteInfo.heroDesc;

        const servicesContainer = document.getElementById('services-container');
        if (servicesContainer) {
            servicesContainer.replaceChildren();
            DEFAULT_SERVICES.forEach(service => {
                const card = document.createElement('div');
                card.className = service.highlight ? 'service-card highlight-card' : 'service-card';

                const iconWrap = document.createElement('div');
                iconWrap.className = 'service-icon-wrapper';
                const numSpan = document.createElement('span');
                numSpan.className = 'service-num';
                numSpan.textContent = service.num;
                iconWrap.appendChild(numSpan);

                const h3 = document.createElement('h3');
                h3.textContent = service.title;
                const p = document.createElement('p');
                p.textContent = service.desc;

                card.append(iconWrap, h3, p);
                servicesContainer.appendChild(card);
            });
        }
    }

    function renderHeroCarousel() {
        const carouselContainer = document.getElementById('hero-carousel');
        if (!carouselContainer) return;

        carouselContainer.replaceChildren();
        const images = siteData.carouselImages.filter(isSafeImageUrl);

        if (images.length === 0) {
            const fallbackSlide = document.createElement('div');
            fallbackSlide.className = 'hero-slide active';
            fallbackSlide.style.backgroundColor = 'var(--color-bg-alt)';
            carouselContainer.appendChild(fallbackSlide);
            if (carouselIntervalId) clearInterval(carouselIntervalId);
            return;
        }

        images.forEach((imgSrc, index) => {
            const slide = document.createElement('div');
            slide.className = index === 0 ? 'hero-slide active' : 'hero-slide';
            slide.style.backgroundImage = `url("${resolveDisplaySrc(imgSrc)}")`;
            carouselContainer.appendChild(slide);
        });

        currentSlideIndex = 0;
        startCarouselTimer();
    }

    function startCarouselTimer() {
        if (carouselIntervalId) clearInterval(carouselIntervalId);
        if (siteData.carouselImages.length <= 1) return;

        carouselIntervalId = setInterval(() => {
            const slides = document.querySelectorAll('#hero-carousel .hero-slide');
            if (slides.length <= 1) return;

            slides[currentSlideIndex].classList.remove('active');
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            slides[currentSlideIndex].classList.add('active');
        }, 5000);
    }

    function renderGallery() {
        const grid = document.getElementById('gallery-grid');
        if (!grid) return;

        grid.replaceChildren();
        siteData.galleryImages.forEach(img => {
            if (!isSafeImageUrl(img.src)) return;
            const item = document.createElement('div');
            item.className = 'gallery-item';
            item.dataset.category = img.category;

            const imageEl = document.createElement('img');
            imageEl.src = resolveDisplaySrc(img.src);
            imageEl.alt = img.alt;
            imageEl.loading = 'lazy';

            const overlay = document.createElement('div');
            overlay.className = 'gallery-overlay';
            const h4 = document.createElement('h4');
            h4.textContent = img.alt;
            const p = document.createElement('p');
            p.textContent = img.desc;
            overlay.append(h4, p);

            item.append(imageEl, overlay);
            grid.appendChild(item);
        });

        const activeFilter = document.querySelector('.filter-btn.active');
        if (activeFilter) {
            applyGalleryFilter(activeFilter.getAttribute('data-filter'));
        }
    }

    function applyGalleryFilter(filterValue) {
        document.querySelectorAll('.gallery-item').forEach(item => {
            const category = item.dataset.category || item.getAttribute('data-category');
            if (filterValue === 'all' || category === filterValue) {
                item.classList.remove('hidden-item');
            } else {
                item.classList.add('hidden-item');
            }
        });
    }

    // --- MOBILE MENU & SCROLL HIGHLIGHT ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navSectionLinks = document.querySelectorAll('a.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            navToggle.classList.toggle('open', isOpen);
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });
        navSectionLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navMenu.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollTop = window.scrollY ?? window.pageYOffset ?? 0;
        document.querySelectorAll('section[id]').forEach(section => {
            if (scrollTop >= section.offsetTop - 120) {
                current = section.getAttribute('id');
            }
        });
        navSectionLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    });

    // --- INTERACTIVE CALENDAR ---
    const calendarMonthYear = document.getElementById('calendar-month-year');
    const calendarDays = document.getElementById('calendar-days');
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    const calendarTodayBtn = document.getElementById('calendar-today-btn');
    const calendarUpcomingBar = document.getElementById('calendar-upcoming-bar');
    const calendarUpcomingText = document.getElementById('calendar-upcoming-text');
    const calendarJumpUpcomingBtn = document.getElementById('calendar-jump-upcoming');
    const eventDetailsContent = document.getElementById('event-details-content');
    const eventPlaceholder = document.getElementById('event-details-placeholder');
    const eventDetailDateEl = document.getElementById('event-detail-date');
    const eventDayListEl = document.getElementById('event-day-list');

    let upcomingTargetIso = null;

    function getEventsForDate(dateIso) {
        return siteData.calendarEvents.filter(ev => ev.date === dateIso);
    }

    function getEventsInMonth(year, monthIndex0) {
        const prefix = `${year}-${pad2(monthIndex0 + 1)}-`;
        return siteData.calendarEvents.filter(ev => ev.date.startsWith(prefix));
    }

    function updateUpcomingBar() {
        if (!calendarUpcomingBar || !calendarUpcomingText) return;
        const eventsThisMonth = getEventsInMonth(activeYear, activeMonth);

        if (eventsThisMonth.length > 0 || siteData.calendarEvents.length === 0) {
            calendarUpcomingBar.classList.add('hidden');
            upcomingTargetIso = null;
            return;
        }

        const sorted = sortEventsChronologically(siteData.calendarEvents);
        const nextUpcoming = sorted.find(ev => ev.date >= today.iso) || sorted[sorted.length - 1];
        if (!nextUpcoming) {
            calendarUpcomingBar.classList.add('hidden');
            return;
        }

        upcomingTargetIso = nextUpcoming.date;
        const labelPrefix = nextUpcoming.date >= today.iso ? 'Próxima actividad:' : 'Actividad registrada:';
        calendarUpcomingText.textContent = `${labelPrefix} ${formatSpanishDate(nextUpcoming.date, false)}`;
        calendarUpcomingBar.classList.remove('hidden');
    }

    function renderCalendar(year, monthIndex0) {
        if (!calendarDays || !calendarMonthYear) return;
        calendarDays.replaceChildren();
        calendarMonthYear.textContent = `${MONTH_NAMES[monthIndex0]} ${year}`;

        const { firstDayIndex, totalDays } = getMonthMeta(year, monthIndex0);

        for (let i = 0; i < firstDayIndex; i++) {
            const emptyDiv = document.createElement('div');
            emptyDiv.className = 'empty';
            emptyDiv.setAttribute('aria-hidden', 'true');
            calendarDays.appendChild(emptyDiv);
        }

        for (let day = 1; day <= totalDays; day++) {
            const dateIso = `${year}-${pad2(monthIndex0 + 1)}-${pad2(day)}`;
            const dayEvents = getEventsForDate(dateIso);

            const dayBtn = document.createElement('button');
            dayBtn.type = 'button';
            dayBtn.className = 'calendar-day-btn';
            dayBtn.textContent = String(day);
            dayBtn.dataset.date = dateIso;

            const isToday = dateIso === today.iso;
            const isSelected = dateIso === selectedDateIso;

            if (isToday) dayBtn.classList.add('today-day');
            if (dayEvents.length > 0) dayBtn.classList.add('has-event');
            if (dayEvents.length > 1) dayBtn.classList.add('has-multi-events');
            if (isSelected) {
                dayBtn.classList.add('active-day');
                dayBtn.setAttribute('aria-pressed', 'true');
            } else {
                dayBtn.setAttribute('aria-pressed', 'false');
            }

            const eventCountText = dayEvents.length === 0
                ? 'sin actividades'
                : dayEvents.length === 1
                    ? '1 actividad'
                    : `${dayEvents.length} actividades`;
            dayBtn.setAttribute('aria-label', `${formatSpanishDate(dateIso, false)}, ${eventCountText}`);

            dayBtn.addEventListener('click', () => {
                selectedDateIso = dateIso;
                calendarDays.querySelectorAll('.calendar-day-btn').forEach(btn => {
                    const active = btn.dataset.date === dateIso;
                    btn.classList.toggle('active-day', active);
                    btn.setAttribute('aria-pressed', String(active));
                });
                showEventDetails(dateIso);
            });

            calendarDays.appendChild(dayBtn);
        }

        updateUpcomingBar();
    }

    function showEventDetails(dateIso) {
        if (!eventDetailsContent || !eventPlaceholder || !eventDetailDateEl || !eventDayListEl) return;
        const dayEvents = getEventsForDate(dateIso);
        const formattedDate = formatSpanishDate(dateIso, true);

        if (dayEvents.length === 0) {
            eventDetailsContent.classList.add('hidden');
            eventPlaceholder.classList.remove('hidden');
            eventPlaceholder.replaceChildren();
            const p = document.createElement('p');
            p.textContent = `No hay actividades programadas para el ${formattedDate}. Selecciona una fecha marcada con un punto.`;
            eventPlaceholder.appendChild(p);
            return;
        }

        eventPlaceholder.classList.add('hidden');
        eventDetailsContent.classList.remove('hidden');
        eventDetailDateEl.textContent = formattedDate;
        eventDayListEl.replaceChildren();

        const whatsappNumber = siteData.contact.whatsappNumber || '18295550199';

        dayEvents.forEach(ev => {
            const article = document.createElement('article');
            article.className = 'event-day-item';

            const tagSpan = document.createElement('span');
            tagSpan.className = 'event-tag';
            tagSpan.textContent = ev.tag;

            const titleEl = document.createElement('h3');
            titleEl.textContent = ev.title;

            const timeEl = document.createElement('p');
            timeEl.className = 'event-time';
            timeEl.textContent = ev.time;

            const descEl = document.createElement('p');
            descEl.className = 'event-desc';
            descEl.textContent = ev.desc;

            const waLink = document.createElement('a');
            waLink.className = 'btn btn-primary btn-sm';
            waLink.target = '_blank';
            waLink.rel = 'noopener noreferrer';
            waLink.textContent = 'Pedir información por WhatsApp';
            const msg = `Hola, me interesa pedir información sobre "${ev.title}" el ${formatSpanishDate(dateIso, false)} (${ev.time}).`;
            waLink.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;

            article.append(tagSpan, titleEl, timeEl, descEl, waLink);
            eventDayListEl.appendChild(article);
        });
    }

    function resetEventDetails() {
        selectedDateIso = null;
        if (!eventPlaceholder || !eventDetailsContent) return;
        eventDetailsContent.classList.add('hidden');
        eventPlaceholder.classList.remove('hidden');
        eventPlaceholder.replaceChildren();
        const p = document.createElement('p');
        p.textContent = 'Selecciona un día del calendario con evento (marcado con un punto) para ver la información de la actividad.';
        eventPlaceholder.appendChild(p);
    }

    function jumpCalendarToDate(dateIso, selectDay = true) {
        const parsed = parsePlainDate(dateIso);
        if (!parsed) return;
        activeYear = parsed.year;
        activeMonth = parsed.month - 1;
        selectedDateIso = selectDay ? parsed.iso : null;
        renderCalendar(activeYear, activeMonth);
        if (selectDay) {
            showEventDetails(parsed.iso);
        } else {
            resetEventDetails();
        }
    }

    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', () => {
            activeMonth--;
            if (activeMonth < 0) { activeMonth = 11; activeYear--; }
            resetEventDetails();
            renderCalendar(activeYear, activeMonth);
        });
    }

    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', () => {
            activeMonth++;
            if (activeMonth > 11) { activeMonth = 0; activeYear++; }
            resetEventDetails();
            renderCalendar(activeYear, activeMonth);
        });
    }

    if (calendarTodayBtn) {
        calendarTodayBtn.addEventListener('click', () => {
            const hasTodayEvents = getEventsForDate(today.iso).length > 0;
            jumpCalendarToDate(today.iso, hasTodayEvents);
        });
    }

    if (calendarJumpUpcomingBtn) {
        calendarJumpUpcomingBtn.addEventListener('click', () => {
            if (upcomingTargetIso) {
                jumpCalendarToDate(upcomingTargetIso, true);
            }
        });
    }

    // --- DIALOG HELPERS (NATIVE <dialog> WITH BACKDROP DISMISS) ---
    function openDialog(dialogEl) {
        if (!dialogEl) return;
        if (typeof dialogEl.showModal === 'function') {
            if (!dialogEl.open) dialogEl.showModal();
        } else {
            dialogEl.setAttribute('open', '');
        }
    }

    function closeDialog(dialogEl) {
        if (!dialogEl) return;
        if (typeof dialogEl.close === 'function') {
            if (dialogEl.open) dialogEl.close();
        } else {
            dialogEl.removeAttribute('open');
        }
    }

    function enableBackdropClose(dialogEl, onClose) {
        if (!dialogEl) return;
        dialogEl.addEventListener('click', (e) => {
            if (e.target === dialogEl) {
                closeDialog(dialogEl);
                if (onClose) onClose();
            }
        });
    }

    // --- AUTHENTICATION & ADMIN PANEL ---
    const adminNavBtn = document.getElementById('admin-nav-btn');
    const authModal = document.getElementById('auth-modal');
    const authCloseBtn = document.getElementById('auth-close-btn');
    const adminLoginForm = document.getElementById('admin-login-form');
    const simEmailInput = document.getElementById('sim-email');
    const simCodeInput = document.getElementById('sim-code');
    const authErrorMsg = document.getElementById('auth-error-msg');

    const adminPanelModal = document.getElementById('admin-panel-modal');
    const adminCloseBtn = document.getElementById('admin-close-btn');
    const adminLogoutBtn = document.getElementById('admin-logout-btn');
    const quickPublishBtn = document.getElementById('quick-publish-btn');

    enableBackdropClose(authModal, () => {
        if (authErrorMsg) authErrorMsg.classList.add('hidden');
    });
    enableBackdropClose(adminPanelModal);

    if (isAdminLoggedIn && adminNavBtn) {
        adminNavBtn.classList.add('active');
    }

    if (adminNavBtn) {
        adminNavBtn.addEventListener('click', () => {
            if (isAdminLoggedIn) {
                openAdminPanel();
            } else {
                if (authErrorMsg) authErrorMsg.classList.add('hidden');
                openDialog(authModal);
            }
        });
    }

    if (authCloseBtn) {
        authCloseBtn.addEventListener('click', () => {
            closeDialog(authModal);
            if (authErrorMsg) authErrorMsg.classList.add('hidden');
        });
    }

    async function verifyAndLogin(email, code) {
        const inputHash = await sha256Hex(code);
        const normalizedEmail = email.trim().toLowerCase();

        const admin = administrators.find(a => {
            if (a.email.toLowerCase() !== normalizedEmail) return false;
            if (a.codeHash) {
                if (a.codeHash === inputHash) return true;
                // Allow default code if crypto.subtle was unavailable on plain HTTP
                if (inputHash === 'plain:12345' && a.codeHash === DEFAULT_ADMIN_HASH) return true;
                return false;
            }
            return a.code === code;
        });

        if (admin) {
            isAdminLoggedIn = true;
            localStorage.setItem('ps_admin_logged', 'true');
            localStorage.setItem('ps_admin_email', normalizedEmail);

            closeDialog(authModal);
            if (authErrorMsg) authErrorMsg.classList.add('hidden');
            if (simCodeInput) simCodeInput.value = '';
            if (adminNavBtn) adminNavBtn.classList.add('active');
            openAdminPanel();
        } else if (authErrorMsg) {
            authErrorMsg.textContent = 'Credenciales incorrectas o acceso no autorizado.';
            authErrorMsg.classList.remove('hidden');
        }
    }

    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            verifyAndLogin(simEmailInput.value, simCodeInput.value.trim());
        });
    }

    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener('click', () => {
            isAdminLoggedIn = false;
            localStorage.removeItem('ps_admin_logged');
            localStorage.removeItem('ps_admin_email');
            clearStoredGithubToken(false); // Clear session token on logout
            closeDialog(adminPanelModal);
            if (adminNavBtn) adminNavBtn.classList.remove('active');
        });
    }

    if (adminCloseBtn) {
        adminCloseBtn.addEventListener('click', () => closeDialog(adminPanelModal));
    }

    // --- ADMIN TABS ---
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    function activateAdminTab(tabId) {
        tabButtons.forEach(btn => {
            const isTarget = btn.getAttribute('data-tab') === tabId;
            btn.classList.toggle('active', isTarget);
            btn.setAttribute('aria-selected', String(isTarget));
        });
        tabPanes.forEach(pane => {
            pane.classList.toggle('active', pane.id === tabId);
        });
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => activateAdminTab(btn.getAttribute('data-tab')));
    });

    function openAdminPanel() {
        const loggedEmail = localStorage.getItem('ps_admin_email') || 'Administrador';
        const emailEl = document.getElementById('admin-logged-email');
        if (emailEl) emailEl.textContent = loggedEmail;

        const heroTitleInput = document.getElementById('edit-hero-title');
        const heroDescInput = document.getElementById('edit-hero-desc');
        const waInput = document.getElementById('edit-whatsapp-number');
        if (heroTitleInput) heroTitleInput.value = siteData.siteInfo.heroTitle;
        if (heroDescInput) heroDescInput.value = siteData.siteInfo.heroDesc;
        if (waInput) waInput.value = siteData.contact.whatsappNumber;

        // Populate GitHub form fields
        const ghOwner = document.getElementById('gh-owner');
        const ghRepo = document.getElementById('gh-repo');
        const ghBranch = document.getElementById('gh-branch');
        const ghToken = document.getElementById('gh-token');
        const ghRemember = document.getElementById('gh-remember-token');
        const ghRepoSummary = document.getElementById('gh-repo-summary');
        if (ghOwner) ghOwner.value = githubConfig.owner;
        if (ghRepo) ghRepo.value = githubConfig.repo;
        if (ghBranch) ghBranch.value = githubConfig.branch;
        if (ghToken) ghToken.value = getStoredGithubToken();
        if (ghRemember) ghRemember.checked = Boolean(localStorage.getItem('ps_gh_token'));
        if (ghRepoSummary) ghRepoSummary.textContent = `${githubConfig.owner}/${githubConfig.repo} (${githubConfig.branch})`;

        updateSyncBadge();
        renderAdminEventsList();
        renderAdminImagesList();
        renderAdminCarouselList();
        renderAdminUsersList();
        openDialog(adminPanelModal);
    }

    // --- ADMIN TAB 1: CALENDAR EVENTS (ADD, EDIT, DELETE, MULTI-PER-DAY) ---
    const eventForm = document.getElementById('event-form');
    const eventFormHeading = document.getElementById('event-form-heading');
    const editingEventIdInput = document.getElementById('editing-event-id');
    const eventDateInput = document.getElementById('new-event-date');
    const eventTitleInput = document.getElementById('new-event-title');
    const eventTagInput = document.getElementById('new-event-tag');
    const eventTimeInput = document.getElementById('new-event-time');
    const eventDescInput = document.getElementById('new-event-desc');
    const addEventBtn = document.getElementById('add-event-btn');
    const cancelEditEventBtn = document.getElementById('cancel-edit-event-btn');
    const eventFormFeedback = document.getElementById('event-form-feedback');

    function resetEventForm() {
        if (editingEventIdInput) editingEventIdInput.value = '';
        if (eventForm) eventForm.reset();
        if (eventFormHeading) eventFormHeading.textContent = 'Agregar Nueva Actividad';
        if (addEventBtn) addEventBtn.textContent = 'Agregar Evento';
        if (cancelEditEventBtn) cancelEditEventBtn.classList.add('hidden');
    }

    function startEditEvent(ev) {
        if (!editingEventIdInput) return;
        editingEventIdInput.value = ev.id;
        eventDateInput.value = ev.date;
        eventTitleInput.value = ev.title;
        eventTagInput.value = ev.tag;
        eventTimeInput.value = ev.time;
        eventDescInput.value = ev.desc;
        if (eventFormHeading) eventFormHeading.textContent = 'Editar Actividad';
        if (addEventBtn) addEventBtn.textContent = 'Guardar Cambios';
        if (cancelEditEventBtn) cancelEditEventBtn.classList.remove('hidden');
        hideBanner(eventFormFeedback);
        eventTitleInput.focus();
    }

    if (cancelEditEventBtn) {
        cancelEditEventBtn.addEventListener('click', () => {
            resetEventForm();
            hideBanner(eventFormFeedback);
        });
    }

    function renderAdminEventsList() {
        const container = document.getElementById('admin-events-list');
        if (!container) return;

        container.replaceChildren();
        const sorted = sortEventsChronologically(siteData.calendarEvents);

        if (sorted.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'admin-empty-state';
            empty.textContent = 'No hay actividades registradas en el calendario.';
            container.appendChild(empty);
            return;
        }

        sorted.forEach(ev => {
            const row = document.createElement('div');
            row.className = 'admin-list-item';

            const info = document.createElement('div');
            info.className = 'admin-list-item-info';

            const strong = document.createElement('strong');
            strong.textContent = ev.title;

            const meta = document.createElement('span');
            meta.textContent = `${formatSpanishDate(ev.date, false)} · ${ev.time} (${ev.tag})`;

            info.append(strong, meta);

            const actions = document.createElement('div');
            actions.className = 'admin-item-actions';

            const editBtn = document.createElement('button');
            editBtn.type = 'button';
            editBtn.className = 'btn-edit';
            editBtn.textContent = 'Editar';
            editBtn.setAttribute('aria-label', `Editar ${ev.title}`);
            editBtn.addEventListener('click', () => startEditEvent(ev));

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'btn-delete';
            delBtn.textContent = 'Borrar';
            delBtn.setAttribute('aria-label', `Borrar ${ev.title}`);
            delBtn.addEventListener('click', () => {
                const deletedDate = ev.date;
                siteData.calendarEvents = siteData.calendarEvents.filter(item => item.id !== ev.id);
                if (editingEventIdInput && editingEventIdInput.value === ev.id) {
                    resetEventForm();
                }
                markDraftDirty();
                renderAdminEventsList();
                renderCalendar(activeYear, activeMonth);
                if (selectedDateIso === deletedDate) {
                    showEventDetails(deletedDate);
                }
                showBanner(eventFormFeedback, 'Actividad eliminada. Pulsa "Publicar en GitHub" para actualizar a todos los usuarios.', 'info');
            });

            actions.append(editBtn, delBtn);
            row.append(info, actions);
            container.appendChild(row);
        });
    }

    if (eventForm) {
        eventForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const rawDate = eventDateInput.value.trim();
            const parsedDate = parsePlainDate(rawDate);
            const title = eventTitleInput.value.trim();
            const tag = eventTagInput.value.trim();
            const time = eventTimeInput.value.trim();
            const desc = eventDescInput.value.trim();

            if (!parsedDate || !title || !tag || !time || !desc) {
                showBanner(eventFormFeedback, 'Por favor completa una fecha válida y todos los campos de la actividad.', 'error');
                return;
            }

            const editingId = editingEventIdInput ? editingEventIdInput.value : '';
            if (editingId) {
                const target = siteData.calendarEvents.find(ev => ev.id === editingId);
                if (target) {
                    target.date = parsedDate.iso;
                    target.title = title;
                    target.tag = tag;
                    target.time = time;
                    target.desc = desc;
                }
            } else {
                siteData.calendarEvents.push({
                    id: generateEventId(parsedDate.iso),
                    date: parsedDate.iso,
                    title,
                    tag,
                    time,
                    desc
                });
            }

            siteData.calendarEvents = sortEventsChronologically(siteData.calendarEvents);
            markDraftDirty();
            resetEventForm();
            renderAdminEventsList();
            jumpCalendarToDate(parsedDate.iso, true);

            const actionMsg = editingId ? 'Actividad actualizada' : 'Actividad agregada';
            showBanner(
                eventFormFeedback,
                `${actionMsg} para el ${formatSpanishDate(parsedDate.iso, false)}. Pulsa "Publicar en GitHub" para que todos los usuarios la vean.`,
                'success'
            );
        });
    }

    // --- ADMIN TAB 2: GENERAL INFO ---
    const infoForm = document.getElementById('info-form');
    const infoFormFeedback = document.getElementById('info-form-feedback');

    if (infoForm) {
        infoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const heroTitle = document.getElementById('edit-hero-title').value.trim();
            const heroDesc = document.getElementById('edit-hero-desc').value.trim();
            const waRaw = document.getElementById('edit-whatsapp-number').value.replace(/\D/g, '');

            if (!heroTitle || !heroDesc) {
                showBanner(infoFormFeedback, 'El título y la descripción son obligatorios.', 'error');
                return;
            }
            if (waRaw && (waRaw.length < 10 || waRaw.length > 15)) {
                showBanner(infoFormFeedback, 'El número de WhatsApp debe tener entre 10 y 15 dígitos (incluyendo código de país).', 'error');
                return;
            }

            siteData.siteInfo.heroTitle = heroTitle;
            siteData.siteInfo.heroDesc = heroDesc;
            if (waRaw) siteData.contact.whatsappNumber = waRaw;

            markDraftDirty();
            renderStaticContent();
            if (selectedDateIso) showEventDetails(selectedDateIso);
            showBanner(infoFormFeedback, 'Información actualizada localmente. Pulsa "Publicar en GitHub" para hacerla pública.', 'success');
        });
    }

    // --- ADMIN-ONLY IMAGE UPLOAD TO GITHUB ---
    function wireUploadPreview(fileInputId, previewWrapId, previewImgId, clearBtnId, feedbackEl) {
        const fileInput = document.getElementById(fileInputId);
        const previewWrap = document.getElementById(previewWrapId);
        const previewImg = document.getElementById(previewImgId);
        const clearBtn = document.getElementById(clearBtnId);
        let currentObjectUrl = null;

        function clearSelection() {
            if (fileInput) fileInput.value = '';
            if (currentObjectUrl) {
                URL.revokeObjectURL(currentObjectUrl);
                currentObjectUrl = null;
            }
            if (previewImg) previewImg.src = '';
            if (previewWrap) previewWrap.classList.add('hidden');
        }

        if (fileInput) {
            fileInput.addEventListener('change', () => {
                const file = fileInput.files && fileInput.files[0];
                if (!file) {
                    clearSelection();
                    return;
                }
                const validationErr = validateImageFile(file);
                if (validationErr) {
                    clearSelection();
                    showBanner(feedbackEl, validationErr, 'error');
                    return;
                }
                hideBanner(feedbackEl);
                if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
                currentObjectUrl = URL.createObjectURL(file);
                if (previewImg) previewImg.src = currentObjectUrl;
                if (previewWrap) previewWrap.classList.remove('hidden');
            });
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', clearSelection);
        }

        return { clearSelection };
    }

    async function uploadAdminImageToGitHub(file, prefix) {
        if (!isAdminLoggedIn) {
            throw new Error('Acceso denegado: solo el administrador autenticado puede subir fotos.');
        }

        const validationErr = validateImageFile(file);
        if (validationErr) {
            throw new Error(validationErr);
        }

        const owner = (document.getElementById('gh-owner')?.value || githubConfig.owner).trim();
        const repo = (document.getElementById('gh-repo')?.value || githubConfig.repo).trim();
        const branch = (document.getElementById('gh-branch')?.value || githubConfig.branch).trim();
        const token = getStoredGithubToken();

        if (!token) {
            const err = new Error('Primero configura tu GitHub Personal Access Token en la pestaña "Publicar (GitHub)" para subir fotos desde tu dispositivo.');
            err.code = 'MISSING_TOKEN';
            throw err;
        }

        const remember = Boolean(document.getElementById('gh-remember-token')?.checked);
        saveGithubToken(token, remember);

        const { base64, ext } = await optimizeImageToBase64(file, 1600);
        const repoPath = buildUploadPath(prefix, ext);
        const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${repoPath}`;

        const putRes = await fetch(apiUrl, {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/vnd.github+json',
                'X-GitHub-Api-Version': '2022-11-28',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: `Subir foto desde panel administrativo Palo Seco (${repoPath})`,
                content: base64,
                branch
            })
        });

        if (!putRes.ok) {
            const errBody = await putRes.json().catch(() => ({}));
            const detail = errBody.message ? ` (HTTP ${putRes.status}: ${errBody.message})` : ` (HTTP ${putRes.status})`;
            if (putRes.status === 401) {
                throw new Error(`Token rechazado por GitHub${detail}. Revisa que copiaste el código completo (empieza por github_pat_ o ghp_).`);
            }
            if (putRes.status === 403) {
                throw new Error(`Tu token no tiene permiso de escritura en ${owner}/${repo}${detail}. En GitHub selecciona "Only select repositories → ${repo}" y en Repository permissions activa "Contents: Read and write".`);
            }
            throw new Error(`Error al subir la foto a GitHub${detail}.`);
        }

        // Keep an instant local preview until GitHub Pages finishes rebuilding
        const previewUrl = URL.createObjectURL(file);
        uploadedPreviewMap.set(repoPath, previewUrl);
        return repoPath;
    }

    // --- ADMIN TAB 3: GALLERY ---
    const galleryForm = document.getElementById('gallery-form');
    const galleryFormFeedback = document.getElementById('gallery-form-feedback');
    const addImgBtn = document.getElementById('add-img-btn');
    const galleryUploadPreview = wireUploadPreview(
        'new-img-file',
        'new-img-preview-wrap',
        'new-img-preview',
        'clear-img-file-btn',
        galleryFormFeedback
    );

    function renderAdminImagesList() {
        const container = document.getElementById('admin-images-list');
        if (!container) return;

        container.replaceChildren();
        if (siteData.galleryImages.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'admin-empty-state';
            empty.textContent = 'No hay imágenes en el catálogo.';
            container.appendChild(empty);
            return;
        }

        siteData.galleryImages.forEach((img, index) => {
            const row = document.createElement('div');
            row.className = 'admin-list-item';

            const info = document.createElement('div');
            info.className = 'admin-list-item-info';
            const strong = document.createElement('strong');
            strong.textContent = img.alt;
            const span = document.createElement('span');
            span.textContent = `Categoría: ${img.category}`;
            info.append(strong, span);

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'btn-delete';
            delBtn.textContent = 'Quitar';
            delBtn.setAttribute('aria-label', `Quitar ${img.alt} del catálogo`);
            delBtn.addEventListener('click', () => {
                siteData.galleryImages.splice(index, 1);
                markDraftDirty();
                renderAdminImagesList();
                renderGallery();
            });

            row.append(info, delBtn);
            container.appendChild(row);
        });
    }

    if (galleryForm) {
        galleryForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const fileInput = document.getElementById('new-img-file');
            const selectedFile = fileInput && fileInput.files && fileInput.files[0];
            let src = document.getElementById('new-img-url').value.trim();
            const alt = document.getElementById('new-img-alt').value.trim();
            const desc = document.getElementById('new-img-desc').value.trim();
            const category = document.getElementById('new-img-cat').value;

            if (!alt || !desc) {
                showBanner(galleryFormFeedback, 'Completa el título y la descripción breve.', 'error');
                return;
            }

            if (!selectedFile && !isSafeImageUrl(src)) {
                showBanner(galleryFormFeedback, 'Selecciona una foto de tu dispositivo o ingresa una URL/archivo válido.', 'error');
                return;
            }

            if (selectedFile) {
                if (addImgBtn) addImgBtn.disabled = true;
                showBanner(galleryFormFeedback, 'Optimizando y subiendo foto al repositorio en GitHub...', 'info');
                try {
                    src = await uploadAdminImageToGitHub(selectedFile, 'catalogo');
                } catch (err) {
                    showBanner(galleryFormFeedback, err.message, 'error');
                    if (err.code === 'MISSING_TOKEN') {
                        activateAdminTab('tab-publicar');
                        showBanner(githubPublishStatus, err.message, 'info');
                    }
                    if (addImgBtn) addImgBtn.disabled = false;
                    return;
                }
            }

            siteData.galleryImages.push({ src, alt, desc, category });
            markDraftDirty();
            galleryForm.reset();
            galleryUploadPreview.clearSelection();
            renderAdminImagesList();
            renderGallery();

            if (selectedFile) {
                const published = await publishDataToGitHub({ silentTabSwitch: true });
                if (addImgBtn) addImgBtn.disabled = false;
                if (published) {
                    showBanner(galleryFormFeedback, '¡Foto subida y publicada en el catálogo! Todos los usuarios la verán en 1–2 minutos.', 'success');
                } else {
                    showBanner(galleryFormFeedback, 'Foto subida al repositorio, pero faltó actualizar data.json. Pulsa "Publicar en GitHub".', 'info');
                }
            } else {
                showBanner(galleryFormFeedback, 'Imagen agregada al catálogo. Pulsa "Publicar en GitHub" para hacerla visible a todos.', 'success');
            }
        });
    }

    // --- ADMIN TAB 4: CAROUSEL ---
    const carouselForm = document.getElementById('carousel-form');
    const carouselFormFeedback = document.getElementById('carousel-form-feedback');
    const addCarouselBtn = document.getElementById('add-carousel-btn');
    const carouselUploadPreview = wireUploadPreview(
        'new-carousel-file',
        'new-carousel-preview-wrap',
        'new-carousel-preview',
        'clear-carousel-file-btn',
        carouselFormFeedback
    );

    function renderAdminCarouselList() {
        const container = document.getElementById('admin-carousel-list');
        if (!container) return;

        container.replaceChildren();
        if (siteData.carouselImages.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'admin-empty-state';
            empty.textContent = 'No hay imágenes en el carrusel.';
            container.appendChild(empty);
            return;
        }

        siteData.carouselImages.forEach((img, index) => {
            const row = document.createElement('div');
            row.className = 'admin-list-item';

            const info = document.createElement('div');
            info.className = 'admin-list-item-info';
            const strong = document.createElement('strong');
            strong.textContent = `Imagen ${index + 1}`;
            const span = document.createElement('span');
            span.className = 'admin-url-text';
            span.textContent = img;
            info.append(strong, span);

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'btn-delete';
            delBtn.textContent = 'Quitar';
            delBtn.setAttribute('aria-label', `Quitar imagen ${index + 1} del carrusel`);
            delBtn.addEventListener('click', () => {
                siteData.carouselImages.splice(index, 1);
                markDraftDirty();
                renderAdminCarouselList();
                renderHeroCarousel();
            });

            row.append(info, delBtn);
            container.appendChild(row);
        });
    }

    if (carouselForm) {
        carouselForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const fileInput = document.getElementById('new-carousel-file');
            const selectedFile = fileInput && fileInput.files && fileInput.files[0];
            let src = document.getElementById('new-carousel-url').value.trim();

            if (!selectedFile && !isSafeImageUrl(src)) {
                showBanner(carouselFormFeedback, 'Selecciona una foto de tu dispositivo o ingresa una URL/archivo válido.', 'error');
                return;
            }

            if (selectedFile) {
                if (addCarouselBtn) addCarouselBtn.disabled = true;
                showBanner(carouselFormFeedback, 'Optimizando y subiendo foto al carrusel en GitHub...', 'info');
                try {
                    src = await uploadAdminImageToGitHub(selectedFile, 'carrusel');
                } catch (err) {
                    showBanner(carouselFormFeedback, err.message, 'error');
                    if (err.code === 'MISSING_TOKEN') {
                        activateAdminTab('tab-publicar');
                        showBanner(githubPublishStatus, err.message, 'info');
                    }
                    if (addCarouselBtn) addCarouselBtn.disabled = false;
                    return;
                }
            }

            siteData.carouselImages.push(src);
            markDraftDirty();
            carouselForm.reset();
            carouselUploadPreview.clearSelection();
            renderAdminCarouselList();
            renderHeroCarousel();

            if (selectedFile) {
                const published = await publishDataToGitHub({ silentTabSwitch: true });
                if (addCarouselBtn) addCarouselBtn.disabled = false;
                if (published) {
                    showBanner(carouselFormFeedback, '¡Foto subida y publicada en el carrusel! Todos los usuarios la verán en 1–2 minutos.', 'success');
                } else {
                    showBanner(carouselFormFeedback, 'Foto subida al repositorio, pero faltó actualizar data.json. Pulsa "Publicar en GitHub".', 'info');
                }
            } else {
                showBanner(carouselFormFeedback, 'Imagen agregada al carrusel. Pulsa "Publicar en GitHub" para hacerla visible a todos.', 'success');
            }
        });
    }

    // --- ADMIN TAB 5: PUBLISH TO GITHUB (SHARED data.json FOR ALL USERS) ---
    const githubPublishForm = document.getElementById('github-publish-form');
    const githubPublishStatus = document.getElementById('github-publish-status');
    const publishGithubBtn = document.getElementById('publish-github-btn');
    const downloadDataBtn = document.getElementById('download-data-btn');
    const reloadLiveDataBtn = document.getElementById('reload-live-data-btn');
    const clearGhTokenBtn = document.getElementById('clear-gh-token-btn');

    async function publishDataToGitHub({ silentTabSwitch = false } = {}) {
        if (!isAdminLoggedIn) {
            return false;
        }

        const owner = (document.getElementById('gh-owner')?.value || githubConfig.owner).trim();
        const repo = (document.getElementById('gh-repo')?.value || githubConfig.repo).trim();
        const branch = (document.getElementById('gh-branch')?.value || githubConfig.branch).trim();
        const token = getStoredGithubToken();
        const remember = Boolean(document.getElementById('gh-remember-token')?.checked);

        githubConfig = { owner, repo, branch, path: 'data.json' };
        localStorage.setItem('ps_gh_config', JSON.stringify(githubConfig));

        if (!owner || !repo || !branch) {
            if (!silentTabSwitch) activateAdminTab('tab-publicar');
            showBanner(githubPublishStatus, 'Completa el usuario, repositorio y rama de GitHub.', 'error');
            return false;
        }

        if (!token) {
            activateAdminTab('tab-publicar');
            showBanner(
                githubPublishStatus,
                'Ingresa tu GitHub Personal Access Token (con permiso Contents: Read & write) para publicar cambios para todos los usuarios.',
                'info'
            );
            document.getElementById('gh-token')?.focus();
            return false;
        }

        saveGithubToken(token, remember);
        if (!silentTabSwitch) activateAdminTab('tab-publicar');

        if (publishGithubBtn) publishGithubBtn.disabled = true;
        if (quickPublishBtn) quickPublishBtn.disabled = true;
        showBanner(githubPublishStatus, 'Publicando data.json en GitHub...', 'info');

        const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${githubConfig.path}`;
        const headers = {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28'
        };

        try {
            // 1. Fetch current SHA (if file exists)
            let sha;
            const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
            if (getRes.ok) {
                const existing = await getRes.json();
                sha = existing.sha;
            } else if (getRes.status !== 404) {
                const errBody = await getRes.json().catch(() => ({}));
                throw new Error(errBody.message || `Error HTTP ${getRes.status} al leer el repositorio`);
            }

            // 2. Commit updated data.json
            siteData.updatedAt = new Date().toISOString();
            const jsonText = JSON.stringify(siteData, null, 2) + '\n';
            const body = {
                message: 'Actualizar calendario y contenido desde panel Palo Seco',
                content: utf8ToBase64(jsonText),
                branch
            };
            if (sha) body.sha = sha;

            const putRes = await fetch(apiUrl, {
                method: 'PUT',
                headers: { ...headers, 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });

            if (!putRes.ok) {
                const errBody = await putRes.json().catch(() => ({}));
                const detail = errBody.message ? ` (HTTP ${putRes.status}: ${errBody.message})` : ` (HTTP ${putRes.status})`;
                if (putRes.status === 401) {
                    throw new Error(`Token rechazado por GitHub${detail}. Revisa que copiaste el código completo (empieza por github_pat_ o ghp_).`);
                }
                if (putRes.status === 403) {
                    throw new Error(`Tu token no tiene permiso de escritura en ${owner}/${repo}${detail}. En GitHub selecciona "Only select repositories → ${repo}" y en Repository permissions activa "Contents: Read and write".`);
                }
                if (putRes.status === 409) {
                    throw new Error('Conflicto de versión en GitHub. Vuelve a intentar publicar.');
                }
                throw new Error(`Error al guardar en GitHub${detail}.`);
            }

            clearDraftDirty();
            showBanner(
                githubPublishStatus,
                '¡Publicado en GitHub con éxito! GitHub Pages actualizará la página para todos los usuarios en 1 a 2 minutos.',
                'success'
            );
            return true;
        } catch (err) {
            showBanner(githubPublishStatus, `No se pudo publicar: ${err.message}`, 'error');
            return false;
        } finally {
            if (publishGithubBtn) publishGithubBtn.disabled = false;
            if (quickPublishBtn) quickPublishBtn.disabled = false;
        }
    }

    if (githubPublishForm) {
        githubPublishForm.addEventListener('submit', (e) => {
            e.preventDefault();
            publishDataToGitHub();
        });
    }

    if (quickPublishBtn) {
        quickPublishBtn.addEventListener('click', () => publishDataToGitHub());
    }

    if (downloadDataBtn) {
        downloadDataBtn.addEventListener('click', () => {
            const jsonText = JSON.stringify(siteData, null, 2) + '\n';
            const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'data.json';
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
            showBanner(githubPublishStatus, 'Archivo data.json descargado. Súbelo a la raíz de tu repositorio en GitHub para publicar manualmente.', 'info');
        });
    }

    async function discardLocalDraft() {
        await loadSiteData({ forceRemote: true });
        renderAll();
        renderAdminEventsList();
        renderAdminImagesList();
        renderAdminCarouselList();
        showBanner(githubPublishStatus, 'Borrador local descartado. Se cargaron los datos publicados actualmente.', 'info');
    }

    if (reloadLiveDataBtn) {
        reloadLiveDataBtn.addEventListener('click', discardLocalDraft);
    }

    if (quickDiscardBtn) {
        quickDiscardBtn.addEventListener('click', discardLocalDraft);
    }

    if (clearGhTokenBtn) {
        clearGhTokenBtn.addEventListener('click', () => {
            clearStoredGithubToken(true);
            const ghToken = document.getElementById('gh-token');
            const ghRemember = document.getElementById('gh-remember-token');
            if (ghToken) ghToken.value = '';
            if (ghRemember) ghRemember.checked = false;
            showBanner(githubPublishStatus, 'Token eliminado de este navegador.', 'info');
        });
    }

    // --- ADMIN TAB 6: ADMINISTRATORS ---
    const adminUserForm = document.getElementById('admin-user-form');
    const adminUserFeedback = document.getElementById('admin-user-feedback');

    function renderAdminUsersList() {
        const container = document.getElementById('admin-list-container');
        if (!container) return;

        container.replaceChildren();
        administrators.forEach((admin, index) => {
            const row = document.createElement('div');
            row.className = 'admin-list-item';

            const info = document.createElement('div');
            info.className = 'admin-list-item-info';
            const strong = document.createElement('strong');
            strong.textContent = admin.email;
            const span = document.createElement('span');
            span.textContent = 'Código: ••••••';
            info.append(strong, span);

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'btn-delete';
            delBtn.textContent = 'Quitar';
            delBtn.setAttribute('aria-label', `Quitar administrador ${admin.email}`);
            if (administrators.length <= 1) {
                delBtn.disabled = true;
                delBtn.style.opacity = '0.5';
                delBtn.style.cursor = 'not-allowed';
            } else {
                delBtn.addEventListener('click', () => {
                    const removedEmail = administrators[index].email;
                    administrators.splice(index, 1);
                    localStorage.setItem('ps_administrators', JSON.stringify(administrators));
                    renderAdminUsersList();
                    const currentEmail = localStorage.getItem('ps_admin_email');
                    if (currentEmail && currentEmail.toLowerCase() === removedEmail.toLowerCase()) {
                        adminLogoutBtn?.click();
                    }
                });
            }

            row.append(info, delBtn);
            container.appendChild(row);
        });
    }

    if (adminUserForm) {
        adminUserForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('new-admin-email');
            const codeInput = document.getElementById('new-admin-code');
            const email = emailInput.value.trim().toLowerCase();
            const code = codeInput.value.trim();

            if (!email || !code) {
                showBanner(adminUserFeedback, 'Ingresa correo y código del nuevo administrador.', 'error');
                return;
            }
            if (administrators.some(a => a.email.toLowerCase() === email)) {
                showBanner(adminUserFeedback, 'Este administrador ya existe.', 'error');
                return;
            }

            const codeHash = await sha256Hex(code);
            administrators.push({ email, codeHash });
            localStorage.setItem('ps_administrators', JSON.stringify(administrators));
            adminUserForm.reset();
            renderAdminUsersList();
            showBanner(adminUserFeedback, 'Administrador añadido correctamente.', 'success');
        });
    }

    // --- GALLERY FILTERS ---
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            applyGalleryFilter(button.getAttribute('data-filter'));
        });
    });

    // --- INITIALIZE APP ---
    function renderAll() {
        renderStaticContent();
        renderHeroCarousel();
        renderCalendar(activeYear, activeMonth);
        if (selectedDateIso) {
            showEventDetails(selectedDateIso);
        } else {
            resetEventDetails();
        }
        renderGallery();
        updateSyncBadge();
    }

    (async () => {
        // Optional Temporal polyfill on browsers without native Temporal (non-blocking if offline)
        if (typeof globalThis.Temporal === 'undefined' && typeof location !== 'undefined' && /^https?:/.test(location.protocol)) {
            try {
                const mod = await import('https://esm.sh/temporal-polyfill');
                if (mod && mod.Temporal) {
                    globalThis.Temporal = mod.Temporal;
                }
            } catch {
                // Safe integer-tuple PlainDate fallback handles everything cleanly
            }
        }

        await loadSiteData();
        renderAll();
    })();
});
