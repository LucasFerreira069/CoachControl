document.getElementById('formRedefinir').addEventListener('submit', function (e) {
    e.preventDefault()

    const novaSenha = document.getElementById('novaSenha').value
    const confirmarSenha = document.getElementById('confirmarSenha').value
    const email = localStorage.getItem('emailRecuperacao')
    const token = localStorage.getItem('tokenRecuperacao')
    const tempo = parseInt(localStorage.getItem('tempoRecuperacao'))

    if (!email || !token) {
        alert('Sessão expirada. Por favor, solicite nova recuperação.')
        window.location.href = 'recuperarsenha.html'
        return
    }

    if (Date.now() - tempo > 10 * 60 * 1000) {
        alert('Código expirado. Por favor, solicite nova recuperação.')
        localStorage.removeItem('emailRecuperacao')
        localStorage.removeItem('tokenRecuperacao')
        localStorage.removeItem('tempoRecuperacao')
        window.location.href = 'recuperarsenha.html'
        return
    }

    if (novaSenha !== confirmarSenha) {
        alert('As senhas não coincidem!')
        return
    }

    if (!validarSenha(novaSenha)) {
        alert('A senha deve:\n- Começar com letra maiúscula\n- Ter pelo menos 1 número\n- Ter 1 caractere especial\n- Ter no mínimo 6 caracteres')
        return
    }

    const alunos = JSON.parse(localStorage.getItem('alunos')) || []
    const alunoIndex = alunos.findIndex(a => a.email === email)

    if (alunoIndex !== -1) {
        alunos[alunoIndex].senha = novaSenha
        localStorage.setItem('alunos', JSON.stringify(alunos))
        localStorage.removeItem('emailRecuperacao')
        localStorage.removeItem('tokenRecuperacao')
        localStorage.removeItem('tempoRecuperacao')

        alert('Senha redefinida com sucesso! Faça login com sua nova senha.')
        window.location.href = 'loginaluno.html'
    } else {
        alert('Erro: usuário não encontrado.')
    }
})

function validarSenha(senha) {
    const comecaMaiuscula = /^[A-Z]/.test(senha)
    const temNumero = /\d/.test(senha)
    const temEspecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(senha)
    const temMinimo = senha.length >= 6

    return comecaMaiuscula && temNumero && temEspecial && temMinimo
}