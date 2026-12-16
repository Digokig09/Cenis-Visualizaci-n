// config.js
const SUPABASE_URL = 'https://tcfltbzyuliqwsjyfayu.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_Wzlad96_bkK7e1ahMx-2UA_iAOdrqFg';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Administradores principales (Diego y Alejandrina)
const ADMIN_EMAILS = [
    'alemezaza9@gmail.com',
    'diego15albert@gmail.com'
];

// Roles disponibles en el sistema CENIS
const ROLES_CENIS = {
    ADMINISTRADOR: 'administrador',
    COORDINADOR: 'coordinador',
    VALES_CALL_CENTER_EXP: 'vales_call_center_exp',
    VALES_CALL_CENTER: 'vales_call_center',
    VALES_EXPERIENCIA: 'vales_experiencia'
};

const AREAS_VALES_POR_ROL = {
    vales_call_center_exp: 'Call Center y Experiencia',
    vales_call_center: 'Call Center',
    vales_experiencia: 'Experiencia'
};

// Configuración modular de correo (EmailJS directo con plantilla dinámica)
const EMAILJS_CONFIG = {
    enabled: true,
    useSupabaseFunction: false,
    supabaseEmailFunction: 'enviar-correo-cenis',
    publicKey: '7BSKiAQOV0FrxPBfn',
    serviceId: 'service_l29yb7z',
    remitenteTrabajo: '',
    destinatarioDefault: 'diego15albert@gmail.com',

    plantillas: {
        ejecutivo: {
            serviceId: 'service_l29yb7z',
            templateId: 'template_11c56w9',
            asuntoDefault: 'ISMERELY · Reporte Ejecutivo CENIS (Cancelaciones, Cambios y Ventas)',
            destinatariosDefault: ['diego15albert@gmail.com']
        },
        avisos: {
            serviceId: 'service_l29yb7z',
            templateId: 'template_11c56w9',
            asuntoDefault: 'Aviso CENIS - Cancelaciones y Cambios (≥ 5 incidencias)',
            destinatariosDefault: ['diego15albert@gmail.com']
        },
        vales_call_center_exp: {
            serviceId: 'service_l29yb7z',
            templateId: 'template_11c56w9',
            asuntoDefault: 'ISMERELY · Confirmación de Vale · Call Center y Experiencia',
            destinatariosDefault: []
        },
        vales_call_center: {
            serviceId: 'service_l29yb7z',
            templateId: 'template_11c56w9',
            asuntoDefault: 'ISMERELY · Confirmación de Vale · Call Center',
            destinatariosDefault: []
        },
        vales_experiencia: {
            serviceId: 'service_l29yb7z',
            templateId: 'template_11c56w9',
            asuntoDefault: 'ISMERELY · Confirmación de Vale · Experiencia',
            destinatariosDefault: []
        }
    }
};

function obtenerPlantillaValePorArea(area) {
    const limpio = String(area || '').trim().toLowerCase();
    if (limpio === 'call center') return 'vales_call_center';
    if (limpio === 'experiencia') return 'vales_experiencia';
    return 'vales_call_center_exp';
}

function obtenerConfigPlantillaEmail(tipo = 'ejecutivo') {
    const alias = tipo === 'reportes' ? 'ejecutivo' : (tipo === 'vales' ? 'vales_call_center_exp' : tipo);
    const base = {
        serviceId: EMAILJS_CONFIG.serviceId,
        templateId: EMAILJS_CONFIG.plantillas?.ejecutivo?.templateId || 'template_11c56w9',
        asuntoDefault: 'ISMERELY · CENIS',
        destinatariosDefault: EMAILJS_CONFIG.destinatarioDefault ? [EMAILJS_CONFIG.destinatarioDefault] : []
    };
    const esp = (EMAILJS_CONFIG.plantillas && EMAILJS_CONFIG.plantillas[alias]) || {};
    return {
        serviceId: esp.serviceId || base.serviceId,
        templateId: esp.templateId || base.templateId,
        asuntoDefault: esp.asuntoDefault || base.asuntoDefault,
        destinatariosDefault: Array.isArray(esp.destinatariosDefault) && esp.destinatariosDefault.length
            ? esp.destinatariosDefault
            : base.destinatariosDefault
    };
}

