// Programa: Gerenciador de Lista de Nomes (versão sem loop infinito)
let nomes = [];

function menu() {
  const opcao = prompt(
    "=== Gerenciador de Lista de Nomes ===\n" +
    "1 - Adicionar nome\n" +
    "2 - Filtrar nomes por letra inicial\n" +
    "3 - Buscar nome específico\n" +
    "4 - Transformar nomes em MAIÚSCULAS\n" +
    "5 - Verificar se todos os nomes têm mais de 3 caracteres\n" +
    "6 - Sair\n\n" +
    "Escolha uma opção (1 a 6):"
  );

  switch (opcao) {
    case "1":
      const novoNome = prompt("Digite o nome que deseja adicionar:");
      nomes.push(novoNome);
      console.log("Lista atualizada:", nomes);
      break;

    case "2":
      const letra = prompt("Digite a letra inicial para filtrar:");
      const filtrados = nomes.filter(nome => nome.toLowerCase().startsWith(letra.toLowerCase()));
      console.log("Nomes filtrados:", filtrados);
      break;

    case "3":
      const busca = prompt("Digite o nome que deseja encontrar:");
      const encontrado = nomes.find(nome => nome.toLowerCase() === busca.toLowerCase());
      if (encontrado) {
        console.log(`Nome encontrado: ${encontrado}`);
      } else {
        console.log("Nome não encontrado na lista.");
      }
      break;

    case "4":
      const maiusculos = nomes.map(nome => nome.toUpperCase());
      console.log("Nomes em maiúsculas:", maiusculos);
      break;

    case "5":
      const todosValidos = nomes.every(nome => nome.length > 3);
      console.log("Todos os nomes têm mais de 3 caracteres?", todosValidos);
      break;

    case "6":
      console.log("Saindo do programa...");
      alert("Encerrando o gerenciador de nomes.");
      return; // encerra a função sem chamar novamente

    default:
      console.log("⚠️ Opção inválida! Escolha apenas entre os números 1 e 6.");
      alert("⚠️ Opção inválida! Escolha apenas entre os números 1 e 6.");
  }

  console.log("-----------------------------------");

  // Chama novamente o menu após executar a opção
  setTimeout(menu, 100);
}

// Inicia o programa
menu();
