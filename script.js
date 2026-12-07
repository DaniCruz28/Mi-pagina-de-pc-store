// 1. Configuración del Contador Regresivo (3 días desde que el usuario entra)
const duracionOferta = 3 * 24 * 60 * 60 * 1000; // 3 días en milisegundos
let fechaFin = localStorage.getItem('pcStorePromoEnd');

if (!fechaFin || Date.now() > parseInt(fechaFin)) {
    fechaFin = Date.now() + duracionOferta;
    localStorage.setItem('pcStorePromoEnd', fechaFin);
}

function actualizarContador() {
    const ahora = Date.now();
    const diferencia = parseInt(fechaFin) - ahora;
    const timerElement = document.getElementById('timer');

    if (diferencia <= 0) {
        timerElement.textContent = "00d : 00h : 00m : 00s";
        return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / 1000 / 60) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    const formato = (num) => String(num).padStart(2, '0');

    timerElement.textContent = `${formato(dias)}d : ${formato(horas)}h : ${formato(minutos)}m : ${formato(segundos)}s`;
}

setInterval(actualizarContador, 1000);
actualizarContador();

// 2. Función para pedir cada producto por WhatsApp
function contactarProducto(nombreProducto) {
    const telefono = "573117819351";
    const mensaje = `Hola PC Store, me interesa aprovechar la oferta de: *${nombreProducto}*. ¿Tienen disponibilidad?`;
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    
    window.open(url, '_blank');
}
// 3. Indicador de estado Abierto / Cerrado en tiempo real
function verificarHorario() {
    const ahora = new Date();
    const dia = ahora.getDay(); // 0 = Domingo, 1-5 = Lunes-Viernes, 6 = Sábado
    const hora = ahora.getHours();
    const badge = document.getElementById('estado-tienda');

    if (!badge) return;

    let abierto = false;

    if (dia >= 1 && dia <= 5) {
        // Lunes a Viernes: 9:00 AM (9) a 7:00 PM (19)
        if (hora >= 9 && hora < 19) abierto = true;
    } else if (dia === 6) {
        // Sábados: 9:00 AM (9) a 5:00 PM (17)
        if (hora >= 9 && hora < 17) abierto = true;
    }

    if (abierto) {
        badge.className = 'estado-badge abierto';
        badge.innerHTML = '<span class="punto"></span> Abierto ahora • Respondiendo rápido';
    } else {
        badge.className = 'estado-badge cerrado';
        badge.innerHTML = '<span class="punto"></span> Cerrado ahora • Déjanos tu mensaje';
    }
}

