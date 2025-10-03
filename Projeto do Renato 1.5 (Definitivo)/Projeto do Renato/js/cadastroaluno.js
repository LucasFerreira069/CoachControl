document.getElementById('btnVoltar').addEventListener('click', function () {
  window.location.href = 'index.html'
})

document.getElementById('cadastroAlunoForm').addEventListener('submit', function (e) {
  e.preventDefault()

  const alunoData = {
    nome: document.getElementById('nome').value,
    email: document.getElementById('email').value,
    senha: document.getElementById('senha').value,
    dataNascimento: document.getElementById('dataNascimento').value,
    telefone: document.getElementById('telefone').value,
    cpf: document.getElementById('cpf').value,
    genero: document.getElementById('genero').value
  }

  if (!alunoData.nome || !alunoData.email || !alunoData.senha) {
    alert('Por favor, preencha os campos obrigatórios! (Nome, Email e Senha)')
    return
  }

  const senhaValida = validarSenha(alunoData.senha)
  if (!senhaValida.valida) {
    alert(senhaValida.mensagem)
    return
  }

  salvarAluno(alunoData)
})

function validarSenha(senha) {
  const erros = []

  if (!/^[A-Z]/.test(senha)) {
    erros.push('Começar com uma letra maiúscula')
  }

  if (!/\d/.test(senha)) {
    erros.push('Conter pelo menos 1 número')
  }

  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(senha)) {
    erros.push('Conter pelo menos 1 caractere especial')
  }

  if (senha.length < 6) {
    erros.push('Ter pelo menos 6 caracteres')
  }

  if (erros.length > 0) {
    return {
      valida: false,
      mensagem: 'A senha deve atender aos seguintes requisitos:\n\n' + erros.join('\n')
    }
  }

  return { valida: true, mensagem: '' }
}

function salvarAluno(alunoData) {
  try {
    let alunos = JSON.parse(localStorage.getItem('alunos')) || []

    alunoData.cpf = alunoData.cpf.replace(/\D/g, '')
    alunoData.telefone = alunoData.telefone.replace(/\D/g, '')

    const emailExistente = alunos.find(aluno => aluno.email === alunoData.email)
    if (emailExistente) {
      alert('Este email já está cadastrado!')
      return
    }

    const cpfExistente = alunos.find(aluno => aluno.cpf === alunoData.cpf)
    if (cpfExistente) {
      alert('Este CPF já está cadastrado!')
      return
    }

    alunoData.id = Date.now()
    alunoData.dataCadastro = new Date().toISOString()
    alunoData.mensalidadePaga = false

    alunos.push(alunoData)

    localStorage.setItem('alunos', JSON.stringify(alunos))

    alert('Aluno cadastrado com sucesso!')

    document.getElementById('cadastroAlunoForm').reset()

    window.location.href = 'loginaluno.html'

  } catch (error) {
    console.error('Erro ao salvar aluno:', error)
    alert('Ocorreu um erro ao salvar o aluno. Tente novamente.')
  }
}

window.addEventListener('DOMContentLoaded', function () {
  const alunoLogado = localStorage.getItem('alunoLogado')

  if (alunoLogado) {
    window.location.href = 'homealuno.html'
  }
})

document.getElementById('cpf').addEventListener('input', function (e) {
  let cpf = e.target.value.replace(/\D/g, '')
  cpf = cpf.substring(0, 11)
  if (cpf.length > 3) cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2')
  if (cpf.length > 6) cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2')
  if (cpf.length > 9) cpf = cpf.replace(/(\d{3})(\d)/, '$1-$2')
  e.target.value = cpf
})

document.getElementById('telefone').addEventListener('input', function (e) {
  let tel = e.target.value.replace(/\D/g, '')
  tel = tel.substring(0, 11)
  if (tel.length > 0) tel = tel.replace(/(\d{2})(\d)/, '($1) $2')
  if (tel.length > 10) tel = tel.replace(/(\d{5})(\d)/, '$1-$2')
  else if (tel.length > 6) tel = tel.replace(/(\d{4})(\d)/, '$1-$2')
  e.target.value = tel
})