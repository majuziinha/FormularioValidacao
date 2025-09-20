const form = document.querySelector('#form');

form.addEventListener('submit', function(e){
    e.preventDefault();

    const fields = [
        {
            id: 'nome',
            validador: nameIsValid
        },
        {
            id: 'ultimo-nome',
            validador: nameIsValid
        },
        {
            id: 'nascimento',
            validador: dateIsValid
        },
        {
            id: 'email',
            validador: emailIsValid
        },
        {
            id: 'senha',
            validador: senhaIsValid
        },
        {
            id: 'confirmar-senha',
            validador: confirmarSenhaIsValid
        },
    ]
    
    const errorIcon = '<i class="fa-solid fa-circle-exclamation"></i>';
    fields.forEach(function(field){
        const input = document.getElementById(field.id);
        const inputValue = input.value;
        const inputBox = input.closest(".input_box");

        const errorSpan = inputBox.querySelector('.error')
        errorSpan.innerHTML = '';

        inputBox.classList.add('valid');
        inputBox.classList.remove('invalid');

        const fieldValidador = field.validador(inputValue);
        if (!fieldValidador.isValid){
            errorSpan.innerHTML = ` ${errorIcon} ${fieldValidador.errorMensagem}`;
            inputBox.classList.add('invalid');
            inputBox.classList.remove('valid');
            return;
        }
    })

    const genero = document.getElementsByName('genero');
    const radioContainer = document.querySelector('.radio_container');
    const radioErrorSpan = radioContainer.querySelector('.error');

    const selectGenero = [...genero].find(input => input.checked);

    if (selectGenero){
        radioContainer.classList.add('valid');
        radioContainer.classList.remove('invalid');
        radioErrorSpan.innerHTML = '';
        return;
    }
     else {
        radioContainer.classList.add('invalid');
        radioContainer.classList.remove('valid');
        radioErrorSpan.innerHTML = ` ${errorIcon} O gênero é obrigatório!`;
        return;
    }





})

function isEmpty(value){
    //retorna um valor True ou False
    return value === "";
}

function nameIsValid(value){
   const validador = {
        isValid: true,
        errorMensagem: null
   }

    if (isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O campo é obrigatório!'
        return validador;
    }

    const min = 3;
    if (value.length < min){
        validador.isValid = false;
        validador.errorMensagem = `O campo deve ter no mínimo ${min} caracteres!`
        return validador;
    }

    const regex = /^[a-zA-Z\u00C0-\u00FF\s]+$/;
    if (!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O campo deve conter apenas letras!';
        return validador;
    }

    return validador;
}

function dateIsValid(value){
    const validador = {
        isValid: true,
        errorMensagem: null
    }

    if (isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O nascimento é obrigatório!';
        return validador;
    }

    const year = new Date(value).getFullYear();
    if (year < 1920 || year > new Date().getFullYear()){
        validador.isValid = false;
        validador.errorMensagem = 'Data Inválida!'
        return validador
    }
    return validador;
}

function emailIsValid(value){
    const validador = {
        isValid: true,
        errorMensagem: null
    }

    if (isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O email é obrigatório!';
        return validador;
    }

    const regex = new RegExp("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$");
    if (!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O email precisa ser válido!';
        return validador;
    }
    return validador;
}

function senhaIsValid(value){
    const validador = {
        isValid: true,
        errorMensagem: null
    }

    if (isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'A senha é obrigatória!';
        return validador;
    }

    const regex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})");
    if (!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem = `
         Sua ssenha deve conter ao menos: <br>
         8 caracteres <br>
         Uma letra maiúscula <br>  
         Uma letra minúscula <br>
         Um número <br>
         Um caractere especial!`;
        return validador;
    }
        return validador;
}

function confirmarSenhaIsValid(value){
    const validador = {
        isValid: true,
        errorMensagem: null
    }

    if (isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'A confirmação de senha é obrigatória!';
        return validador;
    }

    const valorSenha = document.getElementById('senha').value;
    if (valorSenha !== value){
        validador.isValid = false;
        validador.errorMensagem = 'As senhas não coincidem!';
        return validador;
    }
    return validador;
}











const passwordIcons = document.querySelectorAll('.password_icon');

passwordIcons.forEach(icon => {
    icon.addEventListener('click', function(){ 
        const input = icon.parentElement.querySelector('.form_control');
        input.type = input.type === 'password' ? 'text' : 'password';
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
    })
})