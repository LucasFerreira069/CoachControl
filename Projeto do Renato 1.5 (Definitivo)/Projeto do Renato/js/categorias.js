const form = document.getElementById("cadastroAlunoForm");
const listaAlunos = document.getElementById("listaAlunos");

// Array para armazenar alunos temporariamente
let alunos = [];

// Função para mostrar alunos
function mostrarAlunos() {
    listaAlunos.innerHTML = "";

    if(alunos.length === 0){
        listaAlunos.innerHTML = "<p>Nenhum aluno cadastrado.</p>";
        return;
    }

    alunos.forEach(aluno => {
        const div = document.createElement("div");
        div.classList.add("aluno");

        // Nome do aluno
        const nomeElem = document.createElement("strong");
        nomeElem.textContent = aluno.nome;
        div.appendChild(nomeElem);
        div.appendChild(document.createElement("br"));

        // Separar categorias com split e mostrar cada uma
        const categoriasArray = aluno.categorias.split(",");
        categoriasArray.forEach(cat => {
            const catSpan = document.createElement("span");
            catSpan.classList.add("categoria");
            catSpan.textContent = cat.trim();
            div.appendChild(catSpan);
        });

        listaAlunos.appendChild(div);
    });
}

// Evento de cadastro
form.addEventListener("submit", function(e){
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const categorias = document.getElementById("categorias").value.trim();

    if(nome && categorias){
        // Adiciona aluno ao array temporário
        alunos.push({ nome, categorias });

        // Resetar formulário
        form.reset();

        // Mostrar aluno imediatamente
        mostrarAlunos();
    }
});
