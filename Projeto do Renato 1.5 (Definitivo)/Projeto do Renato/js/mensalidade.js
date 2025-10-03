let alunos = [];

document.getElementById("formAluno").addEventListener("submit", function(e){
  e.preventDefault();
  
  let nome = document.getElementById("nome").value.trim();
  let dia = parseInt(document.getElementById("dia").value);
  
  if(nome && dia >= 1 && dia <= 31){
    alunos.push({ nome, dia });
    document.getElementById("formAluno").reset();
    mostrarAlunos();
  }
});

function mostrarAlunos(){
  let lista = document.getElementById("listaAlunos");
  lista.innerHTML = "";

  let ordem = document.getElementById("ordem").value;
  let filtro = document.getElementById("filtro").value;

  // Ordenar nomes
  let alunosOrdenados = [...alunos].sort((a, b) => a.nome.localeCompare(b.nome));
  if(ordem === "desc") alunosOrdenados.reverse();

  let hoje = new Date().getDate();

  // Filtrar com filter()
  let alunosFiltrados = alunosOrdenados.filter(aluno => {
    if(filtro === "todos") return true;
    if(filtro === "em-dia") return aluno.dia >= hoje;
    if(filtro === "atrasado") return aluno.dia < hoje;
  });

  // Exibir lista
  alunosFiltrados.forEach(aluno => {
    let status = aluno.dia >= hoje ? 
      `<span class="em-dia">✅ Em dia</span>` : 
      `<span class="atrasado">❌ Atrasado</span>`;

    lista.innerHTML += `
      <div class="aluno">
        <strong>${aluno.nome}</strong><br>
        Pagamento no dia: ${aluno.dia}<br>
        Status: ${status}
      </div>
    `;
  });
}
document.getElementById("formAluno").addEventListener("submit", function(e){
  e.preventDefault();
  
  let nome = document.getElementById("nome").value.trim();
  let dia = parseInt(document.getElementById("dia").value);
  
  if(nome && dia >= 1 && dia <= 31){
    // Pega alunos do localStorage
    let alunos = JSON.parse(localStorage.getItem("alunos")) || [];
    
    // Adiciona novo aluno
    alunos.push({ nome, dia });
    
    // Salva de volta no localStorage
    localStorage.setItem("alunos", JSON.stringify(alunos));
    
    document.getElementById("formAluno").reset();
    mostrarAlunos();
  }
});

