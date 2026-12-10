const form = document.querySelector('.catalogo .filtros');

if (form) {
    const norm = (s) =>
        (s || '')
            .toString()
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[|,;]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();

    const tipo = document.getElementById('filtro-tipo');
    const uso = document.getElementById('filtro-uso');
    const categoria = document.getElementById('filtro-categoria');
    const tarjetas = [...document.querySelectorAll('.catalogo .grid > li')];
    const contador = document.querySelector('.catalogo .resultados');
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)');

    const textoOpcion = (select) => select.options[select.selectedIndex].text;

    const igual = (dato, select) =>
        !select.value ||
        norm(dato) === norm(select.value) ||
        norm(dato) === norm(textoOpcion(select));

    const contiene = (dato, select) => {
        if (!select.value) return true;
        const texto = ' ' + norm(dato) + ' ';
        return (
            texto.includes(' ' + norm(select.value) + ' ') ||
            texto.includes(' ' + norm(textoOpcion(select)) + ' ')
        );
    };

    const coincide = (t) =>
        igual(t.dataset.tipo, tipo) &&
        contiene(t.dataset.uso, uso) &&
        igual(t.dataset.categoria, categoria);

    const estaVisible = (t) => t.style.display !== 'none';

    const actualizarContador = (n) => {
        if (!contador) return;
        contador.textContent =
            n === 0
                ? '0 materiales disponibles. Prueba con otros filtros.'
                : n === 1
                ? '1 material disponible'
                : n + ' materiales disponibles';
    };

    let turno = 0;

    const aplicar = (animar = true) => {
        const actual = ++turno;
        const salen = [];
        const entran = [];
        const quedan = [];

        tarjetas.forEach((t) => {
            const ok = coincide(t);
            const visible = estaVisible(t);
            if (visible && !ok) salen.push(t);
            else if (!visible && ok) entran.push(t);
            else if (visible && ok) quedan.push(t);
        });

        actualizarContador(quedan.length + entran.length);

        if (!animar || reducir.matches) {
            salen.forEach((t) => (t.style.display = 'none'));
            entran.forEach((t) => (t.style.display = ''));
            return;
        }

        tarjetas.forEach((t) => t.getAnimations().forEach((a) => a.cancel()));

        const antes = new Map(quedan.map((t) => [t, t.getBoundingClientRect()]));

        const salida = salen.map((t) =>
            t
                .animate(
                    [
                        { opacity: 1, transform: 'scale(1)' },
                        { opacity: 0, transform: 'scale(0.94)' },
                    ],
                    { duration: 180, easing: 'ease', fill: 'forwards' }
                )
                .finished.catch(() => {})
        );

        Promise.all(salida).then(() => {
            if (actual !== turno) return;

            salen.forEach((t) => {
                t.style.display = 'none';
                t.getAnimations().forEach((a) => a.cancel());
            });
            entran.forEach((t) => (t.style.display = ''));

            quedan.forEach((t) => {
                const a = antes.get(t);
                const d = t.getBoundingClientRect();
                const dx = a.left - d.left;
                const dy = a.top - d.top;
                if (dx || dy) {
                    t.animate(
                        [
                            { transform: 'translate(' + dx + 'px, ' + dy + 'px)' },
                            { transform: 'none' },
                        ],
                        { duration: 340, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)' }
                    );
                }
            });

            entran.forEach((t) =>
                t.animate(
                    [
                        { opacity: 0, transform: 'translateY(14px) scale(0.96)' },
                        { opacity: 1, transform: 'none' },
                    ],
                    { duration: 340, delay: 80, easing: 'ease', fill: 'backwards' }
                )
            );
        });
    };

    form.addEventListener('change', () => aplicar(true));
    form.addEventListener('submit', (e) => e.preventDefault());
    aplicar(false);
}