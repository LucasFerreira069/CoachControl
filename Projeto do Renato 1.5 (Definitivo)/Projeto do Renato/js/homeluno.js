const alunoLogadoEmail = localStorage.getItem('alunoLogado')

if (!alunoLogadoEmail) {
  alert('Você não está logado. Faça login para acessar esta página.')
  window.location.href = 'loginaluno.html'
  return ('Usuário não logado')
}


const alunos = JSON.parse(localStorage.getItem('alunos')) || []
const aluno = alunos.find(a => a.email === alunoLogadoEmail)

if (!aluno) {
  alert('Dados do aluno não encontrados. Faça login novamente.')
  localStorage.removeItem('alunoLogado')
  window.location.href = 'loginaluno.html'
  return ('Aluno não encontrado')
}

document.getElementById("nome").textContent = aluno.nome;

const statusMensalidade = document.getElementById("statusMensalidade")
if (typeof aluno.mensalidadePaga === 'undefined') {
  aluno.mensalidadePaga = false;
  const index = alunos.findIndex(a => a.email === alunoLogadoEmail)
  if (index !== -1) {
    alunos[index] = aluno;
    localStorage.setItem('alunos', JSON.stringify(alunos))
  }
}
statusMensalidade.textContent = aluno.mensalidadePaga ? "Paga ✅" : "Pendente ❌"

document.getElementById("btnPagar").addEventListener("click", () => {
  alert("Redirecionando para pagamento...")
  window.location.href = 'pagamento.html'


})

document.getElementById("btnLogout").addEventListener('click', function () {
  localStorage.removeItem('alunoLogado')
  alert('Logout realizado com sucesso!')
  window.location.href = 'index.html'
})

