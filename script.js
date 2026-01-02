document.addEventListener('DOMContentLoaded', () => {
    const tl = gsap.timeline();

    tl.to("#main-logo", {
        duration: 1.8,
        scale: 0.35,
        top: "55px",
        left: "8%",
        x: "-35%",
        y: "-35%",
        position: "fixed",
        ease: "expo.inOut",
        delay: 0.5
    })
    .to("#loader", { duration: 1, autoAlpha: 0, ease: "power2.inOut" }, "-=1")
    .to("#navbar", { duration: 0.5, autoAlpha: 1, visibility: "visible" }, "-=0.5")
    .to("#hero-img", { duration: 1.5, clipPath: "inset(0 0 0 0%)", ease: "expo.inOut" }, "-=1")
    .to("#hero-text", { duration: 1.2, x: 0, opacity: 1, ease: "power4.out" }, "-=1");
});

<script>
    document.addEventListener('DOMContentLoaded', function() {
        // نحدد حاوية الشعار
        const logoArea = document.querySelector('.logo-area');
        
        if (logoArea) {
            // إضافة كلاس التشغيل لبدء الانيميشن
            setTimeout(() => {
                logoArea.classList.add('loaded');
            }, 100); // تأخير بسيط جداً لإعطاء شعور بالنعومة

            // حركة إضافية: عند النقر على الشعار يقوم بحركة نبض خفيفة
            logoArea.addEventListener('mousedown', function() {
                this.style.transform = 'scale(0.9)';
            });
            logoArea.addEventListener('mouseup', function() {
                this.style.transform = 'scale(1)';
            });
        }
    });
</script>