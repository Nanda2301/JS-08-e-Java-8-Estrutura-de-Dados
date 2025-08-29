//Escreva um programa contendo uma Collection Stack (Pilha) de Objetos string, para organizar a retirada de livros de uma pilha. O programa deverá ter um Menu que aceitará as opções 0, 1, 2 e 3:
//1: Adicionar um novo livro na pilha. Deve solicitar o nome do livro.
//2: Listar todos os livros da Pilha
//3: Retirar um livro da pilha 
//0: O programa deve ser finalizado. 
//Caso a pilha esteja vazia, ao tentar retirar um livro da pilha, o programa deverá informar que a pilha está vazia.

import { Stack } from "./Stack";
import read from "readline-sync";

const pilha = new Stack<string>();
let continuar: boolean = true;
let opcao: number;

do {
    console.log("*************************************************");
console.log("");
console.log("      1 - Adicione o nome do livro");
console.log("      2 - Listar todos os livros");
console.log("      3 - Retirar um livro da pilha");
console.log("      0 - Sair");
console.log("");
console.log("*************************************************");
console.log("");
console.log("Entre com a opção desejada: ");

opcao = read.questionInt();

console.log(opcao);

switch(opcao) {
    case 1:
        let nome: string = read.question('Digite o nome do livro: ');
        pilha.push(nome);
        console.log('----------------------------');
        console.log(`Livro ${nome} entrou na pilha.`);
        break;

    case 2:
        if (pilha.isEmpty()) {
            console.log("A pilha esta vazia.");
        } else {
            console.log("A livros na pilha: ");
            pilha.printStack();
        }
        break;

    case 3:
        if (pilha.isEmpty()) {
            console.log("A fila está vazia, não há clientes para chamar.");
        } else {
            let livroRetirado = pilha.pop();
            console.log(`Livro retirado: ${livroRetirado}`);
        }
        break;

    case 0:
        console.log('Você está saindo do sistema');
        continuar = false
        break;

    default:
        console.log('Opção inválida!')
}

console.log(""); // espaço entre as execuções
} while(continuar);

