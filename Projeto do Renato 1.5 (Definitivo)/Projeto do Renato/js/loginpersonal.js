emailjs.init("CYW78YJ6yIcczh9NN")

document.getElementById('btnVoltar').addEventListener('click', function (e) {
    e.preventDefault()
    window.location.href = 'index.html'
})

document.getElementById('btnCadastro').addEventListener('click', async function (e) {
    e.preventDefault()

    const email = prompt('Para se cadastrar como Personal Trainer, digite seu e-mail:')

    if (!email) {
        alert('Operação cancelada')
        return
    }

    if (!validarEmail(email)) {
        alert('Por favor, insira um e-mail válido!')
        return
    }

    const codigoVerificacao = Math.floor(100000 + Math.random() * 900000)

    const btnOriginal = this.innerHTML
    this.innerHTML = 'Enviando código...'
    this.disabled = true

    let emailEnviado = false

    try {
        const resultado = await emailjs.send(
            "service_r0a6m34",
            "template_n8ggrvl",
            {
                to_email: email,
                codigo: codigoVerificacao
            }
        )

        alert(`Código enviado para: ${email}`)
        emailEnviado = true

    } catch (error) {
        alert(`Erro ao enviar email. Use este código para teste: ${codigoVerificacao}`)
        emailEnviado = true
    }

    if (emailEnviado) {
        const codigoInserido = prompt('Digite o código recebido por email:')

        if (!codigoInserido) {
            alert('Operação cancelada')
            return
        }

        if (codigoInserido === codigoVerificacao.toString()) {
            alert('Email verificado!')
            localStorage.setItem('emailVerificado', email)
            window.location.href = 'cadastroperso.html'
        } else {
            alert('Código inválido!')
        }
    }

    this.innerHTML = btnOriginal
    this.disabled = false
})

document.getElementById('btnEntrar').addEventListener('click', function (e) {
    e.preventDefault()

    const email = document.getElementById('emailInput').value
    const senha = document.getElementById('senhaInput').value

    if (!email || !senha) {
        alert('Por favor, preencha e-mail e senha!')
        return
    }

    const personais = JSON.parse(localStorage.getItem('personais')) || []
    const personal = personais.find(p => p.email === email && p.senha === senha)

    if (personal) {
        localStorage.setItem('personalLogado', email)
        alert('Login realizado com sucesso!')
        window.location.href = 'homepersonal.html'
    } else {
        alert('E-mail ou senha incorretos!')
    }
})

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
}

document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault()
})