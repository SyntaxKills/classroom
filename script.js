'use strict';

const TOTAL_QUESTIONS = 18;
const LEVELS = [
  { label: 'Fácil', field: 'easy', count: 6 },
  { label: 'Médio', field: 'intermediate', count: 6 },
  { label: 'Difícil', field: 'hard', count: 6 }
];

const CURRICULUM = {
      'Gestão de Projetos': {
        summary: 'Planejamento, gerenciamento de projetos, cronogramas, objetivos, escopo, organização, riscos, metodologias ágeis, Scrum e acompanhamento de equipes.',
        topics: [
          {
            topic: 'Objetivos, Escopo e Organização',
            concept: 'Alinhar objetivos claros, definir escopo e organizar responsabilidades evitam desvios e ambiguidade na equipe.',
            easy: {
              question: 'O que define o escopo de um projeto?',
              options: ['O conjunto de entregas, funcionalidades e trabalhos que serão realizados (e o que fica fora dele)', 'A linguagem de programação obrigatória do servidor', 'O histórico salarial da equipe', 'A cor do tema da interface'],
              correctIndex: 0,
              explanation: 'O escopo delimita o que o projeto deve entregar e ajuda a evitar inclusões não planejadas fora do acordo.'
            },
            intermediate: {
              question: 'O que é scope creep (expansão não controlada de escopo) e qual seu impacto típico?',
              options: ['Adição contínua de requisitos sem ajuste de prazo, custo ou recursos, pressionando entregas e qualidade', 'A redução voluntária de funcionalidades para antecipar o lançamento', 'A documentação formal de riscos antes do início', 'O encerramento antecipado do projeto por conclusão total'],
              correctIndex: 0,
              explanation: 'Scope creep ocorre quando novas demandas entram sem avaliação de impacto em cronograma, esforço e recursos, comprometendo o planejamento.'
            },
            hard: {
              question: 'Durante o desenvolvimento de um sistema, um stakeholder solicita três novas telas fora do escopo inicial exigindo manter a mesma data de entrega e a mesma equipe. Qual postura de gestão é mais adequada?',
              options: ['Avaliar esforço e impacto, apresentar opções de priorização/troca de escopo ou ajuste de prazo e registrar a decisão', 'Aceitar tudo silenciosamente e reduzir os testes sem avisar', 'Ignorar o stakeholder sem responder', 'Cancelar o cronograma e reiniciar do zero'],
              correctIndex: 0,
              explanation: 'Gerir mudanças de escopo exige transparência sobre impactos em prazo, esforço e qualidade, apoiando decisões conscientes com as partes interessadas.'
            }
          },
          {
            topic: 'Planejamento e Cronogramas',
            concept: 'Planejar etapas, dependências e marcos permite acompanhar prazos, gargalos e progresso real.',
            easy: {
              question: 'Qual é a utilidade principal de um cronograma de projeto?',
              options: ['Organizar atividades, estimativas, dependências e prazos/marcos ao longo do tempo', 'Substituir a comunicação diária entre os integrantes', 'Garantir que nenhuma tarefa atrase sem acompanhamento', 'Armazenar o código-fonte do sistema'],
              correctIndex: 0,
              explanation: 'O cronograma estrutura a sequência de atividades, dependências e marcos para acompanhar o andamento temporal do projeto.'
            },
            intermediate: {
              question: 'O que caracteriza o caminho crítico de um cronograma?',
              options: ['A sequência de tarefas dependentes que determina a menor duração total possível do projeto', 'As tarefas menos importantes que podem ser adiadas indefinidamente', 'Apenas as reuniões semanais de acompanhamento', 'As atividades executadas fora do projeto'],
              correctIndex: 0,
              explanation: 'Atrasos em atividades do caminho crítico tendem a atrasar a data final do projeto, pois não possuem folga total.'
            },
            hard: {
              question: 'Uma etapa de integração depende da conclusão do módulo de autenticação, que sofreu atraso de quatro dias. Qual ação de acompanhamento é mais eficaz?',
              options: ['Reavaliar dependências, replanejar tarefas paralelas ou realocar esforço onde possível e comunicar o novo impacto no cronograma', 'Ocultar o atraso até o dia da entrega final', 'Marcar a tarefa como concluída antes dos testes', 'Remover a etapa de integração do plano'],
              correctIndex: 0,
              explanation: 'Acompanhamento efetivo envolve atualizar dependências, recalcular impactos e comunicar com antecedência para tomar ações corretivas.'
            }
          },
          {
            topic: 'Gestão de Riscos',
            concept: 'Identificar, analisar e tratar riscos reduz a probabilidade ou o impacto de eventos incertos sobre o projeto.',
            easy: {
              question: 'Qual é a diferença entre um risco e um problema já ocorrido em um projeto?',
              options: ['Risco é um evento incerto futuro que pode impactar o projeto; problema é algo que já aconteceu e exige ação imediata', 'Risco é sempre positivo e problema é sempre técnico', 'Não há diferença entre ambos', 'Problema ocorre apenas no encerramento do projeto'],
              correctIndex: 0,
              explanation: 'Riscos representam incertezas potenciais futuras, enquanto problemas são eventos concretos já instalados que precisam ser resolvidos.'
            },
            intermediate: {
              question: 'Ao avaliar riscos, por que costuma-se analisar tanto a probabilidade quanto o impacto?',
              options: ['Para priorizar os riscos mais críticos e focar respostas preventivas ou de contingência onde o dano potencial é maior', 'Para eliminar a necessidade de registrar o risco', 'Porque apenas a probabilidade importa em projetos de TI', 'Para calcular o número de linhas de código'],
              correctIndex: 0,
              explanation: 'Cruzar probabilidade e impacto ajuda a classificar severidade e definir quais riscos merecem acompanhamento próximo e plano de contingência.'
            },
            hard: {
              question: 'A equipe identifica o risco de indisponibilidade temporária de uma API externa durante os testes finais. Qual plano combina prevenção e contingência?',
              options: ['Criar mocks/ambiente de simulação para testes antecipados e definir fallback ou contingência caso o serviço externo oscile', 'Esperar a véspera da entrega para testar a integração pela primeira vez', 'Ignorar o risco por depender de terceiros', 'Interromper todas as outras tarefas do projeto'],
              correctIndex: 0,
              explanation: 'Preparar mocks para testes antecipados e planos de contingência reduz o impacto caso a dependência externa enfrente instabilidade.'
            }
          },
          {
            topic: 'Metodologias Ágeis e Scrum',
            concept: 'Abordagens ágeis favorecem entregas incrementais, feedback contínuo, adaptação e colaboração.',
            easy: {
              question: 'No Scrum, qual é o objetivo principal de uma Sprint?',
              options: ['Desenvolver um incremento de produto funcional e potencialmente entregável dentro de um período fixo (timebox)', 'Planejar todo o ano fiscal da empresa sem entregas intermediárias', 'Substituir o Product Backlog por uma planilha estática', 'Realizar apenas reuniões de documentação'],
              correctIndex: 0,
              explanation: 'A Sprint é um ciclo de duração fixa no qual a equipe trabalha para entregar um incremento útil alinhado ao objetivo da Sprint.'
            },
            intermediate: {
              question: 'Qual é a diferença entre Sprint Review e Sprint Retrospective no Scrum?',
              options: ['Sprint Review inspeciona o incremento entregue e coleta feedback; Retrospective inspeciona o processo e a forma de trabalho da equipe para melhorias', 'Sprint Review é diária e Retrospective acontece apenas no fim do ano', 'Ambas servem apenas para atribuir notas individuais', 'Retrospective define o preço do produto no mercado'],
              correctIndex: 0,
              explanation: 'A Review foca no resultado/incremento do produto; a Retrospective foca em como a equipe trabalhou e em melhorias para a próxima Sprint.'
            },
            hard: {
              question: 'Em uma equipe ágil, itens do Sprint Backlog ficam frequentemente parados em "Em andamento" até o último dia da Sprint, gerando correria e entregas incompletas. Qual prática ajuda a melhorar o fluxo?',
              options: ['Limitar o trabalho em andamento (WIP), priorizar concluir itens iniciados e quebrar tarefas grandes em partes menores', 'Aumentar ainda mais o número de tarefas iniciadas simultaneamente', 'Eliminar as revisões de progresso durante a Sprint', 'Exigir que um único desenvolvedor faça todas as etapas sozinho'],
              correctIndex: 0,
              explanation: 'Reduzir o paralelismo excessivo (WIP) e fatiar entregas facilita concluir itens com qualidade ao longo da Sprint em vez de acumular tudo no fim.'
            }
          },
          {
            topic: 'Acompanhamento de Equipes e Comunicação',
            concept: 'Acompanhar equipes envolve clareza de papéis, visibilidade do progresso, resolução de impedimentos e comunicação objetiva.',
            easy: {
              question: 'Qual é o propósito de acompanhar impedimentos durante o andamento de um projeto?',
              options: ['Remover bloqueios técnicos, operacionais ou de comunicação que impedem o avanço das tarefas', 'Controlar o tempo de digitação de cada membro', 'Impedir que a equipe converse sobre dificuldades', 'Substituir o plano de testes'],
              correctIndex: 0,
              explanation: 'Identificar e resolver impedimentos rapidamente evita gargalos e mantém o fluxo de trabalho saudável.'
            },
            intermediate: {
              question: 'Por que quadros visuais (como Kanban) ajudam no acompanhamento diário da equipe?',
              options: ['Tornam visível o estado das tarefas, gargalos e prioridades em tempo real para todos', 'Substituem o controle de versão do código', 'Garantem que nenhuma tarefa tenha estimativa', 'Eliminam a necessidade de definir critérios de conclusão'],
              correctIndex: 0,
              explanation: 'Quadros visuais aumentam a transparência do fluxo de trabalho e facilitam identificar onde as tarefas estão acumulando.'
            },
            hard: {
              question: 'Dois integrantes da equipe estão com dúvidas recorrentes sobre critérios de aceite de funcionalidades, gerando retrabalho. Qual medida de acompanhamento resolve a raiz do problema?',
              options: ['Alinhar critérios de aceite claros e documentados antes do início da implementação e revisar junto à equipe', 'Cobrar maior velocidade sem esclarecer os requisitos', 'Proibir perguntas entre os membros da equipe', 'Reverter commits aleatoriamente sem critério'],
              correctIndex: 0,
              explanation: 'Critérios de aceite claros e compartilhados antes da execução reduzem ambiguidade e retrabalho durante o desenvolvimento e validação.'
            }
          }
        ,
  {
    topic: 'PMI, PMBOK, restrições e governança',
    concept: 'A gestão de projetos utiliza boas práticas, processos e áreas de conhecimento para equilibrar escopo, prazo, custo, qualidade, riscos e recursos.',
    easy: {
      question: 'Qual é a finalidade principal do PMBOK no gerenciamento de projetos?',
      options: ['Reunir boas práticas, conceitos e orientações que apoiam o gerenciamento de projetos', 'Substituir integralmente o planejamento estratégico da organização', 'Definir uma única metodologia obrigatória para qualquer projeto', 'Executar automaticamente todas as tarefas da equipe'],
      correctIndex: 0,
      explanation: 'O PMBOK organiza conhecimentos e boas práticas de gerenciamento; não é, por si só, uma metodologia única e obrigatória.'
    },
    intermediate: {
      question: 'Um projeto sofre aumento de escopo sem alteração do prazo ou dos recursos. Qual conceito ajuda a explicar o risco dessa decisão?',
      options: ['Restrições ou equilíbrio entre escopo, prazo e custo, pois mudanças em uma dimensão afetam as demais', 'Independência total entre as restrições do projeto', 'Eliminação da necessidade de controle de mudanças', 'Conversão automática do projeto em operação contínua'],
      correctIndex: 0,
      explanation: 'As restrições são interdependentes: ampliar o escopo pode exigir mais tempo, recursos ou custos, além de afetar qualidade e riscos.'
    },
    hard: {
      question: 'Uma organização mantém vários projetos relacionados a um mesmo objetivo estratégico e precisa coordenar benefícios e dependências entre eles. Qual estrutura de gerenciamento é mais adequada?',
      options: ['Programa, que coordena projetos relacionados para obter benefícios e controle integrados', 'Operação, pois todo conjunto de projetos é uma atividade repetitiva', 'Tarefa isolada, sem coordenação entre iniciativas', 'Somente uma lista de atividades sem governança'],
      correctIndex: 0,
      explanation: 'Um programa agrupa projetos relacionados e coordena suas interdependências para alcançar benefícios que seriam mais difíceis de obter separadamente.'
    }
  }
        ]
      },
      'DevOps': {
        summary: 'DevOps, integração e entrega contínua (CI/CD), Git, GitHub, versionamento, automação, colaboração em equipe, implantação e ciclo de desenvolvimento de software.',
        topics: [
          {
            topic: 'Cultura DevOps e Ciclo de Desenvolvimento',
            concept: 'DevOps aproxima desenvolvimento e operações para entregar software com frequência, qualidade, automação e feedback contínuo.',
            easy: {
              question: 'Qual é o objetivo central da abordagem DevOps no ciclo de desenvolvimento de software?',
              options: ['Integrar práticas de desenvolvimento e operação para entregar mudanças com mais frequência, confiabilidade e feedback rápido', 'Separar totalmente as equipes para que nunca conversem', 'Eliminar testes automatizados e monitoramento', 'Fazer deploy manual apenas uma vez por ano'],
              correctIndex: 0,
              explanation: 'DevOps promove colaboração, automação e ciclos curtos de entrega e feedback entre desenvolvimento e operação.'
            },
            intermediate: {
              question: 'Como a redução do tamanho dos lotes de alterações (mudanças menores e frequentes) beneficia o ciclo de software?',
              options: ['Facilita identificar a origem de falhas, reduz o risco de integrações complexas e acelera o feedback', 'Aumenta a chance de conflitos gigantescos no final do semestre', 'Elimina a necessidade de revisar código', 'Impede o uso de controle de versão'],
              correctIndex: 0,
              explanation: 'Mudanças incrementais e frequentes tornam mais simples diagnosticar problemas, reverter falhas e validar comportamentos.'
            },
            hard: {
              question: 'Uma equipe entrega pacotes enormes acumulados por dois meses, gerando deploys longos e falhas frequentes em produção. Qual mudança estrutural alinha o fluxo às práticas DevOps?',
              options: ['Adotar entregas incrementais menores, integração contínua automatizada, testes recorrentes e pipelines padronizadas', 'Aumentar o intervalo entre releases para seis meses sem automação', 'Executar alterações diretamente no servidor em produção sem registro', 'Remover ambientes de teste'],
              correctIndex: 0,
              explanation: 'Ciclos menores combinados com automação de build, testes e deploy reduzem atrito, risco e tempo de recuperação.'
            }
          },
          {
            topic: 'Git, GitHub e Versionamento',
            concept: 'Git rastreia o histórico de versões e GitHub apoia colaboração, revisão de código, branches e pull requests.',
            easy: {
              question: 'Qual é a diferença entre um repositório local no Git e um repositório remoto no GitHub?',
              options: ['O repositório local fica na máquina do desenvolvedor; o remoto fica hospedado em servidor (como GitHub) para sincronização e colaboração', 'O repositório local não salva histórico de commits', 'O GitHub substitui a necessidade de ter Git instalado', 'Ambos são exatamente a mesma pasta no disco'],
              correctIndex: 0,
              explanation: 'O Git mantém o histórico localmente e permite sincronizar branches e commits com repositórios remotos como os do GitHub.'
            },
            intermediate: {
              question: 'Qual fluxo de trabalho colaborativo é comum ao desenvolver uma nova funcionalidade no Git e GitHub?',
              options: ['Criar uma branch a partir da branch principal, fazer commits, enviar ao remoto e abrir um Pull Request para revisão', 'Editar arquivos diretamente no servidor de produção sem commit', 'Apagar o histórico inteiro a cada nova tarefa', 'Usar sempre force push sobre a branch principal compartilhada'],
              correctIndex: 0,
              explanation: 'Trabalhar em branches dedicadas e revisar por Pull Request permite testar, discutir mudanças e integrar com mais segurança.'
            },
            hard: {
              question: 'Dois desenvolvedores alteraram as mesmas linhas de um arquivo em branches diferentes e ocorre conflito de merge ao integrar. Como resolver corretamente?',
              options: ['Revisar ambos os trechos no código, acordar e manter a lógica correta, concluir o merge e rodar os testes antes de enviar', 'Apagar metade do projeto sem revisar', 'Ignorar os marcadores de conflito e commitar o arquivo quebrado', 'Excluir o repositório remoto'],
              correctIndex: 0,
              explanation: 'Resolver conflitos de merge exige analisar as alterações envolvidas, consolidar a lógica esperada e validar com testes para garantir que nada quebrou.'
            }
          },
          {
            topic: 'Integração e Entrega Contínua (CI/CD)',
            concept: 'CI valida automaticamente cada integração de código; CD automatiza etapas de entrega ou implantação.',
            easy: {
              question: 'O que significa Integração Contínua (CI) na prática?',
              options: ['Integrar alterações de código frequentemente e executar builds e testes automatizados para detectar problemas cedo', 'Fazer upload manual de arquivos via FTP no fim do projeto', 'Escrever código sem executar testes', 'Substituir o controle de versão por pastas compactadas'],
              correctIndex: 0,
              explanation: 'CI automatiza verificações (como lint, build e testes) a cada push ou pull request para identificar falhas rapidamente.'
            },
            intermediate: {
              question: 'Qual é a diferença comum entre Continuous Delivery (entrega contínua) e Continuous Deployment (implantação contínua)?',
              options: ['Na entrega contínua, o artefato é sempre validado e pronto para deploy (podendo haver aprovação final); na implantação contínua, mudanças aprovadas vão automaticamente para produção', 'Na implantação contínua nenhum teste é executado', 'Na entrega contínua não há versionamento', 'Ambas proíbem ambientes de homologação'],
              correctIndex: 0,
              explanation: 'Continuous Delivery mantém o software sempre em estado implantável; Continuous Deployment automatiza também o envio automático à produção após os critérios passarem.'
            },
            hard: {
              question: 'Uma pipeline de CI/CD passa nos testes unitários, mas uma alteração de configuração de ambiente quebra a aplicação após o deploy. O que faltou ou precisa ser aprimorado na pipeline?',
              options: ['Validação de configuração de ambiente, testes de integração/smoke pós-deploy e estratégia de rollback rápido', 'Desativar os testes unitários para o pipeline rodar mais rápido', 'Armazenar senhas em texto puro dentro do workflow', 'Executar deploy sem monitorar logs'],
              correctIndex: 0,
              explanation: 'Testes unitários não cobrem configurações de ambiente ou integração externa; testes de fumaça, validação de config e rollback tornam o deploy mais seguro.'
            }
          },
          {
            topic: 'Automação e Colaboração em Equipe',
            concept: 'Automatizar tarefas repetitivas e padronizar processos reduz erros manuais e aumenta a previsibilidade da equipe.',
            easy: {
              question: 'Por que automatizar tarefas repetitivas (como testes, builds e verificações de estilo) beneficia a equipe?',
              options: ['Reduz erros humanos repetitivos, economiza tempo e garante execução consistente', 'Torna o código impossível de ler', 'Elimina a comunicação entre os membros', 'Impede usar Git'],
              correctIndex: 0,
              explanation: 'Automação executa rotinas sempre da mesma forma, liberando a equipe para focar em análise, arquitetura e resolução de problemas.'
            },
            intermediate: {
              question: 'Qual é o benefício de manter a definição de ambiente/infraestrutura ou scripts de automação versionados no repositório?',
              options: ['Garantir rastreabilidade, revisão de mudanças e reprodutibilidade do ambiente entre membros', 'Esconder configurações de toda a equipe', 'Impedir atualizações de dependências', 'Aumentar o tamanho do arquivo README'],
              correctIndex: 0,
              explanation: 'Versionar automações e definições de ambiente permite revisar alterações, saber o que mudou e reproduzir ambientes com consistência.'
            },
            hard: {
              question: 'Um novo integrante leva três dias configurando dependências manualmente porque cada máquina foi ajustada de um jeito diferente. Qual prática resolve esse gargalo?',
              options: ['Padronizar e automatizar a configuração do ambiente (ex.: containers, scripts reprodutíveis e documentação clara)', 'Pedir que o desenvolvedor adivinhe as versões das bibliotecas', 'Copiar arquivos de sistema manualmente sem critério', 'Proibir o uso de ambientes locais'],
              correctIndex: 0,
              explanation: 'Ambientes padronizados e automatizados reduzem o "na minha máquina funciona" e aceleram a integração de novos desenvolvedores.'
            }
          },
          {
            topic: 'Implantação (Deploy) e Estabilidade',
            concept: 'Implantar software com segurança envolve estratégias graduais, verificação pós-deploy e capacidade de reversão.',
            easy: {
              question: 'O que significa fazer rollback em um processo de implantação?',
              options: ['Retornar para uma versão anterior estável quando a nova versão apresenta problemas críticos', 'Apagar todos os logs do servidor', 'Reiniciar o roteador doméstico do usuário', 'Criar uma nova branch sem commits'],
              correctIndex: 0,
              explanation: 'Rollback restaura uma versão conhecida como estável para reduzir o tempo de indisponibilidade após uma falha de deploy.'
            },
            intermediate: {
              question: 'Qual é a vantagem de realizar um deploy gradual (como canary ou em etapas) em vez de substituir todas as instâncias de uma só vez?',
              options: ['Limitar o impacto a uma parcela menor de usuários caso ocorra problema e detectar falhas antes de afetar toda a base', 'Evitar qualquer necessidade de monitoramento', 'Garantir que o banco de dados não precise de backup', 'Reduzir a necessidade de revisar o código'],
              correctIndex: 0,
              explanation: 'Implantar progressivamente permite observar comportamento real em escala reduzida e reverter com menor impacto se algo falhar.'
            },
            hard: {
              question: 'Durante um deploy em produção, a aplicação sobe sem erro de sintaxe, mas retorna erro 500 ao consultar o banco por causa de uma migração de coluna incompatível com a versão antiga. Qual estratégia de deploy/migração evita esse cenário?',
              options: ['Adotar migrações compatíveis em fases (expand-and-contract) e validar compatibilidade antes de remover colunas em uso', 'Executar DROP COLUMN diretamente antes de atualizar o código da aplicação', 'Fazer deploy sem testar a migração em ambiente semelhante', 'Ignorar erros 500 nos logs'],
              correctIndex: 0,
              explanation: 'Alterações de esquema e código devem ser coordenadas com estratégias compatíveis entre versões (expandir antes de contrair) para evitar quebras durante a transição.'
            }
          }
        ,
  {
    topic: 'Agilidade, Lean, monitoramento e melhoria contínua',
    concept: 'DevOps aproxima desenvolvimento e operações, combinando colaboração, automação, feedback, monitoramento e melhoria contínua para entregar software com segurança e frequência.',
    easy: {
      question: 'Qual prática é coerente com a melhoria contínua em DevOps?',
      options: ['Monitorar resultados, coletar feedback e ajustar continuamente o processo', 'Evitar métricas para que a equipe não precise avaliar entregas', 'Separar desenvolvimento e operações sem comunicação', 'Realizar implantação somente quando todo o sistema for reescrito'],
      correctIndex: 0,
      explanation: 'A melhoria contínua depende de feedback, observabilidade e ajustes frequentes no fluxo de entrega.'
    },
    intermediate: {
      question: 'Como princípios Lean contribuem para um fluxo DevOps mais eficiente?',
      options: ['Reduzindo desperdícios, filas, retrabalho e tempo de espera entre etapas', 'Aumentando aprovações manuais e transferências entre departamentos', 'Impedindo a visualização do fluxo de trabalho', 'Eliminando testes e controles de qualidade'],
      correctIndex: 0,
      explanation: 'Lean busca maximizar valor e reduzir desperdícios; aplicado ao fluxo de software, ajuda a diminuir gargalos e retrabalho.'
    },
    hard: {
      question: 'Uma equipe realiza deploys frequentes, mas descobre falhas apenas após reclamações dos usuários. Qual evolução operacional é mais adequada?',
      options: ['Implantar monitoramento, logs, métricas, alertas e ciclos de feedback para detectar e corrigir problemas rapidamente', 'Desativar a automação e concentrar toda informação em mensagens informais', 'Aumentar o tamanho das entregas para reduzir a quantidade de versões', 'Remover o controle de versão para simplificar o ambiente'],
      correctIndex: 0,
      explanation: 'Observabilidade e feedback contínuo permitem detectar anomalias, compreender causas e reduzir o tempo de recuperação.'
    }
  }
        ]
      },
      'Análise e Projeto de Sistemas Orientados a Objetos': {
        summary: 'Programação orientada a objetos, classes, objetos, atributos, métodos, encapsulamento, herança, polimorfismo, UML e diagramas de sistemas.',
        topics: [
          {
            topic: 'Classes, Objetos, Atributos e Métodos',
            concept: 'Classes modelam abstrações com atributos (estado) e métodos (comportamento); objetos são instâncias concretas.',
            easy: {
              question: 'Em Programação Orientada a Objetos, o que são atributos e métodos de uma classe?',
              options: ['Atributos representam características/estado do objeto; métodos representam comportamentos/ações que ele pode executar', 'Atributos são sempre funções e métodos são sempre variáveis globais', 'Atributos definem a cor do editor; métodos apagam o arquivo', 'Não há diferença entre atributos e métodos'],
              correctIndex: 0,
              explanation: 'Atributos guardam dados/estado da instância e métodos definem operações ou comportamentos associados à classe.'
            },
            intermediate: {
              question: 'Se criarmos dois objetos distintos da classe ContaBancaria, como se comportam seus atributos de saldo?',
              options: ['Cada objeto possui seu próprio estado independente, salvo se houver algum membro compartilhado explicitamente (como estático)', 'Ambos compartilham obrigatoriamente o mesmo valor e alteram juntos', 'O segundo objeto apaga o primeiro da memória', 'Objetos não podem armazenar valores em atributos'],
              correctIndex: 0,
              explanation: 'Cada instância mantém seu próprio conjunto de valores de atributos, permitindo representar entidades distintas do mesmo tipo.'
            },
            hard: {
              question: 'Uma classe Pedido possui métodos que calculam frete, enviam e-mail, formatam PDF e acessam diretamente a conexão do banco. Qual problema de projeto esse desenho evidencia?',
              options: ['Baixa coesão e excesso de responsabilidades concentradas em uma única classe, dificultando manutenção e testes', 'Excesso de encapsulamento que impede o uso da classe', 'Uso correto de herança múltipla', 'Ausência de construtor padrão'],
              correctIndex: 0,
              explanation: 'Concentrar responsabilidades não relacionadas na mesma classe reduz a coesão e aumenta o acoplamento; separar responsabilidades melhora clareza e manutenção.'
            }
          },
          {
            topic: 'Encapsulamento',
            concept: 'O encapsulamento oculta detalhes internos de implementação e expõe apenas interfaces seguras para manipular o estado.',
            easy: {
              question: 'Qual é o objetivo central do encapsulamento na orientação a objetos?',
              options: ['Proteger o estado interno do objeto e controlar como seus dados são lidos ou modificados', 'Tornar todos os atributos públicos e editáveis de qualquer lugar', 'Eliminar a necessidade de criar métodos', 'Substituir classes por funções soltas'],
              correctIndex: 0,
              explanation: 'Encapsular protege a consistência interna do objeto e permite validar alterações por meio de métodos apropriados.'
            },
            intermediate: {
              question: 'Por que expor getters e setters automáticos sem nenhuma validação para todo atributo pode ser limitado?',
              options: ['Porque permitir alteração irrestrita de qualquer campo pode violar regras de negócio ou invariantes do objeto', 'Porque getters e setters impedem a criação de objetos', 'Porque tornam a classe abstrata automaticamente', 'Porque proíbem o uso de tipos primitivos'],
              correctIndex: 0,
              explanation: 'O encapsulamento real ganha valor quando o objeto protege suas regras e invariantes (por exemplo, impedindo saldo negativo indevido ou valor inválido).'
            },
            hard: {
              question: 'Uma classe Funcionario expõe public salario e qualquer parte do sistema atribui valores negativos diretamente. Como aplicar encapsulamento adequadamente?',
              options: ['Restringir o acesso direto ao atributo e fornecer método específico (como alterarSalario) que valide regras antes de atualizar o estado', 'Criar uma variável global chamada salario fora da classe', 'Transformar o salário em constante imutável mesmo para reajustes anuais', 'Remover o atributo da classe'],
              correctIndex: 0,
              explanation: 'Controlar o acesso e validar regras no método de alteração garante que o objeto permaneça em um estado válido.'
            }
          },
          {
            topic: 'Herança e Composição',
            concept: 'Herança modela especialização ("é um"), enquanto composição modela partes ou colaboração ("tem um").',
            easy: {
              question: 'Em orientação a objetos, o que significa dizer que uma subclasse herda de uma superclasse?',
              options: ['Ela recebe atributos e comportamentos da classe pai e pode especializar ou estender funcionalidades', 'Ela apaga o código da superclasse ao ser compilada', 'Ela não pode sobrescrever nenhum método', 'Ela só pode existir em outro banco de dados'],
              correctIndex: 0,
              explanation: 'A herança permite reutilizar e especializar definições de uma classe base em classes derivadas.'
            },
            intermediate: {
              question: 'Por que a composição costuma ser preferida em muitos cenários em que usar herança criaria hierarquias rígidas?',
              options: ['Porque permite combinar comportamentos de forma flexível em tempo de execução sem acoplar a uma hierarquia fixa de classes', 'Porque a composição dispensa completamente a definição de classes', 'Porque a herança impede a reutilização de código', 'Porque composição só funciona com números inteiros'],
              correctIndex: 0,
              explanation: 'Composição ("tem um") favorece flexibilidade e baixo acoplamento quando comportamentos podem variar ou ser combinados sem rigidez hierárquica.'
            },
            hard: {
              question: 'A classe Quadrado herda de Retangulo e sobrescreve setLargura para alterar também a altura, quebrando o comportamento esperado de um retângulo independente. Qual princípio é violado?',
              options: ['Princípio da Substituição de Liskov (LSP), pois a subclasse altera expectativas de comportamento do tipo base', 'Princípio da responsabilidade única do banco relacional', 'Encapsulamento de variáveis locais', 'Polimorfismo paramétrico de compilação'],
              correctIndex: 0,
              explanation: 'Se uma subclasse altera comportamentos esperados da classe base de modo a quebrar quem usa o tipo base, viola-se a substituibilidade (LSP).'
            }
          },
          {
            topic: 'Polimorfismo e Abstração',
            concept: 'Polimorfismo permite que diferentes classes respondam à mesma mensagem ou interface de maneira específica.',
            easy: {
              question: 'Como o polimorfismo se manifesta quando diferentes classes implementam o mesmo método calcularArea()?',
              options: ['Cada classe executa sua própria lógica específica ao receber a chamada calcularArea() por meio de uma referência comum', 'O programa executa todas as implementações ao mesmo tempo em todos os objetos', 'O método deixa de aceitar parâmetros em todas as classes', 'Apenas a primeira classe declarada pode chamar o método'],
              correctIndex: 0,
              explanation: 'O polimorfismo permite invocar a mesma operação de forma uniforme enquanto cada tipo concreto executa seu comportamento próprio.'
            },
            intermediate: {
              question: 'Qual é o benefício de programar voltado a uma interface ou classe abstrata em vez de depender diretamente de classes concretas?',
              options: ['Facilitar a troca ou adição de novas implementações sem alterar o código cliente que consome o contrato', 'Eliminar a necessidade de testar o sistema', 'Aumentar o acoplamento direto com detalhes concretos', 'Impedir a criação de novas classes'],
              correctIndex: 0,
              explanation: 'Depender de abstrações/contratos reduz o acoplamento e permite introduzir novas implementações com menor impacto no código existente.'
            },
            hard: {
              question: 'Um processador de pagamentos aceita qualquer objeto que implemente o contrato MetodoPagamento com o método pagar(valor). Ao adicionar PixPagamento sem alterar o processador, qual vantagem de design é obtida?',
              options: ['Extensibilidade com baixo acoplamento, respeitando o princípio de aberto para extensão e fechado para modificação no fluxo principal', 'A necessidade de duplicar o processador de pagamentos para cada meio', 'Remoção da necessidade de validar o valor do pagamento', 'Substituição do polimorfismo por cadeias extensas de comandos'],
              correctIndex: 0,
              explanation: 'Novos meios de pagamento podem ser adicionados implementando o mesmo contrato sem modificar a lógica central de despacho.'
            }
          },
          {
            topic: 'UML e Diagramas de Sistemas',
            concept: 'Diagramas UML auxiliam na análise, visualização estrutural e comportamental de sistemas orientados a objetos.',
            easy: {
              question: 'Qual diagrama UML é mais indicado para mostrar a estrutura estática de classes, seus atributos, métodos e relacionamentos?',
              options: ['Diagrama de Classes', 'Diagrama de Sequência', 'Diagrama de Atividades de rede elétrica', 'Cronograma financeiro'],
              correctIndex: 0,
              explanation: 'O Diagrama de Classes representa classes, atributos, operações e relacionamentos estruturais (como associação, agregação, composição e herança).'
            },
            intermediate: {
              question: 'Qual é a finalidade principal de um Diagrama de Casos de Uso na análise de sistemas?',
              options: ['Representar interações entre atores externos e funcionalidades/objetivos do sistema sob a perspectiva do usuário/requisito', 'Definir a velocidade do clock da CPU', 'Substituir o código SQL de criação de índices', 'Mostrar apenas a topologia física dos cabos'],
              correctIndex: 0,
              explanation: 'Diagramas de casos de uso ajudam a levantar e comunicar funcionalidades esperadas do sistema e como os atores interagem com elas.'
            },
            hard: {
              question: 'Para representar a ordem temporal das mensagens trocadas entre objetos durante a realização de um fluxo específico (como finalizar uma compra), qual diagrama UML é mais apropriado?',
              options: ['Diagrama de Sequência, pois evidencia a ordem cronológica das chamadas entre participantes ao longo do tempo', 'Diagrama de implantação física de servidores exclusivamente', 'Tabela verdade de portas lógicas', 'Fluxograma de folha de pagamento'],
              correctIndex: 0,
              explanation: 'O Diagrama de Sequência destaca a sequência temporal das mensagens enviadas entre objetos ou atores em um cenário.'
            }
          }
        ,
  {
    topic: 'Análise estruturada, análise essencial e orientação a objetos',
    concept: 'As abordagens de análise representam sistemas por perspectivas diferentes: funções e dados na análise estruturada, funções/dados/controle na essencial e objetos na orientação a objetos.',
    easy: {
      question: 'Qual elemento é central na Análise Orientada a Objetos?',
      options: ['Objetos que reúnem estado por meio de atributos e comportamento por meio de métodos', 'Somente processos e fluxos de dados, sem representar entidades', 'Apenas tabelas físicas do banco de dados', 'Somente a infraestrutura de rede do sistema'],
      correctIndex: 0,
      explanation: 'A orientação a objetos modela o domínio por objetos que combinam dados (atributos) e comportamentos (métodos).'
    },
    intermediate: {
      question: 'Qual é a principal diferença entre a análise estruturada e a análise orientada a objetos?',
      options: ['A estruturada enfatiza funções e fluxo de dados; a orientada a objetos organiza o sistema em objetos com atributos e métodos', 'A estruturada utiliza exclusivamente herança e polimorfismo', 'A orientada a objetos elimina a necessidade de requisitos', 'Ambas representam obrigatoriamente o sistema apenas por tabelas relacionais'],
      correctIndex: 0,
      explanation: 'A análise estruturada tem foco funcional e nos fluxos de dados; a orientação a objetos aproxima a representação do domínio por objetos e suas responsabilidades.'
    },
    hard: {
      question: 'Em um sistema, diferentes tipos de pagamento compartilham uma operação processar(), mas cada tipo executa a operação de maneira própria. Qual conceito permite essa variação por uma interface comum?',
      options: ['Polimorfismo, permitindo implementações específicas por diferentes classes', 'Encapsulamento, que torna todos os atributos públicos', 'Cardinalidade, que define a quantidade de registros', 'Normalização, que elimina métodos duplicados'],
      correctIndex: 0,
      explanation: 'O polimorfismo permite tratar objetos por um contrato comum, enquanto cada classe fornece sua implementação específica do comportamento.'
    }
  }
        ]
      },
      'Programação Back-End': {
        summary: 'Desenvolvimento Back-End com PHP, lógica de programação, variáveis, operadores, condicionais, estruturas de repetição, funções, formulários, processamento de dados e integração com banco de dados.',
        topics: [
          {
            topic: 'Lógica, Variáveis, Operadores e Estruturas em PHP',
            concept: 'Em PHP, variáveis iniciam com $ e combinam operadores, condicionais e laços para controlar o fluxo da aplicação.',
            easy: {
              question: 'Em PHP, qual é a sintaxe correta para declarar uma variável chamada nome com o valor "Lucas"?',
              options: ['$nome = "Lucas";', 'var nome = "Lucas";', 'let $nome = "Lucas";', 'int nome = "Lucas";'],
              correctIndex: 0,
              explanation: 'Variáveis em PHP são prefixadas com o cifrão ($) e recebem valores com o operador de atribuição (=), encerrando a instrução com ponto e vírgula.'
            },
            intermediate: {
              question: 'Em PHP, qual diferença prática existe entre os operadores de igualdade == e idêntico === ao comparar valores?',
              options: ['== realiza coerção/comparação de valor, enquanto === exige que valor e tipo sejam iguais', '=== ignora tipos de dados e compara apenas o primeiro caractere', '== verifica apenas tipos sem olhar o valor', 'Não existe operador === em PHP'],
              correctIndex: 0,
              explanation: 'O operador === compara valor e tipo sem coerção implícita, evitando armadilhas como "0" == false ou "" == 0 em validações críticas.'
            },
            hard: {
              question: 'Um laço foreach percorre um array de itens para somar subtotais, mas em um item o campo preco veio como string numérica e em outro veio vazio. Qual cuidado em PHP evita aviso/erro e garante cálculo preciso?',
              options: ['Validar e converter explicitamente o valor numérico (ex.: is_numeric/filter_var) antes de somar, tratando entradas inválidas', 'Somar diretamente sem verificar e ignorar qualquer exceção', 'Converter o array inteiro para string antes do laço', 'Usar echo dentro da soma para forçar conversão'],
              correctIndex: 0,
              explanation: 'Validar e normalizar entradas antes de operações aritméticas previne warnings/erros em PHP e evita resultados inválidos em cálculos.'
            }
          },
          {
            topic: 'Funções e Organização do Código PHP',
            concept: 'Funções em PHP encapsulam regras de negócio, recebem parâmetros, retornam valores e tornam o código modular.',
            easy: {
              question: 'Como se define uma função em PHP que calcula o dobro de um número?',
              options: ['function dobro($n) { return $n * 2; }', 'def dobro($n): return $n * 2', 'fn dobro($n) => $n * 2;', 'create function dobro($n)'],
              correctIndex: 0,
              explanation: 'Em PHP, funções são declaradas com a palavra-chave function, seguida pelo nome, parâmetros entre parênteses e bloco entre chaves.'
            },
            intermediate: {
              question: 'Qual é a vantagem de uma função retornar um valor (return) em vez de apenas imprimir (echo) diretamente dentro dela?',
              options: ['Permitir reutilizar o resultado em outras operações, validações ou respostas HTTP de forma flexível', 'Impedir que a função receba argumentos', 'Fazer a função executar automaticamente sem ser chamada', 'Eliminar a necessidade de variáveis'],
              correctIndex: 0,
              explanation: 'Retornar valores torna a função mais reutilizável e testável, deixando a decisão de exibir, formatar ou persistir para quem chama.'
            },
            hard: {
              question: 'Uma função em PHP calcula o desconto de um pedido acessando variáveis globais soltas em vez de receber os dados por parâmetro. Qual impacto isso traz?',
              options: ['Acoplamento oculto e dificuldade de testar ou reutilizar a função de forma previsível', 'Aumento automático da segurança contra SQL injection', 'Eliminação de qualquer bug de lógica', 'Conversão automática do retorno para JSON'],
              correctIndex: 0,
              explanation: 'Dependências implícitas em variáveis globais tornam o comportamento da função difícil de rastrear e testar; passar parâmetros explícitos melhora a clareza.'
            }
          },
          {
            topic: 'Formulários e Processamento de Dados no Servidor',
            concept: 'O back-end em PHP recebe dados via $_POST ou $_GET, valida, higieniza e responde de forma segura.',
            easy: {
              question: 'Em PHP, qual superglobal concentra os dados enviados por um formulário via método POST?',
              options: ['$_POST', '$_COOKIE_ONLY', '$_SERVER_POST', '$_FORM'],
              correctIndex: 0,
              explanation: '$_POST contém os pares chave-valor enviados no corpo de requisições HTTP POST.'
            },
            intermediate: {
              question: 'Por que validar dados no back-end em PHP continua obrigatório mesmo quando já existe validação no HTML/JavaScript do navegador?',
              options: ['Porque validações no cliente podem ser ignoradas ou contornadas por requisições diretas ao servidor', 'Porque o navegador apaga os dados antes do envio', 'Porque o PHP não consegue ler campos de formulário', 'Porque validação no servidor dispensa tratamento de erros'],
              correctIndex: 0,
              explanation: 'O cliente não é confiável: qualquer usuário ou ferramenta pode enviar requisições HTTP diretamente ao endpoint PHP com dados inválidos ou maliciosos.'
            },
            hard: {
              question: 'Um formulário envia o nome do usuário e o PHP o exibe de volta na página HTML. Qual cuidado evita Cross-Site Scripting (XSS) refletido?',
              options: ['Escapar a saída com htmlspecialchars($valor, ENT_QUOTES, \'UTF-8\') ao renderizar no HTML', 'Concatenar o valor diretamente dentro de uma tag <script>', 'Salvar o HTML bruto sem tratamento e confiar no navegador', 'Usar $_REQUEST sem verificar o método'],
              correctIndex: 0,
              explanation: 'Escapar caracteres especiais no contexto HTML com htmlspecialchars impede que trechos como <script> sejam interpretados como código executável no navegador.'
            }
          },
          {
            topic: 'Integração com Banco de Dados em PHP',
            concept: 'A integração entre PHP e bancos relacionais exige conexão segura, consultas parametrizadas e tratamento de falhas.',
            easy: {
              question: 'Qual é a principal vantagem de usar consultas preparadas (prepared statements) com PDO ou MySQLi em PHP?',
              options: ['Prevenir SQL injection ao separar a instrução SQL dos parâmetros fornecidos pelo usuário', 'Acelerar a conexão de internet do usuário', 'Criar tabelas automaticamente sem SQL', 'Dispensa o uso de chaves primárias'],
              correctIndex: 0,
              explanation: 'Consultas preparadas enviam a estrutura SQL e os valores dos parâmetros separadamente, impedindo que dados injetados alterem a consulta.'
            },
            intermediate: {
              question: 'Ao executar um INSERT ou UPDATE no banco via PHP, qual verificação ajuda a confirmar se a operação foi bem-sucedida e tratar falhas?',
              options: ['Tratar exceções/erros da conexão ou instrução e verificar o retorno/linhas afetadas com mensagem amigável ao usuário', 'Ignorar erros de conexão e exibir credenciais do banco na tela', 'Executar a mesma consulta dez vezes sem checar erro', 'Fechar o servidor web a cada erro'],
              correctIndex: 0,
              explanation: 'Tratar falhas com blocos try/catch (no PDO) ou verificação de erro registra o problema adequadamente e evita expor detalhes internos sensíveis.'
            },
            hard: {
              question: 'Um script PHP realiza duas operações relacionadas no banco — descontar saldo e registrar o movimento — e ocorre falha no segundo passo. Qual recurso garante que a operação não fique pela metade?',
              options: ['Transações (beginTransaction, commit e rollback) para manter a atomicidade das operações', 'Usar echo em vez de executar o segundo comando', 'Salvar apenas em arquivo de texto temporário', 'Recarregar a página no navegador automaticamente'],
              correctIndex: 0,
              explanation: 'Transações asseguram que o conjunto de alterações seja efetivado por completo (commit) ou desfeito em caso de falha (rollback), preservando consistência.'
            }
          },
          {
            topic: 'Condicionais, Repetições e Fluxo de Resposta',
            concept: 'Estruturas condicionais e de repetição organizam decisões e iterações no processamento de dados em PHP.',
            easy: {
              question: 'Qual estrutura condicional em PHP permite testar múltiplas faixas ou condições encadeadas como if, elseif e else?',
              options: ['if / elseif / else', 'select / when / otherwise', 'foreach / until / end', 'try / catch / finally apenas'],
              correctIndex: 0,
              explanation: 'Em PHP, a sintaxe de condições encadeadas utiliza if, elseif e else.'
            },
            intermediate: {
              question: 'Qual laço de repetição em PHP é mais direto para percorrer todos os elementos de um array associativo com chave e valor?',
              options: ['foreach ($array as $chave => $valor)', 'switch ($array as $chave)', 'include ($array)', 'header ($array)'],
              correctIndex: 0,
              explanation: 'O laço foreach foi projetado para iterar de forma limpa e legível por arrays e coleções em PHP.'
            },
            hard: {
              question: 'Ao processar um formulário POST válido e redirecionar o usuário com header(\'Location: sucesso.php\') e exit;, qual objetivo esse padrão PRG (Post/Redirect/Get) atinge?',
              options: ['Evitar que atualizar a página (F5) reenvie o mesmo formulário POST duplicando registros', 'Impedir que o navegador abra novas abas', 'Criptografar a senha no banco de dados', 'Substituir a validação no servidor'],
              correctIndex: 0,
              explanation: 'Após um POST bem-sucedido, redirecionar com GET (PRG) evita reenvios acidentais de formulário ao recarregar a página.'
            }
          }
        ,
  {
    topic: 'Arquitetura cliente-servidor, HTTP e servidores web',
    concept: 'Aplicações web usam o modelo cliente-servidor: o navegador envia requisições HTTP, o servidor processa a solicitação e devolve uma resposta, frequentemente em HTML.',
    easy: {
      question: 'Em uma aplicação web, onde normalmente é executado um script PHP?',
      options: ['No servidor, antes de o resultado ser enviado ao navegador', 'No navegador, como se fosse uma regra CSS', 'No roteador doméstico do usuário', 'No sistema operacional do celular sem comunicação web'],
      correctIndex: 0,
      explanation: 'PHP é uma tecnologia server-side: o servidor executa o script e envia ao navegador o resultado produzido, geralmente HTML.'
    },
    intermediate: {
      question: 'Qual sequência representa corretamente o fluxo de acesso a uma página PHP dinâmica?',
      options: ['Navegador envia requisição HTTP, servidor executa PHP, gera HTML e retorna a resposta ao navegador', 'Navegador executa PHP no servidor, depois envia uma requisição ao próprio HTML', 'Servidor envia o código-fonte PHP bruto para o navegador executar', 'Banco de dados envia diretamente uma página pronta sem participação do servidor web'],
      correctIndex: 0,
      explanation: 'O código server-side é processado no servidor. O navegador recebe o conteúdo resultante e interpreta o HTML.'
    },
    hard: {
      question: 'Um servidor Apache não inicia porque outro aplicativo já utiliza a porta 80. Qual ação de configuração pode resolver o conflito, considerando também o acesso local?',
      options: ['Alterar a porta de escuta e o ServerName no arquivo de configuração, reiniciar o serviço e acessar o localhost pela nova porta', 'Apagar os arquivos HTML e PHP do diretório raiz', 'Trocar o método HTTP GET por POST em todas as páginas', 'Desativar o DNS do sistema operacional sem alterar o servidor'],
      correctIndex: 0,
      explanation: 'A porta deve ser ajustada nas diretivas de escuta e identificação do servidor. Após reiniciar o serviço, o navegador deve usar a nova porta, por exemplo localhost:8080.'
    }
  }
        ]
      },
      'Desenvolvimento em Banco de Dados': {
        summary: 'Banco de dados relacionais, SQL, criação e manipulação de tabelas, consultas, inserção, atualização, exclusão e seleção de registros.',
        topics: [
          {
            topic: 'Criação e Manipulação de Tabelas (DDL)',
            concept: 'Comandos DDL como CREATE TABLE e ALTER TABLE definem e alteram a estrutura de tabelas e restrições em bancos relacionais.',
            easy: {
              question: 'Qual comando SQL é utilizado para criar uma nova tabela em um banco de dados relacional?',
              options: ['CREATE TABLE', 'INSERT INTO', 'SELECT *', 'UPDATE SET'],
              correctIndex: 0,
              explanation: 'CREATE TABLE define o nome da tabela, suas colunas, tipos de dados e restrições como PRIMARY KEY e NOT NULL.'
            },
            intermediate: {
              question: 'Qual comando SQL é indicado para adicionar uma nova coluna a uma tabela já existente sem recriá-la?',
              options: ['ALTER TABLE nome_tabela ADD coluna tipo', 'DROP TABLE nome_tabela', 'TRUNCATE nome_tabela', 'SELECT INTO nome_tabela'],
              correctIndex: 0,
              explanation: 'ALTER TABLE modifica a estrutura de uma tabela existente, permitindo adicionar, alterar ou remover colunas e restrições.'
            },
            hard: {
              question: 'Ao criar uma tabela de pedidos, você define preco_unitario DECIMAL(10,2) NOT NULL e quantidade INT NOT NULL. Qual problema de qualidade de dados ainda pode ocorrer se não houver restrição adicional?',
              options: ['Inserção de valores negativos ou zero em quantidade ou preco_unitario, exigindo restrição CHECK ou validação', 'Conversão automática de números decimais para texto', 'Impossibilidade de realizar consultas com JOIN', 'Remoção automática da chave primária'],
              correctIndex: 0,
              explanation: 'Tipos numéricos e NOT NULL não impedem valores negativos como -5; uma restrição CHECK (quantidade > 0) reforça a regra de domínio no banco.'
            }
          },
          {
            topic: 'Seleção e Filtragem de Registros (SELECT, WHERE, JOIN)',
            concept: 'Consultas SQL recuperam, filtram, ordenam, agrupam e combinam dados de uma ou mais tabelas.',
            easy: {
              question: 'Qual cláusula do comando SELECT filtra as linhas retornadas com base em uma condição lógica?',
              options: ['WHERE', 'VALUES', 'INTO', 'SET'],
              correctIndex: 0,
              explanation: 'A cláusula WHERE especifica o critério que cada linha deve satisfazer para ser incluída no resultado da consulta.'
            },
            intermediate: {
              question: 'Qual diferença básica existe entre INNER JOIN e LEFT JOIN ao combinar duas tabelas?',
              options: ['INNER JOIN retorna apenas correspondências entre ambas; LEFT JOIN mantém todas as linhas da tabela à esquerda mesmo sem correspondência à direita', 'LEFT JOIN apaga registros não correspondentes da tabela à esquerda', 'INNER JOIN exige que as tabelas tenham o mesmo nome', 'Não há diferença entre os dois comandos'],
              correctIndex: 0,
              explanation: 'INNER JOIN exige correspondência nas duas tabelas; LEFT JOIN preserva todas as linhas da tabela esquerda e preenche com NULL quando não há par à direita.'
            },
            hard: {
              question: 'Uma consulta calcula o total de vendas por cliente usando SUM(valor) e GROUP BY cliente_id, mas o analista quer filtrar apenas clientes cujo total seja superior a 1000. Qual cláusula aplica o filtro sobre o valor agregado?',
              options: ['HAVING SUM(valor) > 1000 após GROUP BY', 'WHERE SUM(valor) > 1000 antes de FROM', 'ORDER BY SUM(valor) > 1000', 'DISTINCT SUM(valor) > 1000'],
              correctIndex: 0,
              explanation: 'WHERE filtra linhas antes do agrupamento, enquanto HAVING filtra os grupos resultantes após funções de agregação como SUM.'
            }
          },
          {
            topic: 'Inserção de Registros (INSERT)',
            concept: 'O comando INSERT adiciona novas linhas a uma tabela respeitando tipos, obrigatoriedades e chaves.',
            easy: {
              question: 'Qual sintaxe básica insere um novo registro especificando explicitamente as colunas de destino?',
              options: ['INSERT INTO clientes (nome, email) VALUES (\'Ana\', \'ana@exemplo.com\')', 'ADD ROW clientes (\'Ana\', \'ana@exemplo.com\')', 'SELECT INTO clientes VALUES (\'Ana\')', 'UPDATE clientes INSERT (\'Ana\')'],
              correctIndex: 0,
              explanation: 'Informar explicitamente as colunas em INSERT INTO torna a inserção mais clara e menos suscetível a mudanças na ordem das colunas.'
            },
            intermediate: {
              question: 'O que acontece se um comando INSERT omitir uma coluna definida como NOT NULL e sem valor padrão (DEFAULT)?',
              options: ['O banco de dados rejeita a inserção retornando erro de violação de obrigatoriedade', 'O banco insere automaticamente a palavra "vazio"', 'O registro é inserido em outra tabela temporária', 'A coluna passa a aceitar NULL permanentemente'],
              correctIndex: 0,
              explanation: 'Uma coluna NOT NULL sem valor padrão exige valor explícito; omiti-la sem DEFAULT provoca erro de restrição no SGBD.'
            },
            hard: {
              question: 'Ao inserir um novo item de pedido em uma tabela com chave estrangeira para pedido_id, a operação falha com erro de chave estrangeira. Qual é a causa mais provável?',
              options: ['O valor de pedido_id informado não existe na tabela referenciada de pedidos', 'O comando INSERT foi escrito em letras minúsculas', 'A tabela de itens possui menos de três colunas', 'A conexão não usou cláusula ORDER BY'],
              correctIndex: 0,
              explanation: 'A integridade referencial impede inserir uma chave estrangeira cujo valor não exista na chave referenciada da tabela pai.'
            }
          },
          {
            topic: 'Atualização de Registros (UPDATE)',
            concept: 'O comando UPDATE modifica valores de colunas em registros existentes, exigindo atenção ao filtro WHERE.',
            easy: {
              question: 'Qual é o risco mais comum ao executar um comando UPDATE sem a cláusula WHERE?',
              options: ['Atualizar indesejadamente todas as linhas da tabela', 'Criar duplicatas da chave primária em toda a base', 'Apagar o esquema completo do banco', 'Converter todas as colunas para tipo data'],
              correctIndex: 0,
              explanation: 'Sem WHERE, o UPDATE aplica a alteração a todos os registros da tabela alvo.'
            },
            intermediate: {
              question: 'Qual cláusula define os novos valores das colunas dentro de um comando UPDATE?',
              options: ['SET', 'VALUES', 'FROM', 'GROUP'],
              correctIndex: 0,
              explanation: 'A estrutura padrão é UPDATE tabela SET coluna = novo_valor WHERE condição.'
            },
            hard: {
              question: 'Antes de atualizar preços em lote em uma tabela de produtos, qual prática reduz o risco de erro irreversível em ambiente transacional?',
              options: ['Testar a condição em um SELECT prévio e executar a alteração dentro de uma transação para validar antes de COMMIT', 'Remover a chave primária temporariamente para agilizar', 'Executar UPDATE sem filtro e conferir depois apenas de memória', 'Desativar todos os backups automáticos'],
              correctIndex: 0,
              explanation: 'Validar o filtro com SELECT e usar transações (BEGIN/COMMIT/ROLLBACK quando suportado) permite conferir o impacto e reverter em caso de engano.'
            }
          },
          {
            topic: 'Exclusão de Registros (DELETE)',
            concept: 'O comando DELETE remove linhas específicas de uma tabela, exigindo critério claro e atenção a relacionamentos.',
            easy: {
              question: 'Qual comando SQL remove registros de uma tabela com base em uma condição?',
              options: ['DELETE FROM usuarios WHERE id = 10', 'DROP ROW usuarios WHERE id = 10', 'REMOVE FROM usuarios WHERE id = 10', 'ALTER usuarios DELETE id = 10'],
              correctIndex: 0,
              explanation: 'DELETE FROM tabela WHERE condição exclui os registros que atendem ao filtro especificado.'
            },
            intermediate: {
              question: 'Qual diferença conceitual existe entre DELETE com WHERE e DROP TABLE?',
              options: ['DELETE remove linhas da tabela mantendo a estrutura; DROP TABLE remove a tabela inteira e sua definição', 'DROP TABLE apaga apenas a última linha inserida', 'DELETE apaga o banco de dados inteiro', 'Ambos apenas ocultam os dados da visualização'],
              correctIndex: 0,
              explanation: 'DELETE atua sobre registros (linhas), enquanto DROP TABLE exclui permanentemente a estrutura da tabela do banco.'
            },
            hard: {
              question: 'Em vez de excluir fisicamente registros de clientes ou pedidos antigos com DELETE, sistemas corporativos costumam usar exclusão lógica (soft delete). Qual vantagem isso oferece?',
              options: ['Preserva histórico, rastreabilidade e auditoria sem quebrar referências históricas', 'Elimina a necessidade de chaves primárias ou índices', 'Impede consultas de filtrarem registros ativos', 'Duplica automaticamente o espaço em disco livre'],
              correctIndex: 0,
              explanation: 'A exclusão lógica (por exemplo, marcando status ou data de inativação) mantém histórico e integridade para relatórios e auditoria.'
            }
          }
        ,
  {
    topic: 'Subconjuntos SQL, SGBDR e modelagem relacional',
    concept: 'SQL possui grupos de comandos para consulta, manipulação, definição de estruturas, controle de transações e permissões; o modelo relacional organiza dados em tabelas ligadas por chaves.',
    easy: {
      question: 'Qual comando SQL é utilizado para consultar e recuperar registros de uma tabela?',
      options: ['SELECT', 'INSERT', 'DROP', 'GRANT'],
      correctIndex: 0,
      explanation: 'SELECT pertence à linguagem de consulta (DQL) e permite recuperar dados armazenados em tabelas.'
    },
    intermediate: {
      question: 'Qual alternativa relaciona corretamente os subconjuntos SQL às suas finalidades?',
      options: ['DML manipula dados; DDL define estruturas; DCL controla permissões; controle de transações confirma ou desfaz operações', 'DML define permissões; DDL consulta registros; DCL cria índices exclusivamente', 'DDL insere registros; DCL desfaz transações; DML controla usuários', 'Todos os subconjuntos possuem a mesma finalidade e os mesmos comandos'],
      correctIndex: 0,
      explanation: 'DML manipula registros, DDL define estruturas, DCL gerencia privilégios e comandos transacionais como COMMIT e ROLLBACK controlam transações.'
    },
    hard: {
      question: 'No modelo conceitual, duas entidades possuem relacionamento N:N. Qual transformação é normalmente necessária ao converter o modelo para o relacional?',
      options: ['Criar uma entidade/tabela associativa que contenha as chaves estrangeiras das entidades relacionadas', 'Copiar todos os atributos das duas entidades em uma única coluna', 'Eliminar a cardinalidade e dispensar chaves', 'Criar apenas uma chave primária sem referência às entidades originais'],
      correctIndex: 0,
      explanation: 'O relacionamento muitos-para-muitos é implementado por uma tabela associativa, que referencia as entidades participantes por meio de chaves estrangeiras.'
    }
  }
        ]
      },
      'Projeto de Extensão em Programação': {
        summary: 'Documentação de projetos, organização, planejamento e desenvolvimento de soluções, projetos de extensão, fundamentos de HTML, CSS, estruturação de páginas e desenvolvimento web.',
        topics: [
          {
            topic: 'Projetos de Extensão e Planejamento de Soluções',
            concept: 'Projetos de extensão conectam o conhecimento acadêmico a demandas reais da comunidade com objetivos, público e entregas definidas.',
            easy: {
              question: 'Qual é o propósito essencial de um projeto de extensão na formação acadêmica?',
              options: ['Aplicar conhecimentos técnicos e acadêmicos na construção de soluções úteis para a comunidade ou público-alvo real', 'Substituir todas as disciplinas teóricas do curso', 'Desenvolver sistemas sem levantar necessidades do público', 'Publicar código sem documentação ou planejamento'],
              correctIndex: 0,
              explanation: 'A extensão universitária aproxima a prática acadêmica de necessidades reais da sociedade, gerando impacto e aprendizado aplicado.'
            },
            intermediate: {
              question: 'Antes de iniciar a codificação de uma solução web para uma instituição comunitária, qual etapa de planejamento é fundamental?',
              options: ['Levantar requisitos com o público/parceiro, definir escopo viável, público-alvo, cronograma e critérios de entrega', 'Escolher cores aleatórias e iniciar sem objetivo definido', 'Publicar o site antes de testar navegação básica', 'Ignorar acessibilidade e dispositivos móveis'],
              correctIndex: 0,
              explanation: 'Planejar escopo, público, cronograma e requisitos evita retrabalho e garante que a solução atenda ao problema real no prazo.'
            },
            hard: {
              question: 'Uma equipe percebe que o parceiro comunitário pediu funcionalidades complexas inviáveis para o tempo do semestre. Qual conduta de planejamento e extensão é mais adequada?',
              options: ['Definir um MVP (produto mínimo viável) focado no problema principal, registrar melhorias futuras e alinhar expectativas com clareza', 'Prometer todas as funcionalidades e entregar o projeto incompleto sem aviso', 'Encerrar o projeto sem apresentar nenhuma solução', 'Ignorar as limitações de tempo da equipe'],
              correctIndex: 0,
              explanation: 'Priorizar um MVP funcional e realista entrega valor concreto dentro do prazo e deixa o roadmap claro para evoluções futuras.'
            }
          },
          {
            topic: 'Documentação e Organização de Projetos',
            concept: 'Documentação clara, organização de arquivos e registro de decisões facilitam continuidade, manutenção e apresentação do projeto.',
            easy: {
              question: 'Qual é a importância de manter uma documentação clara (como README e guia de uso) em um projeto de programação?',
              options: ['Facilitar que outras pessoas compreendam o objetivo, a estrutura, como executar e como contribuir com o projeto', 'Aumentar artificialmente o número de arquivos do projeto', 'Substituir o teste da aplicação no navegador', 'Esconder como o projeto funciona'],
              correctIndex: 0,
              explanation: 'Boa documentação orienta usuários, colegas e avaliadores sobre o propósito do projeto, organização e instruções de uso.'
            },
            intermediate: {
              question: 'Como organizar pastas e nomes de arquivos em um projeto web simples (HTML, CSS e scripts)?',
              options: ['Separar de forma lógica e consistente (ex.: index.html, css/, js/, assets/) com nomes descritivos e sem espaços confusos', 'Colocar todos os arquivos com nomes como "teste1final2.html" em pastas aleatórias', 'Misturar cópias duplicadas do mesmo arquivo sem identificação', 'Usar caracteres especiais inválidos em URLs'],
              correctIndex: 0,
              explanation: 'Uma estrutura organizada e padronizada facilita a navegação no código, manutenção e publicação em servidores estáticos.'
            },
            hard: {
              question: 'Ao encerrar a etapa de desenvolvimento de um projeto de extensão que será mantido por outra turma ou equipe, qual conjunto de artefatos garante melhor continuidade?',
              options: ['Documentação técnica e do usuário atualizada, estrutura de pastas limpa, histórico de versões organizado e instruções de deploy/manutenção', 'Apenas o código compactado sem explicar dependências ou fluxo', 'Um rascunho de anotações soltas sem relação com o código', 'Apenas capturas de tela sem o código-fonte'],
              correctIndex: 0,
              explanation: 'Documentação objetiva, código organizado e histórico claro permitem que futuras equipes entendam decisões e deem continuidade sem partir do zero.'
            }
          },
          {
            topic: 'Fundamentos de HTML e Estruturação Semântica',
            concept: 'HTML estrutura o conteúdo de páginas web com elementos semânticos, acessíveis e bem hierarquizados.',
            easy: {
              question: 'Qual é o papel principal do HTML no desenvolvimento web?',
              options: ['Estruturar e dar significado semântico ao conteúdo da página (títulos, parágrafos, listas, seções, formulários e links)', 'Definir animações de rede TCP/IP', 'Consultar bancos de dados relacionais diretamente no navegador', 'Substituir o servidor HTTP'],
              correctIndex: 0,
              explanation: 'HTML organiza a estrutura e a semântica dos elementos que compõem uma página web.'
            },
            intermediate: {
              question: 'Qual vantagem de utilizar elementos semânticos como <header>, <nav>, <main>, <section> e <footer> em vez de usar apenas <div> em tudo?',
              options: ['Melhorar legibilidade estrutural, acessibilidade para tecnologias assistivas e clareza do documento', 'Fazer a página carregar sem conexão de internet', 'Eliminar a necessidade de CSS', 'Compilar HTML para linguagem de máquina'],
              correctIndex: 0,
              explanation: 'Tags semânticas comunicam o papel de cada bloco de conteúdo para navegadores, leitores de tela e desenvolvedores.'
            },
            hard: {
              question: 'Uma página possui múltiplos níveis de títulos pulando diretamente de <h1> para <h4> sem critério e imagens informativas sem atributo alt. Qual impacto ocorre na acessibilidade e na estrutura?',
              options: ['Prejudica a navegação por estrutura e leitores de tela, pois usuários com deficiência visual perdem contexto de títulos e descrições alternativas', 'Melhora automaticamente o contraste de cores do CSS', 'Corrige erros de sintaxe JavaScript', 'Aumenta a velocidade do banco de dados'],
              correctIndex: 0,
              explanation: 'Hierarquia coerente de cabeçalhos e textos alternativos (alt) descritivos são essenciais para acessibilidade e compreensão do conteúdo.'
            }
          },
          {
            topic: 'Fundamentos de CSS, Layout e Responsividade',
            concept: 'CSS controla apresentação visual, tipografia, espaçamento, cores e adaptação a diferentes tamanhos de tela.',
            easy: {
              question: 'Qual é a função principal do CSS em uma página web?',
              options: ['Controlar a apresentação visual, layout, cores, tipografia, espaçamentos e adaptação responsiva', 'Executar consultas SQL no servidor', 'Definir rotas de rede IP', 'Armazenar sessões no banco de dados'],
              correctIndex: 0,
              explanation: 'CSS define o estilo visual e a disposição espacial dos elementos HTML.'
            },
            intermediate: {
              question: 'Como media queries e layouts flexíveis/em grade (Flexbox e Grid) ajudam no desenvolvimento web moderno?',
              options: ['Permitem adaptar o layout e a leitura confortavelmente em telas de celulares, tablets e desktops', 'Bloqueiam o acesso em telas menores que 1024px', 'Substituem todas as tags HTML por imagens', 'Impedem rolagem vertical em qualquer dispositivo'],
              correctIndex: 0,
              explanation: 'Unidades flexíveis, Flexbox/Grid e media queries permitem reorganizar componentes e manter legibilidade em diferentes larguras de tela.'
            },
            hard: {
              question: 'Em um celular, uma seção com largura fixa em pixels ou tabela larga causa rolagem horizontal indesejada e corte de conteúdo. Como corrigir de forma adequada?',
              options: ['Usar larguras fluidas, box-sizing: border-box, envolver tabelas em contêiner com rolagem controlada e ajustar grades/media queries', 'Aplicar overflow: hidden no body escondendo partes importantes sem adaptação', 'Aumentar o tamanho da fonte fixa para 80px no mobile', 'Remover o meta viewport da página'],
              correctIndex: 0,
              explanation: 'Combinar box-sizing: border-box, larguras responsivas, ajustes de grid em telas estreitas e contêineres adequados evita quebras de layout no mobile.'
            }
          },
          {
            topic: 'Desenvolvimento Web e Publicação',
            concept: 'Desenvolver e publicar aplicações web exige testar em navegadores, verificar links e cuidar da experiência do usuário.',
            easy: {
              question: 'O que é necessário verificar antes de publicar um site estático (HTML, CSS e JavaScript)?',
              options: ['Caminhos relativos de arquivos, links, imagens, responsividade e ausência de erros no console do navegador', 'Se o código possui variáveis sem uso no banco SQL', 'Se o servidor possui placa de vídeo dedicada', 'Se todas as imagens têm nomes em inglês'],
              correctIndex: 0,
              explanation: 'Caminhos incorretos (especialmente sensíveis a maiúsculas/minúsculas em servidores Linux/GitHub Pages), links quebrados e problemas visuais costumam aparecer na publicação.'
            },
            intermediate: {
              question: 'Por que caminhos relativos como ./css/estilo.css ou css/estilo.css exigem atenção ao publicar um site em subdiretórios ou GitHub Pages?',
              options: ['Porque a base da URL pode mudar conforme o caminho do repositório ou pasta, e sistemas Linux diferenciam maiúsculas de minúsculas', 'Porque caminhos relativos não funcionam em nenhum navegador', 'Porque o navegador ignora a extensão .css', 'Porque caminhos absolutos com unidade C: funcionam na web'],
              correctIndex: 0,
              explanation: 'Em ambientes web hospedados em subcaminhos ou servidores case-sensitive, caminhos mal estruturados ou com divergência de maiúsculas/minúsculas geram erro 404.'
            },
            hard: {
              question: 'Após publicar um projeto web, um usuário relata que o botão principal não responde em dispositivos móveis, mas funciona no desktop. Qual procedimento de diagnóstico é mais eficaz?',
              options: ['Reproduzir na visualização mobile/dispositivo real, inspecionar erros no console e verificar eventos, sobreposição de elementos ou regras CSS específicas de tela', 'Apagar o arquivo CSS inteiro sem investigar', 'Alterar o título da página e assumir que resolveu', 'Pedir que o usuário troque de sistema operacional'],
              correctIndex: 0,
              explanation: 'Investigar o console, testar em viewport/dispositivo móvel e checar sobreposições ou regras condicionais identifica a causa real do problema de interação.'
            }
          }
        ,
  {
    topic: 'HTML5, CSS3, semântica e documentação técnica',
    concept: 'Um projeto de extensão deve registrar objetivos, público, requisitos, decisões e resultados. HTML5 estrutura o conteúdo e CSS3 define sua apresentação visual e responsiva.',
    easy: {
      question: 'Qual é a função do HTML5 em uma página web?',
      options: ['Estruturar e dar significado ao conteúdo da página', 'Definir exclusivamente cores, fontes e espaçamentos', 'Executar consultas SQL diretamente no navegador', 'Gerenciar permissões do servidor web'],
      correctIndex: 0,
      explanation: 'HTML5 organiza o conteúdo por elementos e tags, incluindo estruturas semânticas como header, nav, main, section e footer.'
    },
    intermediate: {
      question: 'Por que utilizar elementos semânticos do HTML5 e manter um README no projeto?',
      options: ['Porque a semântica melhora a compreensão e acessibilidade, enquanto o README documenta objetivo, instalação e uso do projeto', 'Porque os elementos semânticos substituem todo o CSS e o README executa o sistema', 'Porque o README armazena automaticamente os dados dos usuários', 'Porque tags semânticas impedem a necessidade de testes'],
      correctIndex: 0,
      explanation: 'HTML semântico comunica a estrutura do documento; a documentação orienta instalação, execução, funcionalidades e manutenção.'
    },
    hard: {
      question: 'Uma página de extensão precisa funcionar em celulares e desktops e ser compreensível por leitores de tela. Qual solução atende melhor a esses requisitos?',
      options: ['Usar HTML semântico, textos alternativos em imagens, hierarquia correta de títulos e CSS responsivo com Flexbox/Grid e media queries', 'Construir todo o conteúdo como imagens fixas e remover os atributos alt', 'Usar larguras fixas grandes e ocultar o excesso com overflow hidden', 'Substituir o HTML por tabelas de layout e desativar o viewport'],
      correctIndex: 0,
      explanation: 'A combinação de semântica, acessibilidade e layout responsivo melhora a experiência em diferentes dispositivos e para diferentes formas de navegação.'
    }
  }
        ]
      }
};


