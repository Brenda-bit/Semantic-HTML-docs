<template>
    <article class="py-4">
    <h1>Estrutura principal</h1>
    <p>A estrutura principal da página define as grandes regiões do seu documento/página.
        Nessa estrutura, podemos dividir pelas tags header,nav,main e footer.</p>
    <dl>
        <dt>
          <code>&lt;header&gt;</code>
        </dt> 
          <dd>
            Representa o cabeçalho de uma página ou de uma seção, entretanto, é comumente usado sozinho como o cabeçalho do topo da página.
            Geralmente contém o logotipo do site, título principal, subtítulo ou elementos introdutórios. Dentro dele, pode ter uma tag nav aninhada
            para navegação do site, mas nem sempre é necessário.
          </dd>
         <dt>
          <code>&lt;nav&gt;</code>
         </dt>
         <dd>
           Define um bloco de links de navegação principal (menus, sumários ou breadcrumbs), ou seja, conteúdos que redirecionam para outra página.
          Podem existir vários navs em uma mesma página, como também, não há limitação de local para ele, desde que encapsule itens navegáveis.
         </dd>
         <dt>
          <code>&lt;main&gt;</code>
         </dt>
         <dd>
           Abriga o conteúdo principal e único da página. Deve existir apenas um elemento main por documento, sendo uma tag a parte exclusiva para conteúdos que não se repetem na página, ou seja
           não deve estar dentro de header ou footer.
         </dd>
         <dt>
           <code>&lt;footer&gt;</code>
         </dt>
         <dd>
           Representa o rodapé da página ou de uma seção, sendo comumente usado como rodapé principal da página. Costuma conter informações de copyright, avisos legais, links secundários (navs aninhados) e contatos.
         </dd>
      </dl>
    </article>
</template>