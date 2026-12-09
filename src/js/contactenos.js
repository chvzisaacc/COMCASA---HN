function initContactenosForm() {
    const form = document.getElementById("formContactenos");
    if (!form) return;

    const estado = document.getElementById("formEstado");
    const btnWhatsapp = document.getElementById("btnEnviarWhatsapp");
    const whatsappNumero = form.dataset.whatsapp || "50431499649";

    const leerDatos = () => ({
        nombre: form.nombre.value.trim(),
        telefono: form.telefono.value.trim(),
        correo: form.correo.value.trim(),
        motivo: form.motivo.value,
        material: form.material.value,
        mensaje: form.mensaje.value.trim()
    });

    const mostrarEstado = (texto, tipo) => {
        estado.textContent = texto;
        estado.className = `form-estado is-${tipo}`;
    };

    const validar = (datos) => {
        if (!datos.nombre || !datos.telefono || !datos.correo || !datos.mensaje) {
            mostrarEstado("Por favor completa todos los campos obligatorios (*).", "error");
            return false;
        }
        const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo);
        if (!correoValido) {
            mostrarEstado("Ingresa un correo electrónico válido.", "error");
            return false;
        }
        return true;
    };

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const datos = leerDatos();
        if (!validar(datos)) return;

        mostrarEstado(
            `¡Gracias, ${datos.nombre}! Recibimos tu solicitud sobre "${datos.motivo}". Nos pondremos en contacto pronto.`,
            "ok"
        );
        form.reset();
    });

    if (btnWhatsapp) {
        btnWhatsapp.addEventListener("click", () => {
            const datos = leerDatos();
            if (!datos.nombre || !datos.mensaje) {
                mostrarEstado("Escribe al menos tu nombre y mensaje para enviarlo por WhatsApp.", "error");
                return;
            }
            const texto = [
                `Hola COMCASA HN, soy ${datos.nombre}.`,
                `Motivo: ${datos.motivo}`,
                `Material de interés: ${datos.material}`,
                datos.telefono ? `Teléfono: ${datos.telefono}` : null,
                datos.correo ? `Correo: ${datos.correo}` : null,
                `Mensaje: ${datos.mensaje}`
            ]
                .filter(Boolean)
                .join("\n");

            const url = `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(texto)}`;
            window.open(url, "_blank", "noopener");
            mostrarEstado("Se abrió WhatsApp con tu consulta lista para enviar.", "ok");
        });
    }
}

document.addEventListener("DOMContentLoaded", initContactenosForm);
