import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Interface simples para armazenar cada nota calculada
interface NotaCalculada {
  quantidade: number;
  valor: number;
}

@Component({
  selector: 'app-caixa',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './caixa.html',
  styleUrls: ['./caixa.css']
})
export class CaixaComponent {

  saldo: number = 500; // Saldo inicial do usuário
  notasCalculadas: NotaCalculada[] = []; // Array para armazenar as notas calculadas
  ultimoValorSacado: number = 0;
  mensagem: string = ''; // Mensagem para exibir ao usuário
  restante: number = 0; // Valor restante que não pode ser sacado
  opcaoSelecionada: number = 0; // Opção selecionada no menu (0 = nenhuma, 1 = depositar, 2 = sacar)

  // Array com as notas disponíveis no caixa (igual ao Java)
  notas: number[] = [100, 50, 20, 10, 5, 2];

  depositar(valor: number) {
    if (valor <= 0) {
      this.mensagem = 'Valor deve ser maior que zero!';
      return;
    }

    this.saldo += valor; // Soma o valor depositado ao saldo
    this.mensagem = 'Depósito realizado! Saldo atual: R$ ' + this.saldo;
    this.notasCalculadas = []; // Limpa as notas ao depositar
    this.restante = 0;
  }

  sacar(valor: number) {
    if (valor <= 0) {
      this.mensagem = 'Valor deve ser maior que zero!';
      return;
    }

    if (valor > this.saldo) { // Se o valor do saque for maior que o saldo
      this.mensagem = 'Saldo insuficiente!';
      this.notasCalculadas = [];
      this.restante = 0;
      return;
    }

    // Se houver saldo suficiente
    this.notasCalculadas = []; // Limpa o array de notas
    let restante = valor; // Variável para controlar o que ainda precisa ser sacado

    // Para cada nota no array (igual ao for do Java)
    for (let nota of this.notas) {
      let quantidade = Math.floor(restante / nota); // Calcula quantas notas dessa denominação entregar

      if (quantidade > 0) { // Se precisar entregar pelo menos uma nota
        this.notasCalculadas.push({ quantidade: quantidade, valor: nota }); // Adiciona ao array
        restante = restante % nota; // Atualiza o restante a ser entregue
      }
    }

    this.restante = restante; // Armazena o valor restante

    if (restante > 0) { // Se sobrar algum valor que não pode ser entregue
      this.mensagem = 'Não é possível sacar o valor restante: R$ ' + restante;
    } else { // Se todo o valor foi entregue
      this.saldo -= valor; // Subtrai do saldo o valor sacado
      this.mensagem = 'Saque realizado! Saldo atual: R$ ' + this.saldo;
    }

    this.ultimoValorSacado = valor;
  }

  limparMensagem() {
    this.mensagem = '';
    this.notasCalculadas = [];
    this.restante = 0;
  }
}
