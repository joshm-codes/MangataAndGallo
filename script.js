(function(){

    function scrollSpy(sectionSelector,navSelector){
        const sections = document.querySelectorAll(sectionSelector);
        const navLinks = document.querySelectorAll(navSelector);

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();

                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if(targetSection){
                targetSection.scrollIntoView({
                    behavior:"smooth",
                    block: 'start'
                });
            }
            });
        });
        let ticking = false;

        window.addEventListener('scroll', () => {
            if(!ticking){
                window.requestAnimationFrame(() => {
                    let current = "";

                    sections.forEach(section => {
                        if(window.scrollY >= section.offsetTop - 150){
                            current = section.id;
                        }
                    });

                    navLinks.forEach(link => {
                        link.classList.toggle('active',
                            link.getAttribute('href') === `#${current}`
                        );
                    });
                    ticking = false;
                });
                ticking = true;
            }
        });

    }

    scrollSpy('.scroll-section','nav li a');

})();