verificarHorario();
setInterval(verificarHorario, 60000); // Revisa cada minuto
// 5. Cotizador de PC a Medida -> WhatsApp
        function enviarCotizacionPC() {
            const telefono = "573117819351";
            const uso = document.getElementById('uso-pc').value;
            const presupuesto = document.getElementById('presupuesto-pc').value;
            const plataforma = document.getElementById('preferencia-pc').value;
            const extra = document.getElementById('extra-pc').value;

            const mensaje = `Hola *PC Store*, quiero cotizar un *PC a Medida* con estas características:\n\n` +
                            `• *Uso:* ${uso}\n` +
                            `• *Presupuesto:* ${presupuesto}\n` +
                            `• *Preferencia:* ${plataforma}\n` +
                            `• *Incluye:* ${extra}\n\n` +
                            `¿Qué configuración me recomiendan?`;

            window.open(`https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`, '_blank');
        }

        // 6. Modal de Vista Rápida automático al hacer clic en la imagen de cada producto
        const fichasTecnicas = {
            "Teclado Mecánico RGB 65%": [
                "Formato compacto 65% (68 teclas) con ahorro de espacio",
                "Switches mecánicos Red lineales lubricados de fábrica",
                "Iluminación RGB configurable con 18 modos sin software",
                "Cable trenzado USB-C a USB-A desmontable"
            ],
            "SSD NVMe 1TB PCIe Gen4": [
                "Interfaz PCIe Gen4 x4 NVMe 1.4 de alta velocidad",
                "Lectura secuencial hasta 5.000 MB/s y escritura 4.200 MB/s",
                "Factor de forma M.2 2280 compatible con PC y PS5",
                "Garantía directa de 3 años por defectos de fábrica"
            ],
            "Combo Mouse + Pad XXL": [
                "Sensor óptico de precisión ajustable hasta 16.000 DPI",
                "Diseño ultraligero tipo panal de solo 65 gramos",
                "Deskmat XXL de 80x30 cm con bordes cosidos antidesgaste",
                "Superficie microtexturizada impermeable de baja fricción"
            ]
        };

        document.querySelectorAll('.card').forEach(card => {
            const img = card.querySelector('.producto-img');
            if (!img) return;

            img.title = "Clic para ver ficha técnica";
            img.addEventListener('click', () => {
                const titulo = card.querySelector('h3').textContent;
                const categoria = card.querySelector('.categoria').textContent;
                const desc = card.querySelector('p').textContent;
                const precioAntes = card.querySelector('.precio-antes').textContent;
                const precioAhoraTexto = card.querySelector('.precio-ahora').textContent;
                const precioNumerico = parseInt(precioAhoraTexto.replace(/\D/g, ''), 10);

                document.getElementById('modal-img').src = img.src;
                document.getElementById('modal-categoria').textContent = categoria;
                document.getElementById('modal-titulo').textContent = titulo;
                document.getElementById('modal-desc').textContent = desc;
                document.getElementById('modal-antes').textContent = precioAntes;
                document.getElementById('modal-precio').textContent = precioAhoraTexto;

                const specsList = document.getElementById('modal-specs');
                const specs = fichasTecnicas[titulo] || [
                    "Producto 100% original sellado de fábrica",
                    "Garantía directa con PC Store",
                    "Entrega inmediata en Cali y envíos nacionales"
                ];
                specsList.innerHTML = specs.map(s => `<li>${s}</li>`).join('');

                const btnAgregar = document.getElementById('modal-btn-agregar');
                btnAgregar.onclick = function() {
                    agregarAlCarrito(titulo, precioNumerico, this);
                };

                document.getElementById('modal-vista-rapida').classList.add('activo');
            });
        });

        function cerrarModal() {
            document.getElementById('modal-vista-rapida').classList.remove('activo');
        }

        function cerrarModalExterior(e) {
            if (e.target.id === 'modal-vista-rapida') cerrarModal();
        }
        const textos = {
            es: {
                nav: ["Promociones", "Catálogo", "Horarios", "Comunidad"],
                badge: "🔥 OFERTA RELÁMPAGO DE LA SEMANA",
                h1: 'Eleva tu Setup al <span class="text-gradient">Siguiente Nivel</span>',
                p: 'Componentes de alto rendimiento, periféricos RGB y almacenamiento ultrarrápido con hasta <strong>30% OFF</strong>.',
                timerLbl: "LA PROMOCIÓN TERMINA EN:",
                cotizar: "Cotizar por WhatsApp",
                ofertas: "Ver Ofertas",
                catH2: "Ofertas Destacadas",
                agregar: "+ Agregar",
                horH2: 'Horarios de <span class="text-gradient">Atención</span>',
                horP: "Asesoría personalizada, envíos nacionales y entregas el mismo día."
            },
            en: {
                nav: ["Promos", "Catalog", "Hours", "Community"],
                badge: "🔥 WEEKLY FLASH SALE",
                h1: 'Upgrade Your Setup to the <span class="text-gradient">Next Level</span>',
                p: 'High-performance components, RGB peripherals, and ultra-fast storage up to <strong>30% OFF</strong>.',
                timerLbl: "OFFER ENDS IN:",
                cotizar: "Quote via WhatsApp",
                ofertas: "View Deals",
                catH2: "Featured Deals",
                agregar: "+ Add",
                horH2: 'Business <span class="text-gradient">Hours</span>',
                horP: "Personalized advice, nationwide shipping, and same-day delivery."
            }
        };

        function cambiarIdioma(lang) {
            const t = textos[lang];
            document.getElementById('btn-es').classList.toggle('activo', lang === 'es');
            document.getElementById('btn-en').classList.toggle('activo', lang === 'en');

            document.querySelectorAll('.navbar nav a').forEach((a, i) => { if (t.nav[i]) a.textContent = t.nav[i]; });
            document.querySelector('.hero .badge').textContent = t.badge;
            document.querySelector('.hero h1').innerHTML = t.h1;
            document.querySelector('.hero p').innerHTML = t.p;
            document.querySelector('.countdown-label').textContent = t.timerLbl;
            document.querySelector('.hero-buttons .btn-primary').textContent = t.cotizar;
            document.querySelector('.hero-buttons .btn-secondary').textContent = t.ofertas;
            document.querySelector('#catalogo .section-header h2').textContent = t.catH2;
            document.querySelectorAll('.card .btn-comprar').forEach(b => b.textContent = t.agregar);
            document.querySelector('.horario-info h2').innerHTML = t.horH2;
            document.querySelector('.horario-info p').textContent = t.horP;
        }