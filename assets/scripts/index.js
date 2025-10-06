document.getElementById('avancar').addEventListener('click', function() {

    const inputs = document.querySelectorAll('.input-usuario');
    const nome = inputs[0].value.trim();
    const email = inputs[1].value;
    const telefone = inputs[2].value.replace(/\D/g, '');
    const senha = document.getElementById('senha-usuario').value;

    const temArroba = email.includes('@');
    const temMaiuscula = /[A-Z]/.test(senha);
    const tamanhoValido = senha.length <= 12;

    if (nome === '') {
        alert('Seu nome deve ser preenchido');
    } else if (!temArroba) {
        alert('Email incorreto');
    } else if (telefone.length !== 11) {
        alert('Numero de telefone inválido. Deve conter 11 dígitos.');
    } else if (!temMaiuscula) {
        alert('A senha deve conter pelo menos uma letra maiúscula.');
    } else if (!tamanhoValido) {
        alert('A senha deve ter no máximo 12 caracteres.');
    } else {
        window.location.href = './pages/dados.html';
    }
});

const nomeInput = document.querySelectorAll('.input-usuario')[0];
nomeInput.addEventListener('input', function(e) {
    this.value = this.value.replace(/[0-9]/g, '');
});

document.addEventListener('DOMContentLoaded', function() {

    const numeroInput = document.querySelector('input[placeholder^="Numero"]');
    if (numeroInput) {
        numeroInput.addEventListener('input', function(e) {
            this.value = this.value.replace(/\D/g, '');
        });
    }
});