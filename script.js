const promoCodeInput = document.getElementById('promo-code');
const applyButton = document.getElementById('apply-discount');
const promoMessage = document.getElementById('promo-message');

applyButton.addEventListener('click', () => {
    const code = promoCodeInput.value.trim().toUpperCase();

    // Reset classes
    promoMessage.classList.remove('neon-green', 'neon-red');

    if (!code) {
        promoMessage.textContent = 'Будь ласка, введіть промокод.';
        promoMessage.classList.add('neon-red');
        return;
    }

    if (code === 'LOGIKA20') {
        promoMessage.textContent = 'Промокод застосовано! Ви отримали 20% знижку.';
        promoMessage.classList.add('neon-green');
    } else {
        promoMessage.textContent = 'Невірний промокод. Спробуйте Ще раз.';
        promoMessage.classList.add('neon-red');
    }
});