const FORMAS_PAGO_BASE = [
    "EFECTIVO",
    "TRANSFERENCIA",
    "DEPOSITO",
    "VALES",
    "VALES (NUEVA MODALIDAD - POR CONFIRMAR)",
    "ZELLE",
    "SQUARE",
    "STRIPE",
    "OPENPAY",
    "SIN P. REGISTRADOS",
    "TERMINAL BBVA",
    "TERMINAL BANREGIO"
];

function obtenerFormasPagoGlobales() {
    try {
        const raw = localStorage.getItem('cenis_formas_pago_config');
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed.map(x => String(x).trim().toUpperCase()).filter(Boolean);
            }
        }
    } catch (_) { /* ignorar */ }
    return [...FORMAS_PAGO_BASE];
}

function guardarFormasPagoGlobales(lista) {
    const limpias = Array.from(new Set(
        (lista || []).map(x => String(x || '').trim().toUpperCase()).filter(Boolean)
    ));
    localStorage.setItem('cenis_formas_pago_config', JSON.stringify(limpias));
    CATALOGOS.formasPagoDefault = limpias.length ? limpias : [...FORMAS_PAGO_BASE];
    return CATALOGOS.formasPagoDefault;
}

const CATALOGOS = {
    formasPagoDefault: obtenerFormasPagoGlobales(),
    almacenes: {
        Nacional: [
            { nombre: "100- CORPORATIVO", pais: "México", limiteCancelaciones: 0, formasPago: null },
            { nombre: "101- IRAPUATO", pais: "México", limiteCancelaciones: 30, formasPago: null },
            { nombre: "103- IZTAPALAPA", pais: "México", limiteCancelaciones: 30, formasPago: null },
            { nombre: "105- VISTA NORTE", pais: "México", limiteCancelaciones: 30, formasPago: null },
            { nombre: "106- NEZAHUALCOYOTL", pais: "México", limiteCancelaciones: 30, formasPago: null },
            { nombre: "107- PUEBLA", pais: "México", limiteCancelaciones: 30, formasPago: null },
            { nombre: "108- OAXACA", pais: "México", limiteCancelaciones: 30, formasPago: null },
            { nombre: "109- SAN MARTIN", pais: "México", limiteCancelaciones: 30, formasPago: null },
            { nombre: "110- TEHUACÁN", pais: "México", limiteCancelaciones: 30, formasPago: null },
            { nombre: "111- CUERNAVACA", pais: "México", limiteCancelaciones: 30, formasPago: null },
            { nombre: "112- COATZACOALCOS", pais: "México", limiteCancelaciones: 30, formasPago: null },
            { nombre: "113- MONTERREY", pais: "México", limiteCancelaciones: 30, formasPago: null },
            { nombre: "114- VERACRUZ", pais: "México", limiteCancelaciones: 30, formasPago: null }
        ],
        Extranjero: [
            { nombre: "700 Central usa", pais: "Estados Unidos", limiteCancelaciones: 25, formasPago: ["TRANSFERENCIA", "STRIPE", "OPENPAY", "SIN P. REGISTRADOS"] },
            { nombre: "701 callcenter usa", pais: "Estados Unidos", limiteCancelaciones: 25, formasPago: ["TRANSFERENCIA", "STRIPE", "OPENPAY", "SIN P. REGISTRADOS"] },
            { nombre: "702 lbc(Ismerely bussines center)", pais: "Estados Unidos", limiteCancelaciones: 25, formasPago: ["EFECTIVO", "TRANSFERENCIA", "STRIPE", "TERMINAL BBVA", "SIN P. REGISTRADOS"] }
        ]
    },
    motivosCancelacion: [
        "ERROR DE ALMACEN", "ERROR DE PRODUCTO MOSTRADOR", "ERROR DE PRODUCTO EMBAJADOR",
        "ERROR DE ID MOSTRADOR", "FONDOS INSUFICIENTES", "VALE ERRONEO", "DOBLE IMPACTO",
        "BOTÓ REGALOS", "PRODUTO DEFECTUOSO", "BONO CADUCADO", "ERROR DE PERIODO",
        "FALTA DE PRODUCTO", "PAGO DE VALE NO REFLEJADO", "ERROR DE SISTEMA",
        "NOTAS DE PRUEBA", "PRODUCTO NO AUTORIZADO", "VALE SIN SALDO", "VALE VENCIDO",
        "NO EXISTE BONO", "INVESTIGACIÓN EXPERIENCIA"
    ],
    responsables: [
        "EVELYN PÉREZ", "ALEJANDRINA MEZA", "CRISTINA URBINA"
    ]
};

