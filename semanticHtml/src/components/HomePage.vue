<template>
    <article class="py-4">
    <h1>O que é HTML semântico?</h1>
    <p>Como o HTML possui diversos elementos, há diversas formas de criar conteúdos e páginas,
        no entanto, analisar o HTML semânticamente pode auxilar na organização, manutenção desses conteúdos, como
        também, trazer resultados positivos a sua página: </p>
    <dl>
         <dt>SEO (Mecanismos de Busca):</dt> 
         <dd>O Google e outros robôs entendem melhor qual é o conteúdo principal da sua página, 
         melhorando o ranqueamento.
         </dd>
         <dt> Acessibilidade:</dt>
         <dd>
             Leitores de tela usam essas marcações como um mapa para guiar pessoas com deficiência visual.
         </dd>
    </dl>
    <p>
      Abaixo, poderás ver de forma visual um bom exemplo de uso de como se deve utilizar e organizar sua página de forma semânticamente:
    </p>
    <figure>
        <img class="img-light" src="../assets/LogoLight.png" alt="Diagrama da estrutura de uma página HTML semântica">
        <img class="img-dark" src="../assets/LogoDark.png" alt="Diagrama da estrutura de uma página HTML semântica">
        <figcaption>
        <p>
            Exemplo de organização semântica de uma página web:
            o cabeçalho contém o logotipo e a navegação principal;
            a área central reúne um menu lateral e o conteúdo principal,
            dividido em seções; e o rodapé apresenta links de contato
            e redes sociais.
        </p>
        </figcaption>
    </figure>
    <p>
      Para mais informações de mais outras tags não citadas nessa documentação , clique 
      <a  href="https://developer.mozilla.org/pt-BR/docs/Glossary/Semantics">aqui</a> 
    </p>
    </article>
</template>
<style>

figure {
  margin: 1.5rem 0;
}

figure img {
  display: block;      
  max-width: 100%;      
  height: auto;
  margin: 0 auto;      
}

figcaption {
  text-align: left;    
}

</style>