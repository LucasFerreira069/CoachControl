// Pega os alunos do localStorage
const alunos = JSON.parse(localStorage.getItem("alunos")) || [];

function mostrarAlunos() {
    const lista = document.getElementById("listaAlunos");

    if(alunos.length === 0){
        lista.innerHTML = "<p>Nenhum aluno cadastrado.</p>";
        return;
    }

    // Cria HTML apenas com nome, telefone e gênero usando map
    const htmlAlunos = alunos.map(aluno => {
        return `
            <div class="aluno">
                <strong>${aluno.nome}</strong><br>
                Telefone: ${aluno.telefone}<br>
                Gênero: ${aluno.genero}
            </div>
        `;
    }).join(""); // join transforma array em string única

    lista.innerHTML = htmlAlunos;
}

// Mostrar ao carregar a página
mostrarAlunos();
