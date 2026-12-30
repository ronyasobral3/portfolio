---
title: "POO em Java (Parte 1/7): Classes e Objetos"
description: "Entendendo classes e objetos de maneira simples."
pubDate: 2026-12-30 15:30
tags: ["aprendizado"]
draft: false
---

Classes são como o molde de um objeto. Você pode ter o molde de um carro com seus atributos (características), como `cor`, `ano` e `modelo`, e seus **métodos** (ações), como `ligar`, `acelerar` e `frear`.

Já o **objeto** é a classe instanciada (criada na memória) é quando construímos um carro de verdade a partir desse molde.

## Exemplo na prática

```java
public class Carro {
    public String cor;
    public int ano;
    public String modelo;

    public void ligar() {
        System.out.println("Ligado!");
    }
    public void acelerar() {
        System.out.println("Acelerando!");
    }
    public void frear() {
        System.out.println("Freando!");
    }
    // Método opcional para imprimir os dados formatados
    @Override
    public String toString() {
        return "Carro{cor='" + cor + "', ano=" + ano + ", modelo='" + modelo + "'}";
    }
}
```

```java
public class Main {
    public static void main(String[] args) {
        Carro carro1 = new Carro();

        carro1.modelo = "Fiat Palio";
        carro1.cor = "Cinza";
        carro1.ano = 2003;

        System.out.println(carro1);

        carro1.ligar();
        carro1.acelerar();
        carro1.frear();
    }
}
```

Saída no console:

```java
Carro{cor='Cinza', ano=2003, modelo='Fiat Palio'}
Ligado!
Acelerando!
Freando!
```

## Erro comum para evitar

Muita gente confunde **classe** com **objeto** e acha que mudar o `carro1` vai alterar o valor do carro2. Na verdade, cada **objeto** é uma instância à parte na memória.