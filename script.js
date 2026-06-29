// Referência ao formulário de contato
const formClienteContato = document.getElementById('clienteContato');

formClienteContato.addEventListener('submit', function(event) {

    // Evita o recarregamento da página, que é o comportamento padrão do form
    event.preventDefault();

    // .trim() remove espaços extras digitados no início/fim dos campos
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validação: nenhum dos três campos pode estar vazio
    if (nome === '' || email === '' || mensagem === '') {
        alert('Atenção: Todos os campos são de preenchimento obrigatório.');
        return;
    }

    // Validação simples de e-mail (só verifica se existe "@")
    if (!email.includes('@')) {
        alert('Atenção: Por favor, insira um endereço de e-mail válido.');
        return;
    }

    alert('Mensagem enviada com sucesso! Obrigado pelo contato, ' + nome + '.');

    formClienteContato.reset();
});