(function cargarOverridesLocales() {
    try {
        CATALOGOS.formasPagoDefault = obtenerFormasPagoGlobales();
        const saved = JSON.parse(localStorage.getItem('cenis_almacenes_config') || '{}');
        ['Nacional', 'Extranjero'].forEach(tipo => {
            (CATALOGOS.almacenes[tipo] || []).forEach(alm => {
                if (saved[alm.nombre]) {
                    if (typeof saved[alm.nombre].limiteCancelaciones === 'number') {
                        alm.limiteCancelaciones = saved[alm.nombre].limiteCancelaciones;
                    }
                    if (Array.isArray(saved[alm.nombre].formasPago) && saved[alm.nombre].formasPago.length > 0) {
                        alm.formasPago = saved[alm.nombre].formasPago;
                    }
                }
            });
        });
    } catch (e) { /* ignorar */ }
})();

// =========================================================
// PERFILES, ROLES Y AUTORIZACIÓN DE USUARIOS
// =========================================================
const KEY_PERFILES_LOCAL = 'cenis_perfiles_usuarios_cache';

function leerCachePerfilesLocal() {
    try {
        const raw = JSON.parse(localStorage.getItem(KEY_PERFILES_LOCAL) || '[]');
        return Array.isArray(raw) ? raw : [];
    } catch (_) {
        return [];
    }
}

function guardarCachePerfilesLocal(lista) {
    localStorage.setItem(KEY_PERFILES_LOCAL, JSON.stringify(lista || []));
}

async function listarPerfilesUsuarios() {
    let perfilesBD = [];
    try {
        const { data, error } = await supabaseClient
            .from('cenis_perfiles_usuarios')
            .select('*')
            .order('email', { ascending: true });
        if (!error && Array.isArray(data)) {
            perfilesBD = data;
            guardarCachePerfilesLocal(data);
        }
    } catch (_) { /* usar caché */ }

    const cache = leerCachePerfilesLocal();
    const mapa = new Map();
    [...cache, ...perfilesBD].forEach(p => {
        if (p && p.email) {
            mapa.set(p.email.trim().toLowerCase(), {
                email: p.email.trim().toLowerCase(),
                rol: p.rol || ROLES_CENIS.COORDINADOR,
                autorizado: p.autorizado !== false,
                nombre: p.nombre || ''
            });
        }
    });

    ADMIN_EMAILS.forEach(adm => {
        const k = adm.trim().toLowerCase();
        if (!mapa.has(k)) {
            mapa.set(k, {
                email: k,
                rol: ROLES_CENIS.ADMINISTRADOR,
                autorizado: true,
                nombre: 'Administrador'
            });
        }
    });

    return Array.from(mapa.values());
}