const SUBJECT_ORDER = [
  'Gestão de Projetos',
  'DevOps',
  'Análise e Projeto de Sistemas Orientados a Objetos',
  'Programação Back-End',
  'Desenvolvimento em Banco de Dados',
  'Projeto de Extensão em Programação'
];
const SUBJECT_META = Object.fromEntries(Object.entries(CURRICULUM).map(([name, data]) => [name, data]));
const STORAGE = {
  profile: 'classroom_av2_profile_v1',
  run: 'classroom_av2_active_run_v1',
  history: 'classroom_av2_history_v1'
};

let profile = null;
let activeRun = null;
let history = [];
let selectedAnswer = null;
let timerInterval = null;
let toastTimer = null;
let currentScreen = 'welcome';

const $ = id => document.getElementById(id);

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    console.warn('CLASSROOM AV2: falha ao ler dados locais.', error);
    return fallback;
  }
}
function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn('CLASSROOM AV2: falha ao salvar progresso.', error);
    toast('Não foi possível salvar os dados. Verifique o armazenamento do navegador.');
    return false;
  }
}
function toast(message) {
  const node = $('toast');
  node.textContent = message;
  node.classList.remove('hidden');
  node.style.display = 'block';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { node.style.display = 'none'; }, 3200);
}
function showScreen(name) {
  document.querySelectorAll('.screen').forEach(screen => screen.classList.toggle('active', screen.id === name));
  currentScreen = name;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function formatTime(seconds) {
  seconds = Math.max(0, Math.floor(seconds || 0));
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}
function elapsed() {
  if (!activeRun) return 0;
  return Math.floor((Date.now() - activeRun.startedAt) / 1000);
}
function calculateGrade(correct, total = TOTAL_QUESTIONS) {
  return Number(((correct / total) * 10).toFixed(1));
}
function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function populateSubjects(selected = '') {
  const select = $('subject');
  select.innerHTML = '<option value="" disabled selected>Selecione uma matéria</option>';
  SUBJECT_ORDER.forEach(subject => {
    const option = document.createElement('option');
    option.value = subject;
    option.textContent = subject;
    select.appendChild(option);
  });
  if (selected && SUBJECT_META[selected]) select.value = selected;
  updateSubjectSummary();
}
function updateSubjectSummary() {
  const subject = $('subject').value;
  $('subjectSummary').textContent = SUBJECT_META[subject]?.summary || 'Escolha a disciplina que deseja revisar.';
}
function buildGuide(topic, subject) {
  const subjectContext = {
    'Gestão de Projetos': 'Na gestão de projetos, as decisões devem considerar objetivos, entregas, partes interessadas, recursos, riscos e restrições. Relacione o conceito apresentado com o planejamento, a execução, o monitoramento e o encerramento do projeto.',
    'DevOps': 'No contexto DevOps, desenvolvimento e operações trabalham de forma integrada ao longo do ciclo de vida do software. Considere cultura, automação, colaboração, integração contínua, entrega contínua, monitoramento e feedback.',
    'Análise e Projeto de Sistemas Orientados a Objetos': 'Na análise e no projeto de sistemas, é importante identificar responsabilidades, dados, comportamentos e relações entre elementos do domínio. Compare a representação funcional com a modelagem orientada a objetos e observe como os conceitos de abstração, encapsulamento, herança e polimorfismo se aplicam.',
    'Programação Back-End': 'No desenvolvimento back-end, o servidor recebe requisições, executa regras de negócio, valida dados, pode acessar bancos de dados e devolve respostas ao cliente. Diferencie o processamento no navegador do processamento no servidor e considere segurança, protocolo HTTP e ciclo pedido/resposta.',
    'Desenvolvimento em Banco de Dados': 'No desenvolvimento de banco de dados, a modelagem organiza entidades, atributos e relacionamentos, enquanto o modelo relacional os representa em tabelas, colunas e chaves. A SQL permite consultar e modificar dados, definir estruturas, controlar transações e administrar permissões.',
    'Projeto de Extensão em Programação': 'Projetos de extensão aplicam conhecimentos acadêmicos a necessidades reais de uma comunidade ou público. Objetivos, requisitos, documentação, acessibilidade, HTML semântico e CSS responsivo contribuem para uma solução compreensível, utilizável e sustentável.'
  };
  return `${topic.concept} ${subjectContext[subject] || ''} Ao analisar a situação, identifique o objetivo do conceito, sua função prática e a relação com os demais elementos do conteúdo. Use essas pistas para construir o raciocínio antes de escolher uma alternativa.`;
}
function buildQuestion(subject, level, topic, template) {
  const correctText = template.options[template.correctIndex];
  return {
    subject,
    level,
    topic: topic.topic,
    guide: buildGuide(topic, subject),
    question: template.question,
    options: shuffleArray(template.options),
    correct: correctText,
    explanation: template.explanation,
    userAnswer: null,
    confirmed: false
  };
}
function makeQuestions(subject) {
  const meta = SUBJECT_META[subject];
  if (!meta || !Array.isArray(meta.topics) || meta.topics.length !== 6) return [];
  const topics = shuffleArray(meta.topics);
  const questions = [];
  LEVELS.forEach(level => {
    for (let i = 0; i < level.count; i++) {
      const topic = topics[i];
      questions.push(buildQuestion(subject, level.label, topic, topic[level.field]));
    }
  });
  return questions;
}
function saveRun() {
  if (!activeRun) return;
  activeRun.elapsedBefore = (activeRun.elapsedBefore || 0) + elapsed();
  activeRun.startedAt = Date.now();
  activeRun.score = activeRun.questions.filter(q => q.confirmed && q.userAnswer === q.correct).length;
  safeWrite(STORAGE.run, activeRun);
}
function startRun(resume = false) {
  if (!resume) {
    const name = $('studentName').value.trim();
    const subject = $('subject').value;
    if (!name || !subject || !SUBJECT_META[subject]) {
      $('setupForm').reportValidity();
      if (!subject) toast('Selecione uma matéria da AV2.');
      return;
    }
    profile = { name, subject };
    safeWrite(STORAGE.profile, profile);
    const questions = makeQuestions(subject);
    if (questions.length !== TOTAL_QUESTIONS) {
      toast('Não foi possível montar as 18 questões desta matéria.');
      return;
    }
    activeRun = {
      profile,
      questions,
      index: 0,
      answers: Array(TOTAL_QUESTIONS).fill(null),
      score: 0,
      startedAt: Date.now(),
      elapsedBefore: 0,
      createdAt: Date.now()
    };
    safeWrite(STORAGE.run, activeRun);
  } else if (!activeRun) {
    toast('Nenhum teste salvo para retomar.');
    return;
  } else {
    activeRun.startedAt = Date.now();
    safeWrite(STORAGE.run, activeRun);
  }
  selectedAnswer = null;
  renderQuestion();
  showScreen('quiz');
  startTimer();
}
function startTimer() {
  clearInterval(timerInterval);
  const update = () => {
    if (activeRun) $('quizTimer').textContent = formatTime((activeRun.elapsedBefore || 0) + elapsed());
  };
  update();
  timerInterval = setInterval(update, 1000);
}
function renderQuestion() {
  if (!activeRun) return;
  const index = activeRun.index;
  const q = activeRun.questions[index];
  $('quizSubject').textContent = activeRun.profile.subject;
  $('quizLevel').textContent = `Nível: ${q.level}`;
  $('questionCount').textContent = `Questão ${index + 1} de ${TOTAL_QUESTIONS}`;
  $('progress').style.width = `${((index + 1) / TOTAL_QUESTIONS) * 100}%`;
  $('concept').textContent = q.guide;
  $('questionText').textContent = q.question;
  $('answers').innerHTML = '';
  $('feedback').className = 'feedback hidden';
  $('feedback').textContent = '';
  $('confirmBtn').classList.toggle('hidden', q.confirmed);
  $('nextBtn').classList.toggle('hidden', !q.confirmed);
  $('confirmBtn').disabled = true;
  $('nextBtn').textContent = index === TOTAL_QUESTIONS - 1 ? 'Ver resultado →' : 'Próxima questão →';
  selectedAnswer = null;

  q.options.forEach((option, indexOption) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    const letter = document.createElement('span');
    letter.className = 'letter';
    letter.textContent = String.fromCharCode(65 + indexOption);
    const text = document.createElement('span');
    text.textContent = option;
    button.append(letter, text);
    if (q.confirmed) {
      button.disabled = true;
      if (option === q.correct) button.classList.add('correct');
      if (option === q.userAnswer && option !== q.correct) button.classList.add('wrong');
    } else {
      if (activeRun.selectedAnswer === option) {
        selectedAnswer = option;
        button.classList.add('selected');
        $('confirmBtn').disabled = false;
      }
      button.addEventListener('click', () => {
        selectedAnswer = option;
        activeRun.selectedAnswer = option;
        document.querySelectorAll('.answer').forEach(item => item.classList.remove('selected'));
        button.classList.add('selected');
        $('confirmBtn').disabled = false;
        safeWrite(STORAGE.run, activeRun);
      });
    }
    $('answers').appendChild(button);
  });
  if (q.confirmed) showFeedback(q);
  safeWrite(STORAGE.run, activeRun);
}
function showFeedback(question) {
  const correct = question.userAnswer === question.correct;
  const box = $('feedback');
  box.className = `feedback ${correct ? 'good' : 'bad'}`;
  const title = document.createElement('strong');
  title.textContent = correct ? 'Resposta correta!' : 'Resposta incorreta.';
  const detail = document.createElement('span');
  detail.textContent = `Alternativa correta: ${question.correct}. ${question.explanation}`;
  box.replaceChildren(title, detail);
}
function confirmAnswer() {
  if (selectedAnswer === null || !activeRun) return;
  const question = activeRun.questions[activeRun.index];
  question.userAnswer = selectedAnswer;
  question.confirmed = true;
  activeRun.answers[activeRun.index] = selectedAnswer;
  activeRun.selectedAnswer = null;
  activeRun.score = activeRun.questions.filter(q => q.confirmed && q.userAnswer === q.correct).length;
  saveRun();
  renderQuestion();
}
function nextQuestion() {
  if (!activeRun) return;
  if (activeRun.index < TOTAL_QUESTIONS - 1) {
    activeRun.index++;
    safeWrite(STORAGE.run, activeRun);
    renderQuestion();
  } else {
    finishRun();
  }
}
function classification(percent) {
  if (percent >= 85) return 'Excelente';
  if (percent >= 70) return 'Muito bom';
  if (percent >= 50) return 'Bom';
  return 'Precisa melhorar';
}
function finishRun() {
  if (!activeRun) return;
  clearInterval(timerInterval);
  const duration = (activeRun.elapsedBefore || 0) + elapsed();
  const correct = activeRun.questions.filter(q => q.userAnswer === q.correct).length;
  const total = TOTAL_QUESTIONS;
  const percent = Math.round((correct / total) * 100);
  const item = {
    name: activeRun.profile.name,
    subject: activeRun.profile.subject,
    correct,
    wrong: total - correct,
    total,
    percent,
    grade: calculateGrade(correct, total),
    classification: classification(percent),
    duration,
    finishedAt: Date.now(),
    questions: activeRun.questions
  };
  history = safeRead(STORAGE.history, []);
  history.unshift(item);
  safeWrite(STORAGE.history, history.slice(0, 50));
  localStorage.removeItem(STORAGE.run);
  activeRun = null;
  renderResults(item);
  updateHome();
  showScreen('results');
}
function renderResults(item) {
  $('resultTitle').textContent = `${item.name}, seu resultado`;
  $('resultPercent').textContent = `${item.percent}%`;
  $('resultGrade').textContent = `Nota: ${item.grade.toFixed(1)} / 10`;
  $('resultRank').textContent = `${item.subject} · ${classification(item.percent)}`;
  $('resultCorrect').textContent = item.correct;
  $('resultWrong').textContent = item.wrong;
  $('resultTime').textContent = formatTime(item.duration);
  const review = $('review');
  review.innerHTML = '';
  item.questions.forEach((q, i) => {
    const article = document.createElement('article');
    article.className = 'review-item';
    const title = document.createElement('h4');
    title.textContent = `${i + 1}. [${q.level} · ${q.topic}] ${q.question}`;
    const guide = document.createElement('p');
    guide.textContent = `Texto guia: ${q.guide}`;
    const answer = document.createElement('p');
    answer.textContent = `Sua resposta: ${q.userAnswer || 'Não respondida'}`;
    const correct = document.createElement('p');
    correct.className = 'review-answer';
    correct.textContent = `Resposta correta: ${q.correct}`;
    const explanation = document.createElement('p');
    explanation.textContent = `Explicação: ${q.explanation}`;
    article.append(title, guide, answer, correct, explanation);
    review.appendChild(article);
  });
}
function renderHistory() {
  history = safeRead(STORAGE.history, []);
  const list = $('historyList');
  list.innerHTML = '';
  if (!history.length) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = 'Nenhum teste concluído por enquanto.';
    list.appendChild(empty);
    return;
  }
  history.forEach(item => {
    const row = document.createElement('div');
    row.className = 'history-row';
    const left = document.createElement('div');
    left.textContent = `${item.subject} — ${item.classification}`;
    const small = document.createElement('small');
    small.textContent = `${new Date(item.finishedAt).toLocaleString('pt-BR')} · ${formatTime(item.duration)} · ${item.name}`;
    left.appendChild(small);
    const right = document.createElement('strong');
    right.textContent = `Nota ${Number(item.grade).toFixed(1)} (${item.percent}% · ${item.correct}/${item.total})`;
    row.append(left, right);
    list.appendChild(row);
  });
}
function updateHome() {
  history = safeRead(STORAGE.history, []);
  $('completedCount').textContent = history.length;
  $('bestPercent').textContent = history.length ? `${Math.max(...history.map(item => item.percent))}%` : '—';
  $('savedRun').textContent = activeRun ? 'Sim' : 'Não';
  if (profile) $('studentName').value = profile.name || '';
  if (profile?.subject && SUBJECT_META[profile.subject]) $('subject').value = profile.subject;
  updateSubjectSummary();
}
function renderResumeAction() {
  const area = $('resumeArea');
  area.innerHTML = '';
  if (!activeRun) return;
  const note = document.createElement('p');
  note.className = 'notice';
  note.textContent = `Há um teste em andamento: ${activeRun.profile.subject}, questão ${activeRun.index + 1} de ${TOTAL_QUESTIONS}.`;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn secondary';
  button.textContent = 'Retomar teste salvo';
  button.addEventListener('click', () => startRun(true));
  area.append(note, button);
}
function beginNewFromResult() {
  activeRun = null;
  updateHome();
  showScreen('setup');
}

