document.addEventListener('DOMContentLoaded', () => {
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const topFlap = document.getElementById('top-flap');
    const waxSeal = document.getElementById('wax-seal');
    const letterSmall = document.getElementById('letter-small');
    const clickText = document.getElementById('click-text');
    const scene1 = document.getElementById('scene1');
    const scene2 = document.getElementById('scene2');
    const closeBtn = document.getElementById('close-btn');
    const twineContainer = document.getElementById('twine-container');
    const particlesContainer = document.getElementById('particles');
    let isOpened = false;

    // Crear partículas de polvo animadas para el fondo
    function createParticles() {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Asignar color alternativo (rojo/azul) estilo Jian
            if (i % 2 === 0) {
                particle.classList.add('particle-red');
            } else {
                particle.classList.add('particle-blue');
            }
            
            // Tamaño aleatorio
            const size = Math.random() * 4 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            // Posición inicial aleatoria
            particle.style.left = `${Math.random() * 100}vw`;
            particle.style.top = `${Math.random() * 100}vh`;
            
            // Animación aleatoria
            const duration = Math.random() * 10 + 5;
            const delay = Math.random() * 5;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `${delay}s`;
            
            particlesContainer.appendChild(particle);
        }
    }
    
    createParticles();

    // Animación de abrir el sobre
    envelopeWrapper.addEventListener('click', () => {
        if (isOpened) return;
        isOpened = true;

        envelopeWrapper.style.cursor = 'default';
        envelopeWrapper.classList.remove('hover:-translate-y-2');
        clickText.classList.add('fade-out');
        
        // 1. Iniciar Animación 3D de Apertura (Rotar solapa y desvanecer sello y listón)
        envelopeWrapper.classList.add('envelope-opening');
        if (twineContainer) twineContainer.classList.add('fade-out');
        const ribbon = document.getElementById('ribbon');
        if (ribbon) ribbon.classList.add('fade-out');
        
        // 2. Esperar a que la solapa se abra (1.5s) antes de sacar la carta
        setTimeout(() => {
            letterSmall.classList.add('letter-out');
        }, 1200);

        // 3. Sacar la carta hacia arriba
        setTimeout(() => {
            letterSmall.classList.add('letter-out');
        }, 800);

        // 4. Transición a la escena 2 (Carta en pantalla completa)
        setTimeout(() => {
            scene1.classList.add('fade-out');
            scene1.style.transform = 'scale(1.2)'; // Efecto de acercamiento
            
            // OPTIMIZACIÓN MÓVIL: Ocultar páginas traseras durante la transición de opacidad
            // Evita el bug donde Chrome/Brave en móvil "mezclan" la opacidad de los hijos y las páginas se enciman
            document.getElementById('page2').style.display = 'none';
            document.getElementById('page3').style.display = 'none';
            document.getElementById('page4').style.display = 'none';
            
            setTimeout(() => {
                scene2.classList.add('scene2-visible');
                
                // Restaurar las páginas traseras silenciosamente una vez que termina el fade-in (1000ms)
                setTimeout(() => {
                    document.getElementById('page2').style.display = '';
                    document.getElementById('page3').style.display = '';
                    document.getElementById('page4').style.display = '';
                }, 1000);
            }, 300); // Pequeño retraso para que se crucen los fades
            
        }, 1800); // Esperar a que la carta salga
    });

    // Opcional: Botón para cerrar y volver a ver la animación
    closeBtn.addEventListener('click', () => {
        isOpened = false;
        
        // Ocultar carta grande
        scene2.classList.remove('scene2-visible');
        
        // Reiniciar estilos de escena 1
        setTimeout(() => {
            scene1.classList.remove('fade-out');
            scene1.style.transform = 'scale(1)';
            
            // Reiniciar elementos del sobre
            letterSmall.classList.remove('letter-out');
            envelopeWrapper.classList.remove('envelope-opening');
            if (twineContainer) twineContainer.classList.remove('fade-out');
            const ribbon = document.getElementById('ribbon');
            if (ribbon) ribbon.classList.remove('fade-out');
            
            envelopeWrapper.style.cursor = 'pointer';
            envelopeWrapper.classList.add('hover:-translate-y-2');
            clickText.classList.remove('fade-out');
        }, 800);
            
        // Reiniciar páginas de la carta
        setTimeout(() => {
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('page-turned');
            });
        }, 1000);
    });

    // Lógica de Paginación
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    const page3 = document.getElementById('page3');
    const page4 = document.getElementById('page4');

    // Botones Siguiente
    page1.querySelector('.next-btn').addEventListener('click', () => {
        page1.classList.add('page-turned');
        scene2.scrollTop = 0;
    });

    page2.querySelector('.next-btn').addEventListener('click', () => {
        page2.classList.add('page-turned');
        scene2.scrollTop = 0;
    });

    page3.querySelector('.next-btn').addEventListener('click', () => {
        page3.classList.add('page-turned');
        scene2.scrollTop = 0;
    });

    // Botones Atrás
    page2.querySelector('.prev-btn').addEventListener('click', () => {
        page1.classList.remove('page-turned');
        scene2.scrollTop = 0;
    });

    page3.querySelector('.prev-btn').addEventListener('click', () => {
        page2.classList.remove('page-turned');
        scene2.scrollTop = 0;
    });

    page4.querySelector('.prev-btn').addEventListener('click', () => {
        page3.classList.remove('page-turned');
        scene2.scrollTop = 0;
    });

    // Navegación por teclado
    document.addEventListener('keydown', (e) => {
        const isScene1 = !scene2.classList.contains('scene2-visible');
        if (isScene1) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                envelopeWrapper.click();
            }
        } else {
            if (e.key === 'ArrowRight') {
                if (!page1.classList.contains('page-turned')) {
                    page1.querySelector('.next-btn').click();
                } else if (!page2.classList.contains('page-turned')) {
                    page2.querySelector('.next-btn').click();
                } else if (!page3.classList.contains('page-turned')) {
                    page3.querySelector('.next-btn').click();
                }
            } else if (e.key === 'ArrowLeft') {
                if (page3.classList.contains('page-turned')) {
                    page4.querySelector('.prev-btn').click();
                } else if (page2.classList.contains('page-turned')) {
                    page3.querySelector('.prev-btn').click();
                } else if (page1.classList.contains('page-turned')) {
                    page2.querySelector('.prev-btn').click();
                }
            } else if (e.key === 'Escape') {
                closeBtn.click();
            }
        }
    });

    // Navegación táctil (Swipe)
    let touchStartX = 0;
    let touchEndX = 0;

    const pagesContainer = document.getElementById('pages-container');
    pagesContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    pagesContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const threshold = 50; // pixels to trigger swipe
        if (touchEndX < touchStartX - threshold) {
            // Swipe Left -> Siguiente
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
        }
        if (touchEndX > touchStartX + threshold) {
            // Swipe Right -> Atrás
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
        }
    }

    // Lógica para descargar PDF
    const downloadBtn = page4.querySelector('.download-pdf-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            const originalText = downloadBtn.innerHTML;
            downloadBtn.innerHTML = `
                <span class="tracking-wide">Generando...</span>
                <svg class="animate-spin h-4 w-4 text-[#8a2f2f]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            `;
            
            // Obtener las dimensiones exactas de la carta tal cual se ve en pantalla (usando el contenedor para evitar deformaciones 3D)
            const referencePage = document.getElementById('pages-container');
            const pageWidth = referencePage.offsetWidth;
            const pageHeight = referencePage.offsetHeight;
            
            const opt = {
                margin:       0,
                filename:     'Carta_Para_Naomi.pdf',
                image:        { type: 'jpeg', quality: 1.0 }, // Calidad máxima de imagen
                html2canvas:  { scale: 4, useCORS: true, letterRendering: true, scrollY: 0 }, // Escala 4x para nitidez ultra-alta
                // Configurar el PDF para que tenga el tamaño EXACTO en píxeles de la carta en pantalla
                jsPDF:        { unit: 'px', format: [pageWidth, pageHeight], orientation: 'portrait' }
            };

            // Contenedor temporal
            const element = document.createElement('div');
            element.style.width = `${pageWidth}px`;
            element.style.backgroundColor = '#fbf6ec';

            const pageIds = ['page1', 'page2', 'page3', 'page4'];
            pageIds.forEach((id, index) => {
                const originalPage = document.getElementById(id);
                const pageClone = originalPage.cloneNode(true);
                
                // Forzar al clon a tener exactamente las mismas medidas en píxeles que la original
                pageClone.className = "relative flex flex-col bg-oldpaper-light old-paper-texture overflow-hidden";
                pageClone.style.cssText = `width: ${pageWidth}px; height: ${pageHeight}px; display: flex; transform: none; box-shadow: none; margin: 0; padding: 0;`;
                
                // Quitar las sombras de desgaste (círculos difuminados) que html2canvas no renderiza con blur y se ven como manchas sólidas
                pageClone.querySelectorAll('.blur-2xl, .blur-3xl').forEach(el => el.remove());
                
                // Asegurarse de que los adornos se copien correctamente (SVG)
                const adornos = pageClone.querySelector('.adornos-container');
                if (adornos) {
                    adornos.style.cssText = 'position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 10; pointer-events: none; margin: 0; padding: 0;';
                    adornos.innerHTML = document.getElementById('adornos-template').innerHTML;
                    
                    // Forzar posiciones absolutas exactas en píxeles para evitar que html2canvas las desplace
                    const svgs = adornos.querySelectorAll('svg');
                    if (svgs.length >= 4) {
                        svgs[0].style.cssText = 'position: absolute; top: 24px; left: 24px; width: 45px; height: 45px;';
                        svgs[1].style.cssText = 'position: absolute; top: 24px; right: 24px; width: 45px; height: 45px;';
                        svgs[2].style.cssText = 'position: absolute; bottom: 24px; right: 24px; width: 45px; height: 45px;';
                        svgs[3].style.cssText = 'position: absolute; bottom: 24px; left: 24px; width: 45px; height: 45px;';
                    }
                }
                
                const controls = pageClone.querySelector('.absolute.bottom-4');
                if (controls) {
                    controls.remove();
                }

                const pageNum = document.createElement('div');
                pageNum.className = "absolute bottom-8 w-full flex justify-center items-center text-[#8a2f2f] italic text-sm opacity-70 z-20 pointer-events-none";
                pageNum.innerText = `${index + 1} / 4`;
                pageClone.appendChild(pageNum);

                element.appendChild(pageClone);
            });

            // html2pdf toma el elemento desvinculado, lo renderiza y luego lo descarta
            html2pdf().set(opt).from(element).save().then(() => {
                downloadBtn.innerHTML = originalText;
            }).catch(err => {
                console.error(err);
                downloadBtn.innerHTML = originalText;
            });
        });
    }
});
