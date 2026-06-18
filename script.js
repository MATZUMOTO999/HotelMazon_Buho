// Envuelto en IIFE para evitar conflicto con el inline script de index.html
(function() {
    var mesActual = new Date().getMonth();
    var anioActual = new Date().getFullYear();
    var diaSeleccionado = null;

    var meses = [
        'Enero', 'Febrero', 'Marzo', 'Abril',
        'Mayo', 'Junio', 'Julio', 'Agosto',
        'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    // Inicializar cuando el DOM cargue
    document.addEventListener('DOMContentLoaded', function() {
        var selectMes = document.getElementById('selectMes');
        var selectDia = document.getElementById('selectDia');
        var calendarioDias = document.getElementById('calendarioDias');
        var mesAnioTexto = document.getElementById('mesAnioActual');

        if (!calendarioDias || !mesAnioTexto) return;

        generarCalendario();

        if (selectMes) {
            selectMes.addEventListener('change', function() {
                mesActual = parseInt(this.value);
                diaSeleccionado = null;
                if (selectDia) selectDia.value = '';
                generarCalendario();
            });
        }

        if (selectDia) {
            selectDia.addEventListener('change', function() {
                diaSeleccionado = this.value ? parseInt(this.value) : null;
                generarCalendario();
            });
        }
    });

    function generarCalendario() {
        var calendarioDias = document.getElementById('calendarioDias');
        var mesAnioTexto = document.getElementById('mesAnioActual');
        var selectMes = document.getElementById('selectMes');
        var selectDia = document.getElementById('selectDia');

        if (!calendarioDias || !mesAnioTexto) return;

        mesAnioTexto.textContent = meses[mesActual] + ' ' + anioActual;
        if (selectMes) selectMes.value = mesActual;

        var primerDia = new Date(anioActual, mesActual, 1).getDay();
        var totalDias = new Date(anioActual, mesActual + 1, 0).getDate();
        var hoy = new Date();

        var html = '';
        for (var i = 0; i < primerDia; i++) {
            html += '<div class="dia-cal vacio"></div>';
        }

        for (var dia = 1; dia <= totalDias; dia++) {
            var clase = 'dia-cal';
            var fechaDia = new Date(anioActual, mesActual, dia);
            var hoySinHora = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());

            if (dia === hoy.getDate() && mesActual === hoy.getMonth() && anioActual === hoy.getFullYear()) {
                clase += ' hoy';
            }
            if (dia === diaSeleccionado) {
                clase += ' seleccionado';
            }
            if (fechaDia < hoySinHora) {
                clase += ' pasado';
            }

            html += '<div class="' + clase + '" onclick="seleccionarDia(' + dia + ')">' + dia + '</div>';
        }

        calendarioDias.innerHTML = html;
    }

    function cambiarMes(direccion) {
        mesActual += direccion;
        if (mesActual > 11) {
            mesActual = 0;
            anioActual++;
        } else if (mesActual < 0) {
            mesActual = 11;
            anioActual--;
        }
        diaSeleccionado = null;
        var selectDia = document.getElementById('selectDia');
        if (selectDia) selectDia.value = '';
        generarCalendario();
    }

    function seleccionarDia(dia) {
        var fechaDia = new Date(anioActual, mesActual, dia);
        var hoy = new Date();
        var hoySinHora = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());

        if (fechaDia < hoySinHora) {
            alert('No se pueden seleccionar fechas pasadas');
            return;
        }

        diaSeleccionado = dia;
        var selectDia = document.getElementById('selectDia');
        if (selectDia) selectDia.value = dia;
        generarCalendario();
    }

    function añadirConsulta() {
        if (!diaSeleccionado) {
            alert('Seleccione un día en el calendario');
            return;
        }

        var adultos = document.getElementById('selectAdultos').value;
        var ninos = document.getElementById('selectNinos').value;
        var codigo = document.getElementById('codigo').value || 'Ninguno';
        var spaSeleccionado = document.getElementById('selectSpa').value;

        var precioBase = adultos * 80;
        var precioNinos = ninos * 40;
        var precioSpa = 0;

        if (spaSeleccionado === 'Spa Básico - $50') {
            precioSpa = 50;
        } else if (spaSeleccionado === 'Spa Premium - $100') {
            precioSpa = 100;
        } else if (spaSeleccionado === 'Spa Familiar - $150') {
            precioSpa = 150;
        }

        var subtotal = precioBase + precioNinos + precioSpa;
        var impuestos = Math.round(subtotal * 0.11);
        var total = subtotal + impuestos;

        var consultaData = {
            adultos: adultos,
            ninos: ninos,
            fecha: diaSeleccionado + ' de ' + meses[mesActual] + ' ' + anioActual,
            dia: diaSeleccionado,
            mes: meses[mesActual],
            anio: anioActual,
            spa: spaSeleccionado,
            codigo: codigo,
            precioBase: precioBase,
            precioNinos: precioNinos,
            precioSpa: precioSpa,
            subtotal: subtotal,
            impuestos: impuestos,
            total: total
        };

        localStorage.setItem('consultaHotelMason', JSON.stringify(consultaData));

        alert(' Consulta guardada!\n\n Fecha: ' + consultaData.fecha + '\n ' + adultos + ' Adultos\n ' + ninos + ' Niño(s)\n Spa: ' + spaSeleccionado + '\n Total: $' + total);

        var ofertasSection = document.getElementById('ofertas');
        if (ofertasSection) {
            ofertasSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    function limpiarConsulta() {
        mesActual = new Date().getMonth();
        anioActual = new Date().getFullYear();
        diaSeleccionado = null;

        var selectMes = document.getElementById('selectMes');
        var selectDia = document.getElementById('selectDia');
        var codigoInput = document.getElementById('codigo');
        var selectSpa = document.getElementById('selectSpa');

        if (selectMes) selectMes.value = mesActual;
        if (selectDia) selectDia.value = '';
        if (codigoInput) codigoInput.value = '';
        if (selectSpa) selectSpa.value = 'Sin Spa';

        generarCalendario();
    }
})();

// ==================== NAVEGACIÓN ====================
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        
        if (targetId === 'login') {
            document.getElementById('login').classList.add('active');
        } else {
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ==================== LOGIN ====================
function cerrarModal() {
    document.getElementById('login').classList.remove('active');
}

function togglePassword() {
    const passwordInput = document.getElementById('loginPassword');
    const eyeBtn = document.querySelector('.eye-btn');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeBtn.textContent = '👁';
    } else {
        passwordInput.type = 'password';
        eyeBtn.textContent = '👁';
    }
}

function iniciarSesion() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        alert('Por favor complete todos los campos');
        return;
    }
    
    alert('¡Bienvenido a Hotel Mason!');
    cerrarModal();
}

// ==================== PAGO ====================
function irAPago(precio) {
    const modal = document.getElementById('pagoModal');
    modal.classList.add('active');
    
    // Actualizar precio según habitación seleccionada
    const subtotal = precio;
    const impuestos = Math.round(precio * 0.11);
    const total = subtotal + impuestos;
    
    document.querySelector('.pago-total span').textContent = `$${total}.00`;
}

function cerrarPago() {
    document.getElementById('pagoModal').classList.remove('active');
}

// ==================== ANIMACIONES SCROLL ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.habitacion-card, .spa-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ==================== BÚSQUEDA ====================
document.querySelector('.search-input button').addEventListener('click', function() {
    const query = document.querySelector('.search-input input').value;
    if (query) {
        alert(`Buscando: "${query}"`);
    }
});

// ==================== CERRAR MODALES CON ESC ====================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.getElementById('login').classList.remove('active');
        document.getElementById('pagoModal').classList.remove('active');
    }
});

// Cerrar modal al hacer click fuera
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
        }
    });
});
