//Escreva um programa contendo uma Collection Queue (Fila) de Objetos do tipo string, para organizar uma fila por ordem de chegada dos Clientes de um Banco. O programa deverá ter um Menu que aceitará as opções 0, 1, 2 e 3:
//1: Adicionar um novo Cliente na fila. Deve solicitar o nome do Cliente.
//2: Listar todos os Clientes na fila
//3: Chamar (retirar) uma pessoa da fila 
//0: O programa deve ser finalizado. 
//Caso a fila esteja vazia, o programa deverá informar que a fila está vazia ao tentar retirar (chamar) um cliente da fila.

import { Queue } from "./Queue";
import read from "readline-sync";

const fila = new Queue<string>();
let continuar: boolean = true;
let opcao: number;

do {
    console.log("*************************************************");
console.log("");
console.log("      1 - Adicionar Cliente na Fila");
console.log("      2 - Listar todos os Clientes");
console.log("      3 - Retirar Cliente da Fila");
console.log("      0 - Sair");
console.log("");
console.log("*************************************************");
console.log("");
console.log("Entre com a opção desejada: ");

opcao = read.questionInt();

console.log(opcao);

switch(opcao) {
    case 1:
        let nome: string = read.question('Digite o seu nome: ');
        fila.enqueue(nome);
        console.log('----------------------------');
        console.log(`Cliente ${nome} entrou na fila.`);
        break;

    case 2:
        if (fila.isEmpty()) {
            console.log("A fila esta vazia.");
        } else {
            console.log("Cliente na fila: ");
            fila.printQueue();
        }
        break;

    case 3:
        if (fila.isEmpty()) {
            console.log("A fila está vazia, não há clientes para chamar.");
        } else {
            let clienteChamado = fila.dequeue();
            console.log(`Cliente chamado: ${clienteChamado}`);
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

