---
title: "POO em Java (Parte 2/7): Construtores"
description: "Entendendo construtores de maneira simples."
pubDate: 2026-12-30 16:30
tags: ["aprendizado"]
draft: false
---

O **construtor** serve para garantir que, ao instanciar uma classe, seja obrigatório preencher certos valores logo na criação do objeto.

Pense em abrir uma conta em um banco: você é obrigado a informar seu `nome` e `número de documento` antes da conta existir. O construtor faz exatamente esse papel no código.

## Exemplo na prática

```java
import java.math.BigDecimal;

public class ContaBancaria {
    private String nome;
    private String documento;
    private BigDecimal saldo;

    public ContaBancaria(String nome, String documento) {
        this.nome = nome;
        this.documento = documento;
        this.saldo = BigDecimal.ZERO; // toda conta nasce zerada
    }

    @Override
    public String toString() {
        return "ContaBancaria{nome='" + nome + "', documento='" + documento + "', saldo=" + saldo + "}";
    }
}
```

```java
public class Main {
    public static void main(String[] args) {
        ContaBancaria conta = new ContaBancaria("Roberto", "123123123");
        System.out.println(conta);
    }
}
```

Saída no console:

```java
ContaBancaria{nome='Roberto', documento='123123123', saldo=0}
```

## Erro comum para evitar

Um erro comum é achar que o construtor vazio (`new ContaBancaria()`) continua existindo depois que você cria um construtor com parâmetros. Quando você não escreve nenhum construtor, o Java gera um vazio por padrão, mas assim que você cria o seu, o padrão deixa de existir. Se precisar dos dois, terá que declarar o vazio manualmente.