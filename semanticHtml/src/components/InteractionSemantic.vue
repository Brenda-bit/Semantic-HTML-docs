<template>
    <article class="py-4">
    
        <section>
    
            <h2>Interação semântica</h2>
    
            <p>Permite interação entre o usuário e a página, podendo preencher informações, executar ações, abrir detalhes ou acompanhar o progresso específico.
    
            </p>
    
            <dl>
    
                <dt>
    
                    <code>&lt;form&gt;</code>
    
                </dt>
    
                <dd>
    
                    Define uma área destinada à coleta e ao envio de informações do usuário, basicamente, uma área para um formulário onde o usuário irá fornecer os dados. Principais atributos: - action: endereço para onde os dados serão enviados. - method: método HTTP utilizado
    
                    para enviar os dados, geralmente GET ou POST. Veja um exemplo de form:
    
                    
    
                </dd>
    
                <dt>
    
                        <code>&lt;label&gt;</code>
    
                    </dt>
    
                <dd>
    
                    Define o rótulo de um campo, indicando ao usuário qual informação deve preencher. O atributo for associa o label ao campo pelo id. Isso também melhora a acessibilidade: ao clicar no texto, o campo correspondente recebe foco.
    
                </dd>
    
                <dt>
    
                        <code>&lt;input&gt;</code>
    
                    </dt>
    
                <dd>
    
                    Cria campos de entrada de dados. Seu comportamento muda conforme o atributo type. Alguns tipos comuns: text: texto simples. email: endereço de e-mail. password: senha. checkbox: caixa de seleção. radio: seleção de uma opção entre várias. date: data. number:
    
                    valor numérico.

                    Veja o exemplo:

                     <input type="text" class="form-control mt-4" placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" id="inputId">
    
                </dd>
    
                <dt>
    
                        <code>&lt;button&gt;</code>
    
                    </dt>
    
                <dd>
    
                    Cria um botão que permite executar uma ação, como enviar um formulário ou realizar alguma operação com JavaScript.
    
                    <section>
    
                        <ul class="mt-4">
    
                            <li>
    
                                submit: envia o formulário.
    
                            </li>
    
                            <li>
    
                                button: botão sem comportamento padrão de envio.
    
                            </li>
    
                            <li>
    
                                reset: restaura os campos aos valores iniciais.
    
                            </li>
    
                        </ul>
                        
                        Veja um exemplo: 
                        <button type="button" class="btn btn-primary">Teste</button>
                    </section>
    
                </dd>
    
                <dt>
    
                        <code>&lt;details&gt;</code>
    
                    </dt>
    
                <dd>
    
                    Cria uma área que pode ser expandida ou recolhida pelo usuário. Por padrão, o conteúdo fica escondido até o usuário abrir a área.
    
                </dd>
    
                <dt>
    
                        <code>&lt;summary&gt;</code>
    
                    </dt>
    
                <dd>
    
                    Define o título ou resumo visível de um elemento details. É a parte em que o usuário clica para expandir ou recolher o conteúdo.
    
                </dd>
    
                <dt>
    
                        <code>&lt;dialog&gt;</code>
    
                    </dt>
    
                <dd>
    
                    Representa uma janela de diálogo, como uma caixa de confirmação, aviso ou formulário modal.
    
                </dd>
    
                <dt>
    
                        <code>&lt;progress&gt;</code>
    
                    </dt>
    
                <dd>
    
                    Representa o progresso de uma tarefa em andamento (dinâmica), como um upload ou carregamento. Veja um exemplo abaixo:
                    <section class="mt-4">
                        <progress>
                            <div class="progress">
                                <div class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" style="width: 75%">
                                </div>
                            </div>
                        </progress>
                    </section>
                </dd>
    
                <dt>
    
                        <code>&lt;meter&gt;</code>
    
                    </dt>
    
                <dd>
    
                    Semelhante ao progress, ele exibe um indicador, entretanto, esse valor não é dinâmico, sendo apenas um valor fixo para representar uma escala.
    
                </dd>
    
            </dl>
    
        </section>
    
    </article>
</template>