async function upsertPerfilUsuario({ email, rol, autorizado = true, nombre = '' }) {
    const emailNorm = String(email || '').trim().toLowerCase();
    const registro = {
        email: emailNorm,
        rol: rol || ROLES_CENIS.COORDINADOR,
        autorizado: Boolean(autorizado),
        nombre: String(nombre || '').trim(),
        actualizado_en: new Date().toISOString()
    };

    const cache = leerCachePerfilesLocal().filter(x => x.email.toLowerCase() !== emailNorm);
    cache.unshift(registro);
    guardarCachePerfilesLocal(cache);

    try {
        const { error } = await supabaseClient
            .from('cenis_perfiles_usuarios')
            .upsert(registro, { onConflict: 'email' });
        if (error) {
            return { ok: true, warning: error.message, perfil: registro };
        }
    } catch (e) {
        return { ok: true, warning: e.message, perfil: registro };
    }
    return { ok: true, perfil: registro };
}

async function obtenerEstadoAccesoUsuario(email) {
    const emailNorm = String(email || '').trim().toLowerCase();
    if (!emailNorm) {
        return { permitido: false, rol: null, autorizado: false, motivo: 'Sin correo de sesión.' };
    }

    if (ADMIN_EMAILS.map(e => e.trim().toLowerCase()).includes(emailNorm)) {
        return {
            permitido: true,
            email: emailNorm,
            rol: ROLES_CENIS.ADMINISTRADOR,
            autorizado: true
        };
    }

    let perfil = null;
    try {
        const { data, error } = await supabaseClient
            .from('cenis_perfiles_usuarios')
            .select('*')
            .eq('email', emailNorm)
            .maybeSingle();
        if (!error && data) {
            perfil = data;
        }
    } catch (_) { /* fallback caché */ }

    if (!perfil) {
        perfil = leerCachePerfilesLocal().find(x => x.email.toLowerCase() === emailNorm) || null;
    }

    if (!perfil) {
        return {
            permitido: false,
            email: emailNorm,
            rol: null,
            autorizado: false,
            motivo: 'Tu cuenta aún no tiene un rol asignado ni está autorizada en CENIS.'
        };
    }

    if (perfil.autorizado === false) {
        return {
            permitido: false,
            email: emailNorm,
            rol: perfil.rol,
            autorizado: false,
            motivo: 'Tu acceso ha sido desactivado/no autorizado por Administración.'
        };
    }

    return {
        permitido: true,
        email: emailNorm,
        rol: perfil.rol || ROLES_CENIS.COORDINADOR,
        autorizado: true
    };
}

function puedeAccederPagina(rol, pagina) {
    if (!rol) return false;
    if (rol === ROLES_CENIS.ADMINISTRADOR) return true;
    if (pagina === 'admin') return false;
    if (rol === ROLES_CENIS.COORDINADOR) {
        return pagina === 'operativa' || pagina === 'vales' || pagina === 'visualizacion';
    }
    if (rol.startsWith('vales_')) {
        return pagina === 'vales';
    }
    return false;
}

