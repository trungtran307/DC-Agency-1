document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Hiệu ứng Intro (Hero Section)
    const tl = gsap.timeline();
    tl.fromTo(".hero-bg", { scale: 1.1 }, { scale: 1, duration: 2, ease: "power2.out" })
      .fromTo(".gs-fade", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power2.out" }, "-=1.5");

    // 2. Active Section Detection (Làm sáng Background Anatomy khi cuộn tới)
    const sections = gsap.utils.toArray('.section');
    sections.forEach((section) => {
        ScrollTrigger.create({
            trigger: section,
            start: "top 50%", // Khi đỉnh section tới giữa màn hình (nơi có Laser)
            end: "bottom 50%",
            onEnter: () => section.classList.add("active"),
            onLeaveBack: () => section.classList.remove("active"),
        });
    });

    // 3. Hiệu ứng Trượt Lên (Fade-In-Up) cho nội dung
    const gsUpElements = gsap.utils.toArray('.gs-up');
    gsUpElements.forEach((el) => {
        gsap.fromTo(el, 
            { y: 50, opacity: 0 },
            { 
                y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 70%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // 4. Hiệu ứng Line Drawing Timeline
    gsap.fromTo(".timeline-line", 
        { height: 0 }, 
        { 
            height: "100%", 
            ease: "none",
            scrollTrigger: {
                trigger: ".timeline-wrapper",
                start: "top 50%",
                end: "bottom 50%",
                scrub: true
            }
        }
    );

    const gsLineElements = gsap.utils.toArray('.gs-line');
    gsLineElements.forEach((el) => {
        const dot = el.querySelector('.timeline-dot');
        const content = el.querySelector('.timeline-content');
        
        const tlLine = gsap.timeline({
            scrollTrigger: {
                trigger: el,
                start: "top 60%",
                toggleActions: "play none none reverse"
            }
        });

        tlLine.fromTo(dot, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" })
              .fromTo(content, { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.2");
    });
});
