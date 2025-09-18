// Sparkle effect on profile photo click
document.addEventListener('DOMContentLoaded', function() {
    const profilePhoto = document.querySelector('.profile-photo');
    if (!profilePhoto) return;

    profilePhoto.addEventListener('click', function(e) {
        for (let i = 0; i < 12; i++) {
            const sparkle = document.createElement('span');
            sparkle.className = 'sparkle';
            sparkle.style.left = (e.offsetX + Math.random() * 60 - 30) + 'px';
            sparkle.style.top = (e.offsetY + Math.random() * 60 - 30) + 'px';
            sparkle.style.background = `radial-gradient(circle, #ff69b4 60%, #fff0fa 100%)`;
            sparkle.style.position = 'absolute';
            sparkle.style.width = sparkle.style.height = (8 + Math.random() * 8) + 'px';
            sparkle.style.borderRadius = '50%';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.opacity = '0.8';
            sparkle.style.zIndex = '10';
            sparkle.style.transition = 'all 0.8s cubic-bezier(.17,.67,.83,.67)';
            profilePhoto.parentElement.appendChild(sparkle);

            setTimeout(() => {
                sparkle.style.opacity = '0';
                sparkle.style.transform = `translateY(-40px) scale(1.5)`;
            }, 50);

            setTimeout(() => {
                sparkle.remove();
            }, 900);
        }
    });
});
