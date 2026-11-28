// document.addEventListener('DOMContentLoaded', function() {
//     document.getElementById('btn-buscar-cep').addEventListener('click', function() {
//         const xhttp = new XMLHttpRequest();
//         const cep = document.getElementById('cep').value;
//         const endpoint = `https://viacep.com.br/ws/${cep}/json`;

//         xhttp.open('GET', endpoint);
//         xhttp.send();
//     })
// })

$(document).ready(function() {
    $('#cep').mask('00000-000');

    $('#btn-buscar-cep').click(function () {
        const cep = $('#cep').val().replace(/\D/g, '');
        if (cep.length !== 8) {
            $('#endereco').val('');
            alert('Digite um CEP válido com 8 números.');
            return;
        }

        const endpoint = `https://viacep.com.br/ws/${cep}/json`;
        const botao = $(this);
        $(botao).find('i').addClass('d-none');
        $(botao).find('span').removeClass('d-none');

        // CÓDIGO SEM AJAX
        // $.ajax(endpoint).done(function(resposta) {
        //     const logradouro = resposta.logradouro;
        //     const bairro = resposta.bairro;
        //     const cidade = resposta.localidade;
        //     const estado = resposta.uf;
        //     const endereco = `${logradouro}, ${bairro} - ${cidade} - ${estado}`;
        //     $('#endereco').val(endereco)

        //     setTimeout(function() {
        //     $(botao).find('i').removeClass('d-none');
        //     $(botao).find('span').addClass('d-none');
        //     }, 500);
        // })

        fetch(endpoint).then(function (resposta) {
            return resposta.json();
        })
        .then(function(json) {
            if (json.erro) {
                $('#endereco').val('');
                alert('CEP não encontrado. Verifique o número digitado.');
                return;
            }

            const logradouro = json.logradouro;
            const bairro = json.bairro;
            const cidade = json.localidade;
            const estado = json.uf;
            const endereco = `${logradouro}, ${bairro} - ${cidade} - ${estado}`;
            $('#endereco').val(endereco);
        })
        .catch(function(erro) {
            alert("Ocorreu um erro ao buscar o endereço, tente novamente mais tarde.")
        })
        .finally(function() {
            setTimeout(function() {
                $(botao).find('i').removeClass('d-none');
                $(botao).find('span').addClass('d-none');
            }, 1000);
        })
    })

    $('#formulario-pedido').submit(function(evento) {
        evento.preventDefault();
        
        if (!$('#nome').val().trim()) {
            alert('Digite o nome.');
            $('#nome').trigger('focus');
            return;
        }

        alert('Enviado com sucesso!');
    })
})