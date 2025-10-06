document.addEventListener('DOMContentLoaded', function() {

    const cepInput = document.querySelector('input[placeholder^="CEP"]');
    if (cepInput) {
        cepInput.addEventListener('input', function(e) {
            this.value = this.value.replace(/\D/g, '');
        });
    }

    const rgInput = document.querySelector('input[placeholder^="RG"]');
    if (rgInput) {
        rgInput.addEventListener('input', function(e) {
            this.value = this.value.replace(/\D/g, '');
        });
    }
});