const form = document.querySelector('form');
const Inome = document.querySelector('.nome');
const Isenha = document.querySelector('.senha');
const Iemail = document.querySelector('.email');
const Itel = document.querySelector('.tel');

function cadastrar() {
    console.log(
        JSON.stringify({
            nome: Inome.value,
            senha: Isenha.value,
            email: Iemail.value,
            telefone: Itel.value
        })
    );

    fetch("http://localhost:8080/usuarios",
        {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            method: 'POST',
            body: JSON.stringify({
                nome: Inome.value,
                senha: Isenha.value,
                email: Iemail.value,
                telefone: Itel.value
            })
    })
    .then(function(res) {console.log(res)})
    .catch(function(err) { console.log(err)}) 
};

function limpar() {
    Inome.value = '';
    Isenha.value = '';
    Iemail.value = '';
    Itel.value = '';
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    cadastrar();
    limpar();
});

