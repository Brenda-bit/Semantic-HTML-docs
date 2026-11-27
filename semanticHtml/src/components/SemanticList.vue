<template>
    <article class="py-4">
    <h1>Listas semânticas</h1>
    <p>Permitem organizar informações de maneiras diferentes, dependendo da relação entre os elementos e forma de exibição.
    </p>
    <dl>
         <dt>
          <code>&lt;ul&gt;</code>
         </dt> 
         <dd>
            Utilizada quando você possui vários itens que não precisam seguir uma ordem específica. Os itens aparecem com marcadores (bolinhas)
         </dd>
         <dt>
          <code>&lt;ol&gt;</code>
         </dt>
         <dd>
           Utilizada quando os itens possuem uma sequência ou ordem importante, isto é, a posição de cada elemento importa, como por exemplo,
           uma lista de afazeres, um tutorial por etapas.
           Os itens geralmente aparecem enumerados, mas podem ser customizados com o atributo type. O atributo type aceita:
           <ul class="mt-4">
            <li>
                 1: números (padrão).
           </li>
           <li>
                 A: letras maiúsculas.
           </li>
           <li>
                 a: letras minúsculas.
           </li>
           <li>
                 I: algarismos romanos maiúsculos.
           </li>
           <li>
                 i: algarismos romanos minúsculos.
           </li>
          </ul>
         </dd>
         <dt>
          <code>&lt;li&gt;</code>
         </dt>
          <dd>
            Representa cada elemento individual dentro de uma lista ul ou ol
          </dd>
         <dt>
          <code>&lt;dl&gt;</code>
         </dt>
         <dd>
          Diferentemente de ul e ol, essa lista não representa simplesmente uma coleção de itens. Ela representa uma coleção de termos e suas respectivas descrições ou valores, 
          como um glossário, por exemplo.Uma dl pode ter vários pares de dt e dd. Também pode ter múltiplas descrições para um mesmo termo.
         </dd>
         <dt>
          <code>&lt;dt&gt;</code>
         </dt>
         <dd>
           Representa o termo ou nome que será descrito dentro de uma dl.
         </dd>  
         <dt>
          <code>&lt;dd&gt;</code>
         </dt>
         <dd>
            Representa a descrição, definição ou valor associado a um ou mais termos dt.
         </dd>
      </dl>
  </article>
</template>