// =========================================================
// CONVERSIÓN AUTOMÁTICA DE TODOS LOS <select> AL ESTILO ISMERELY
// =========================================================
function estilizarSelectsIsmerely(root = document) {
    root.querySelectorAll('select').forEach(selectEl => {
        if (selectEl.dataset.ismerelyEnhanced === '1') {
            if (selectEl._syncUI) selectEl._syncUI();
            return;
        }
        selectEl.dataset.ismerelyEnhanced = '1';
        selectEl.classList.add('hidden');

        const wrapper = document.createElement('div');
        wrapper.className = 'ismerely-select-wrapper';
        selectEl.parentNode.insertBefore(wrapper, selectEl);
        wrapper.appendChild(selectEl);

        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'ismerely-select-trigger';

        const labelSpan = document.createElement('span');
        labelSpan.className = 'truncate';
        const arrowSpan = document.createElement('span');
        arrowSpan.className = 'ismerely-select-arrow';
        arrowSpan.textContent = '▾';

        trigger.appendChild(labelSpan);
        trigger.appendChild(arrowSpan);

        const menu = document.createElement('div');
        menu.className = 'ismerely-select-menu hidden';

        wrapper.appendChild(trigger);
        wrapper.appendChild(menu);

        const syncUI = () => {
            trigger.disabled = selectEl.disabled;
            trigger.classList.toggle('is-disabled', selectEl.disabled);
            const selectedOpt = selectEl.options[selectEl.selectedIndex];
            labelSpan.textContent = selectedOpt ? selectedOpt.textContent : 'Selecciona...';

            menu.innerHTML = '';
            Array.from(selectEl.options).forEach((opt, idx) => {
                const item = document.createElement('button');
                item.type = 'button';
                item.className = 'ismerely-select-option' + (idx === selectEl.selectedIndex ? ' is-selected' : '');
                item.textContent = opt.textContent;
                item.disabled = opt.disabled;
                item.addEventListener('click', (ev) => {
                    ev.stopPropagation();
                    selectEl.selectedIndex = idx;
                    selectEl.dispatchEvent(new Event('change', { bubbles: true }));
                    menu.classList.add('hidden');
                    trigger.classList.remove('is-open');
                    syncUI();
                });
                menu.appendChild(item);
            });
        };

        selectEl._syncUI = syncUI;

        const observer = new MutationObserver(syncUI);
        observer.observe(selectEl, {
            childList: true,
            attributes: true,
            attributeFilter: ['disabled']
        });

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            if (selectEl.disabled) return;
            const willOpen = menu.classList.contains('hidden');
            document.querySelectorAll('.ismerely-select-menu').forEach(m => m.classList.add('hidden'));
            document.querySelectorAll('.ismerely-select-trigger').forEach(t => t.classList.remove('is-open'));
            if (willOpen) {
                syncUI();
                menu.classList.remove('hidden');
                trigger.classList.add('is-open');
            }
        });

        syncUI();
    });
}

document.addEventListener('click', () => {
    document.querySelectorAll('.ismerely-select-menu').forEach(m => m.classList.add('hidden'));
    document.querySelectorAll('.ismerely-select-trigger').forEach(t => t.classList.remove('is-open'));
});

// =========================================================
// CALENDARIO DESPLEGABLE PERSONALIZADO ESTILO ISMERELY
// =========================================================
function cerrarCalendarioIsmerelyActivo() {
    const st = window._ismerelyCalState;
    if (st && st.popover) {
        st.popover.remove();
        st.popover = null;
        st.inputActivo = null;
    }
}

