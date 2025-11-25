// script.js - Fase 2
document.addEventListener('DOMContentLoaded', function() {
  const msg = document.getElementById('welcome-msg');
  if (msg) {
    const now = new Date();
    msg.textContent = 'Bem-vindo ao PetShop Feliz — ' + now.toLocaleString();
  }

  const formCadastro = document.getElementById('form-cadastro');
  if (formCadastro) {
    formCadastro.addEventListener('submit', function(e) {
      e.preventDefault();
      if (!formCadastro.checkValidity()) {
        alert('Por favor, preencha todos os campos obrigatórios corretamente.');
        return;
      }
      alert('Cadastro enviado com sucesso! (simulado)');
      formCadastro.reset();
    });
  }

  const formAgenda = document.getElementById('form-agendamento');
  if (formAgenda) {
    formAgenda.addEventListener('submit', function(e) {
      e.preventDefault();
      if (!formAgenda.checkValidity()) {
        alert('Por favor, preencha todos os campos do agendamento.');
        return;
      }
      const servico = document.getElementById('servico').value;
      const data = document.getElementById('data').value;
      const hora = document.getElementById('hora').value;
      const pet = document.getElementById('pet-nome').value;
      const confirm = document.getElementById('confirmacao');
      confirm.innerHTML = `<div class="alert alert-success">Agendamento confirmado: ${servico} para ${pet} em ${data} às ${hora}.</div>`;
      formAgenda.reset();
    });
  }
});
