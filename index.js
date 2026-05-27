const servico = document.getElementById("servico");
const valor = document.getElementById("valor");

servico.addEventListener("change", function () {
  let preco = servico.value;

  valor.innerHTML = `Valor Estimado: R$ ${preco},00`;
});

function enviarPedido() {
  let nome = document.getElementById("nome").value;

  let email = document.getElementById("email").value;

  let preco = servico.value;

  if (nome === "" || email === "") {
    alert("Preencha todos os campos!");
  } else {
    alert(
      `Obrigado, ${nome}! Seu orçamento de R$ ${preco},00 foi enviado com sucesso!`,
    );
  }
}