function inicializarCalendariosIsmerely(root = document) {
    const meses = [
        'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
        'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
    ];
    const diasSemana = ['do.', 'lu.', 'ma.', 'mi.', 'ju.', 'vi.', 'sá.'];

    if (!window._ismerelyCalState) {
        window._ismerelyCalState = {
            popover: null,
            inputActivo: null,
            vistaAno: new Date().getFullYear(),
            vistaMes: new Date().getMonth()
        };

        window.addEventListener('scroll', (e) => {
            const st = window._ismerelyCalState;
            if (!st || !st.popover) return;
            if (e.target && st.popover.contains(e.target)) return;
            cerrarCalendarioIsmerelyActivo();
        }, true);

        window.addEventListener('resize', () => {
            const st = window._ismerelyCalState;
            if (st && st.popover && st.inputActivo) {
                posicionarPopover(st.inputActivo);
            }
        });

        document.addEventListener('click', (e) => {
            const st = window._ismerelyCalState;
            if (!st || !st.popover) return;
            const clicEnPopover = st.popover.contains(e.target);
            const clicEnInput = st.inputActivo && st.inputActivo.contains(e.target);
            if (!clicEnPopover && !clicEnInput) {
                cerrarCalendarioIsmerelyActivo();
            }
        });
    }

    const st = window._ismerelyCalState;

    function parseISO(str) {
        if (!str || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return null;
        const [y, m, d] = str.split('-').map(Number);
        return new Date(y, m - 1, d);
    }

    function toISO(dateObj) {
        const y = dateObj.getFullYear();
        const m = String(dateObj.getMonth() + 1).padStart(2, '0');
        const d = String(dateObj.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function posicionarPopover(inp) {
        if (!st.popover || !inp) return;
        st.popover.style.position = 'fixed';
        st.popover.style.zIndex = '99999';

        const rect = inp.getBoundingClientRect();
        const popRect = st.popover.getBoundingClientRect();
        const popW = popRect.width || 276;
        const popH = popRect.height || 310;
        const margenSuperior = 70;

        let top = rect.bottom + 6;
        let left = rect.left;

        if (top + popH > window.innerHeight - 10) {
            top = Math.max(margenSuperior, rect.top - popH - 6);
        }
        if (left + popW > window.innerWidth - 10) {
            left = Math.max(10, window.innerWidth - popW - 10);
        }

        st.popover.style.top = `${Math.round(top)}px`;
        st.popover.style.left = `${Math.round(left)}px`;
    }

    function renderPopover() {
        if (!st.popover || !st.inputActivo) return;

        const seleccionada = parseISO(st.inputActivo.value);
        const hoyISO = toISO(new Date());

        const primerDiaMes = new Date(st.vistaAno, st.vistaMes, 1);
        const inicioGrilla = new Date(st.vistaAno, st.vistaMes, 1 - primerDiaMes.getDay());

        let celdasHtml = '';
        for (let i = 0; i < 42; i++) {
            const cellDate = new Date(inicioGrilla.getFullYear(), inicioGrilla.getMonth(), inicioGrilla.getDate() + i);
            const cellISO = toISO(cellDate);
            const esOtroMes = cellDate.getMonth() !== st.vistaMes;
            const esHoy = cellISO === hoyISO;
            const esSel = seleccionada && cellISO === toISO(seleccionada);

            const clases = ['ismerely-cal-day'];
            if (esOtroMes) clases.push('is-muted');
            if (esHoy) clases.push('is-today');
            if (esSel) clases.push('is-selected');

            celdasHtml += `<button type="button" class="${clases.join(' ')}" data-iso="${cellISO}">${cellDate.getDate()}</button>`;
        }

        st.popover.innerHTML = `
            <div class="ismerely-cal-header">
                <button type="button" class="ismerely-cal-btn" data-nav="-1">‹</button>
                <span>${meses[st.vistaMes]} de ${st.vistaAno}</span>
                <button type="button" class="ismerely-cal-btn" data-nav="1">›</button>
            </div>
            <div class="ismerely-cal-weekdays">
                ${diasSemana.map(d => `<span>${d}</span>`).join('')}
            </div>
            <div class="ismerely-cal-days">${celdasHtml}</div>
            <div class="ismerely-cal-footer">
                <button type="button" class="ismerely-cal-action borrar" data-act="borrar">Borrar</button>
                <button type="button" class="ismerely-cal-action hoy" data-act="hoy">Hoy</button>
            </div>
        `;

        st.popover.querySelectorAll('[data-nav]').forEach(btn => {
            btn.addEventListener('click', (ev) => {
                ev.preventDefault();
                ev.stopPropagation();
                st.vistaMes += Number(btn.dataset.nav);
                if (st.vistaMes < 0) {
                    st.vistaMes = 11;
                    st.vistaAno -= 1;
                } else if (st.vistaMes > 11) {
                    st.vistaMes = 0;
                    st.vistaAno += 1;
                }
                renderPopover();
                requestAnimationFrame(() => posicionarPopover(st.inputActivo));
            });
        });

        st.popover.querySelectorAll('.ismerely-cal-day').forEach(btn => {
            btn.addEventListener('click', (ev) => {
                ev.preventDefault();
                ev.stopPropagation();
                const targetInp = st.inputActivo;
                targetInp.value = btn.dataset.iso;
                targetInp.dispatchEvent(new Event('change', { bubbles: true }));
                targetInp.dispatchEvent(new Event('input', { bubbles: true }));
                cerrarCalendarioIsmerelyActivo();
            });
        });

        st.popover.querySelector('[data-act="borrar"]').addEventListener('click', (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            const targetInp = st.inputActivo;
            targetInp.value = '';
            targetInp.dispatchEvent(new Event('change', { bubbles: true }));
            targetInp.dispatchEvent(new Event('input', { bubbles: true }));
            cerrarCalendarioIsmerelyActivo();
        });

        st.popover.querySelector('[data-act="hoy"]').addEventListener('click', (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            const targetInp = st.inputActivo;
            targetInp.value = hoyISO;
            targetInp.dispatchEvent(new Event('change', { bubbles: true }));
            targetInp.dispatchEvent(new Event('input', { bubbles: true }));
            cerrarCalendarioIsmerelyActivo();
        });
    }

    function abrirParaInput(inp) {
        if (!inp || inp.disabled || inp.readOnly) return;

        if (st.popover && st.inputActivo === inp) {
            cerrarCalendarioIsmerelyActivo();
            return;
        }

        cerrarCalendarioIsmerelyActivo();
        st.inputActivo = inp;

        const base = parseISO(inp.value) || new Date();
        st.vistaAno = base.getFullYear();
        st.vistaMes = base.getMonth();

        st.popover = document.createElement('div');
        st.popover.className = 'ismerely-date-popover';
        st.popover.style.zIndex = '99999';
        document.body.appendChild(st.popover);
        renderPopover();

        requestAnimationFrame(() => {
            posicionarPopover(inp);
        });
    }

    root.querySelectorAll('input[type="date"]').forEach(inp => {
        if (inp.dataset.ismerelyCalBound === '1') return;
        inp.dataset.ismerelyCalBound = '1';

        inp.addEventListener('click', (e) => {
            if (e.button !== undefined && e.button !== 0) return;
            if (inp.disabled || inp.readOnly) return;
            e.preventDefault();
            e.stopPropagation();
            inp.blur();
            abrirParaInput(inp);
        }, false);

        inp.addEventListener('keydown', (e) => {
            if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown') {
                e.preventDefault();
                abrirParaInput(inp);
            } else if (e.key === 'Escape') {
                cerrarCalendarioIsmerelyActivo();
            }
        });
    });
}

function inicializarComponentesIsmerely(root = document) {
    estilizarSelectsIsmerely(root);
    inicializarCalendariosIsmerely(root);
}

document.addEventListener('DOMContentLoaded', () => {
    inicializarComponentesIsmerely(document);
});

function resolverAlmacenCenis(valorRaw) {
    const raw = String(valorRaw || '').trim();
    const norm = raw
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^A-Z0-9\s-]/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .toUpperCase();

    const todos = [
        ...(CATALOGOS.almacenes.Nacional || []).map(a => ({ ...a, tipo_almacen: 'Nacional' })),
        ...(CATALOGOS.almacenes.Extranjero || []).map(a => ({ ...a, tipo_almacen: 'Extranjero' }))
    ].filter(a => a.nombre);

    let match = todos.find(a => a.nombre.toUpperCase() === norm);

    if (!match) {
        const codeMatch = norm.match(/^(700|701|702|100|101|103|105|106|107|108|109|110|111|112|113|114)(?:\b|[-_\s])/);
        if (codeMatch) {
            match = todos.find(a => a.nombre.toUpperCase().startsWith(codeMatch[1]));
        }
    }

    if (!match && (norm.includes('IRVING') || norm.includes('TEXAS') || norm.includes('LBC') || norm.includes('IBC') || norm.includes('USA'))) {
        match = todos.find(a => a.nombre.startsWith('702'));
    }

    if (match) {
        return {
            nombre: match.nombre,
            tipo_almacen: match.tipo_almacen,
            pais: match.pais,
            corregido: match.nombre !== raw
        };
    }

    return {
        nombre: raw,
        tipo_almacen: 'Nacional',
        pais: 'México',
        corregido: false
    };
}
