async function listarTodos() {
    const buscaNoBancoDeDados = await fetch('http://localhost:3000/clientes');
    const respostaObtida = await buscaNoBancoDeDados.json();
    console.log(respostaObtida);
    let html = '<table border="1"><tr><th>id</th><th>nome_completo</th><th>data_nascimento</th><th>cpf</th><th>endereco</th></tr>';

    respostaObtida.forEach(cliente => {
        html += `<tr>
        <td>${cliente.id}</td>
        <td>${cliente.nome_completo}</td>
        <td>${cliente.data_nascimento}</td>
        <td>${cliente.cpf}</td>
        <td>${cliente.endereco}</td>
        </tr>`;
    });

    html += '</table>';
    document.getElementById('resultado').innerHTML = html;
}
