<template>
    <article class="py-4">
        <section>
            <h1>Mídia e dados com significado</h1>
            <p>Identifica conteúdo visual, informações tabulares(tabelas) e legendas, auxiliando os leitores de tela.
            </p>
        <dl>
         <dt>
            <code>&lt;figure&gt;</code>
         </dt> 
         <dd>
            É utilizado para agrupar um conteúdo que pode ser compreendido independentemente do restante da página, geralmente acompanhado de uma legenda.
            Pode conter:
            <ul class="mt-4">
                <li>
                  Imagens;
                </li>
                <li>
                   Diagramas;
                </li>
                <li>
                   Ilustrações;
                </li>
                <li>
                  Gráficos;
                </li>
                <li>
                  Trechos de código;
                </li>
                <li>
                  Exemplos e outros conteúdos referenciáveis.
                </li>
            </ul>
         </dd>
         <dt>
            <code>&lt;figcaption&gt;</code>
         </dt>
         <dd>
            Representa a legenda ou descrição do conteúdo dentro de um figure.
         </dd>
         <dt>
            <code>&lt;table&gt;</code>
         </dt>
         <dd>
            Representa informações organizadas em linhas e colunas. A tag table pode possuir diversar outras tags no seu interior para organização de cada dado, como por exemplo:
         </dd>
            <section aria-labelledby="resumo-tags" class="mt-3">
            <table class="table table-hover">
            <caption>
                Tags HTML de interação semântica e suas finalidades.
            </caption>
            <thead>
                <tr>
                    <th scope="col">Tag</th>
                    <th scope="col">Finalidade</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><code>&lt;thead&gt;</code></td>
                    <td>Agrupa o cabeçalho da tabela.</td>
                </tr>
                <tr>
                    <td><code>&lt;tbody&gt;</code></td>
                    <td>Agrupa o corpo da tabela.</td>
                </tr>
                <tr>
                    <td><code>&lt;tfoot&gt;</code></td>
                    <td>Agrupa informações finais ou totais.</td>
                </tr>
                <tr>
                    <td><code>&lt;tr&gt;</code></td>
                    <td>Representa uma linha.</td>
                </tr>
                <tr>
                    <td><code>&lt;td&gt;</code></td>
                    <td>Representa uma célula de dados.</td>
                </tr>
                <tr>
                    <td><code>&lt;th&gt;</code></td>
                    <td>Representa uma célula de cabeçalho.</td>
                 </tr>
            </tbody>
            </table>
    </section>
         <dt>
            <code>&lt;caption&gt;</code>
         </dt>
         <dd>
             Define o título ou a legenda de uma tabela.
         </dd>
         <dt>
            <code>&lt;data&gt;</code>
         </dt>
         <dd>
             Usada quando você deseja associar um conteúdo legível para humanos (exibido na tela) a um valor legível por máquina (através do atributo value).
         </dd>
    </dl>
</section>
</article>
</template>