$('startSetupBtn').addEventListener('click', () => {
  updateHome();
  showScreen('setup');
});
$('backWelcomeBtn').addEventListener('click', () => showScreen('welcome'));
$('subject').addEventListener('change', updateSubjectSummary);
$('setupForm').addEventListener('submit', event => {
  event.preventDefault();
  startRun(false);
});
$('confirmBtn').addEventListener('click', confirmAnswer);
$('nextBtn').addEventListener('click', nextQuestion);
$('historyBtn').addEventListener('click', () => { renderHistory(); showScreen('history'); });
$('historyHome').addEventListener('click', () => showScreen('setup'));
$('retryBtn').addEventListener('click', () => {
  if (!profile) return beginNewFromResult();
  $('studentName').value = profile.name;
  $('subject').value = profile.subject;
  startRun(false);
});
$('newBtn').addEventListener('click', beginNewFromResult);
$('homeBtn').addEventListener('click', () => showScreen('welcome'));
$('clearHistory').addEventListener('click', () => {
  if (confirm('Apagar todo o histórico AV2 salvo neste navegador?')) {
    history = [];
    safeWrite(STORAGE.history, history);
    renderHistory();
    updateHome();
  }
});
window.addEventListener('beforeunload', () => {
  if (activeRun) saveRun();
});

// Recupera exatamente a questão, as respostas confirmadas, a pontuação e o tempo acumulado.
profile = safeRead(STORAGE.profile, null);
activeRun = safeRead(STORAGE.run, null);
history = safeRead(STORAGE.history, []);
if (activeRun && (
  !Array.isArray(activeRun.questions) ||
  activeRun.questions.length !== TOTAL_QUESTIONS ||
  !activeRun.profile ||
  !SUBJECT_META[activeRun.profile.subject] ||
  !Number.isInteger(activeRun.index) ||
  activeRun.index < 0 ||
  activeRun.index >= TOTAL_QUESTIONS
)) {
  console.warn('CLASSROOM AV2: estado salvo incompatível; iniciando sem retomada.');
  activeRun = null;
  localStorage.removeItem(STORAGE.run);
}
populateSubjects(profile?.subject || '');
updateHome();
renderResumeAction();
