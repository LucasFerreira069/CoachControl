document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    
    const alunos = JSON.parse(localStorage.getItem('alunos')) || [];
    const aluno = alunos.find(a => a.email === email && a.senha === senha);
    
    if (aluno) {
        localStorage.setItem('alunoLogado', aluno.email);
        alert('Login realizado com sucesso!');
        window.location.href = 'homealuno.html';
    } else {
        alert('Email ou senha incorretos!');
    }
});