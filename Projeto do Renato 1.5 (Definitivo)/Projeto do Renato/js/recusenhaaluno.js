emailjs.init("CYW78YJ6yIcczh9NN")

document.getElementById('btnVoltar').addEventListener('click', function (e) {
    e.preventDefault()
    window.location.href = 'loginaluno.html'
})

document.getElementById('btnRecuperar').addEventListener('click', async function (e) {
    e.preventDefault()

    const email = document.getElementById('emailInput').value.trim()

    if (!email) {
        alert('Por favor, digite seu e-mail')
        return
    }

    if (!validarEmail(email)) {
        alert('Por favor, insira um e-mail válido!')
        return
    }

    const alunos = JSON.parse(localStorage.getItem('alunos')) || []
    const aluno = alunos.find(a => a.email === email)

    if (!aluno) {
        alert('E-mail não encontrado no sistema!')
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

        alert(`Código de recuperação enviado para: ${email}`)
        emailEnviado = true

    } catch (error) {
        alert(`Erro ao enviar email. Use este código para teste: ${codigoVerificacao}`)
        emailEnviado = true
    }

    if (emailEnviado) {
        const codigoInserido = prompt('Digite o código recebido por email:')

        if (!codigoInserido) {
            this.innerHTML = btnOriginal
            this.disabled = false
            return
        }

        if (codigoInserido === codigoVerificacao.toString()) {
            // Salvar token de recuperação
            localStorage.setItem('tokenRecuperacao', codigoVerificacao)
            localStorage.setItem('emailRecuperacao', email)
            localStorage.setItem('tempoRecuperacao', Date.now().toString())

            alert('Código verificado! Redirecionando para redefinição de senha...')
            window.location.href = 'redefinirsenha.html'

        } else {
            alert('Código inválido!')
        }
    }

    this.innerHTML = btnOriginal
    this.disabled = false
})

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
}

document.getElementById('recuperarForm').addEventListener('submit', function (e) {
    e.preventDefault()
})