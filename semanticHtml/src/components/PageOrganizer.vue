<template>
 <article class="py-4">
  <section>
    <h1>Organização do conteúdo</h1>
    <p>Agrupa conteúdo conforme sua função ou independência. Pode ser divido pelas tags section article e aside</p>
    <dl>
         <dt>
            <code>&lt;section&gt;</code>
        </dt> 
         <dd>
            Agrupa conteúdos temáticos relacionados, como por exemplo, um texto dividido em vários blocos de texto sobre um conteúdo específico, sendo dividido em diversas sections (introdução,desenvolvimento e etc). Um section pode estar dentro de article como article pode estar dentro de um section.
         </dd>
         <dt>
            <code>&lt;article&gt;</code>
         </dt>
         <dd>
            Representa uma composição autocontida, independente e reutilizável (no sentido de que seu conteúdo é independente do contexto da página original onde foi criado). Se você "recortar" esse bloco e colá-lo em outro lugar, ele continuará fazendo total sentido por si só.
         </dd>
         <dt>
            <code>&lt;aside&gt;</code>
         </dt>
         <dd>
            Representa uma parte do documento na qual seu conteúdo é indireto ao principal, um conteúdo secundário. 
            É geralmente utilizado para sidebars, onde dependendo do contexto pode ficar dentro da main (se o conteúdo é secundário á uma parte especifica da main)
            ou fora dela (menu sidebar do site como um todo). Pode ter navs aninhados
         </dd>
    </dl>
  </section>
  <section>
        <h2>Section e Article combinados</h2>
        <p>Como citado anteriormente, article e section podem estar aninhados de ambas as formas; um section aninhado em um article e vice versa.</p>
        <section>
            <h3>Article com sections dentro</h3>
            <p>O article é o conteúdo principal e independente (ex: um post de blog ou uma notícia), e as section dentro dele organizam as partes desse mesmo texto.:</p>
            <pre><code>
            &lt;article&gt;
            &lt;h2&gt;Título da Notícia&lt;/h2&gt;
                &lt;section&gt;
                    &lt;h3&gt;Introdução&lt;/h3&gt;
                    &lt;p&gt;Texto introdutório...&lt;/p&gt;
                &lt;/section&gt;
                &lt;section&gt;
                    &lt;h3&gt;Desenvolvimento&lt;/h3&gt;
                    &lt;p&gt;Corpo da notícia...&lt;/p&gt;
                &lt;/section&gt;
            &lt;/article&gt;
            </code></pre>
        </section>
        <section>
            <h3>Sections com article dentro</h3>
            <p>A section define um bloco temático maior da página (ex: "Artigos recentes" ou "Produtos em destaque"), e cada article dentro dela é uma peça individual que faz sentido por si só.</p>
            <pre><code>
        &lt;section&gt;
            &lt;h2&gt;Últimas Postagens&lt;/h2&gt;
            &lt;article&gt;
                &lt;h3&gt;Post 1&lt;/h3&gt;
                &lt;p&gt;Resumo do primeiro post...&lt;/p&gt;
            &lt;/article&gt;
            &lt;article&gt;
            &lt;h3&gt;Post 2&lt;/h3&gt;
            &lt;p&gt;Resumo do segundo post...&lt;/p&gt;
            &lt;/article&gt;
        &lt;/section&gt;
            </code></pre>
        </section>
  </section>
 </article>
</template>