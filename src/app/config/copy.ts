/**
 * Centralized static text / copy for all pages.
 * Update this file to change any UI text across the entire app.
 */
export const COPY = {
  brand: {
    logoAccent: 'Anota',
    logoRest: 'Corts',
    fullName: 'AnotaCorts',
  },

  nav: {
    links: [
      { label: 'Início', route: '/' },
      { label: 'Sobre', route: '/sobre' },
      { label: 'Métricas', route: '/metricas' },
      { label: 'Tutorial', route: '/tutorial' },
    ],
  },

  footer: {
    copy: '© 2026 AnotaCorts. Todos os direitos reservados.',
    links: [
      { label: 'Tutorial', route: '/tutorial' },
      { label: 'Sobre', route: '/sobre' },
      { label: 'Privacidade', route: '/privacidade' },
      { label: 'Termos', route: '/termos' },
    ],
  },

  home: {
    hero: {
      eyebrow: 'App de gestão para barbearias',
      title: 'Sua barbearia,',
      titlePrefix: 'no pró',
      titleHighlight: 'ximo nível.',
      description: 'Gerencie atendimentos, despesas e faturamento em um só lugar.',
    },
    store: {
      googlePlay: { prefix: 'DISPONÍVEL NO', label: 'Google Play' },
      appStore: { prefixAvailable: 'BAIXAR NA', prefixSoon: 'EM BREVE NA', label: 'App Store' },
    },
    stats: {
      sectionTag: 'Ecossistema',
      title: 'A evolução do nosso',
      titleHighlight: 'ecossistema',
      subtitle:
        'Acompanhe em tempo real os indicadores de escala, frequência e engajamento das barbearias que crescem com o AnotaCorts.',
      cards: [
        { label: 'Barbearias ativas', badge: 'Profissionais de elite' },
        { label: 'Cortes realizados', badge: 'Atendimentos concluídos' },
        { label: 'Média de cortes', badge: 'Por estabelecimento' },
      ],
      engagement: {
        title: 'Fidelização e uso recorrente',
        description:
          'O AnotaCorts é inserido no coração da rotina diária das barbearias. O índice de engajamento mostra a proporção de estabelecimentos ativos por volume de cortes registrados.',
        bars: [
          { label: 'Uso regular (≥ 10 cortes)' },
          { label: 'Uso frequente (≥ 50 cortes)' },
          { label: 'Uso intenso (≥ 100 cortes)' },
        ],
      },
      states: {
        title: 'Atividade por estado',
        subtitle: 'Abrangência nos estados com barbearias ativas:',
        empty: 'Nenhuma barbearia ativa cadastrada ainda.',
      },
    },
    cta: {
      sectionTag: 'COMECE AGORA',
      title: 'Pronto para transformar sua barbearia?',
      description: 'Baixe o AnotaCorts e comece a ter controle total do seu negócio.',
    },
    features: {
      title: 'Funcionalidades do AnotaCorts',
      // Funcionalidade mais recente, em destaque acima da grade
      highlight: {
        badge: 'NOVO',
        icon: 'bx-user-plus',
        title: 'COLABORADORES E COMISSÕES',
        description:
          'Cadastre os colaboradores da sua barbearia e acompanhe as comissões de cada um.',
      },
      subtitle: 'Escolha uma área e veja a tela do app que resolve cada parte do seu dia.',
      // Só o que o app tem hoje (conferido com a página Tutorial). Ranking, horários de
      // funcionamento e cartões salvos ficam de fora enquanto não estiverem disponíveis.
      // image: print do app em public/features; tutorial: seção da página Tutorial (#id);
      // stat: número ao vivo da API (LandingMetrics) mostrado junto da funcionalidade.
      groups: [
        {
          id: 'dia',
          label: 'Organize o dia',
          icon: 'bx-calendar-check',
          items: [
            {
              icon: 'bx-calendar-check',
              name: 'Gestão de atendimentos',
              benefit: 'Registre cada corte em segundos',
              description:
                'Anote o serviço, o cliente e o valor na hora e acompanhe o status: agendado, confirmado, em andamento ou concluído.',
              image: 'features/atendimentos.webp',
              tutorial: 'gerenciar',
              stat: { key: 'totalAtendimentosRealizados', label: 'atendimentos já registrados' },
            },
            {
              icon: 'bx-group',
              name: 'Cadastro de clientes',
              benefit: 'Conheça cada cliente pelo nome',
              description:
                'Guarde contato e histórico de cada cliente e encontre qualquer um pela busca.',
              image: 'features/clientes.webp',
              tutorial: 'gerenciar',
              stat: { key: 'totalClientesGerenciados', label: 'clientes cadastrados no app' },
            },
            {
              icon: 'bx-cut',
              name: 'Catálogo de serviços',
              benefit: 'Seus preços e tempos sempre à mão',
              description:
                'Cadastre cortes, barba e combos com preço, duração e cor. Na hora de anotar, é só escolher.',
              image: 'features/servicos.webp',
              tutorial: 'gerenciar',
              stat: { key: 'totalServicosCadastrados', label: 'serviços cadastrados' },
            },
            {
              icon: 'bx-bell',
              name: 'Notificações',
              benefit: 'Fique sabendo de tudo sem abrir o app',
              description:
                'Receba alertas de novos agendamentos, mudanças de status e atualizações importantes.',
              image: 'features/notificacoes.webp',
              tutorial: 'notificacoes',
            },
          ],
        },
        {
          id: 'dinheiro',
          label: 'Controle o dinheiro',
          icon: 'bx-wallet',
          items: [
            {
              icon: 'bx-line-chart',
              name: 'Dashboard financeiro',
              benefit: 'Saiba quanto sobrou no fim do mês',
              description:
                'Receita, despesas, lucro e margem do dia, da semana ou do mês, com a evolução em gráfico.',
              image: 'features/financeiro.webp',
              tutorial: 'dashboard',
              stat: { key: 'totalBarbeariasAtivas', label: 'barbearias acompanham o caixa no app' },
            },
            {
              icon: 'bx-wallet',
              name: 'Controle de despesas',
              benefit: 'Veja para onde vai cada centavo',
              description:
                'Registre aluguel, produtos e outros gastos por categoria e saiba quanto custa manter a barbearia.',
              image: 'features/despesas.webp',
              tutorial: 'gerenciar',
              stat: { key: 'totalDespesasRegistradas', label: 'despesas registradas' },
            },
            {
              icon: 'bx-credit-card',
              name: 'Formas de pagamento',
              benefit: 'Pix, cartão, dinheiro ou fiado',
              description:
                'Informe como cada atendimento foi pago: dinheiro, Pix, cartão de débito, cartão de crédito ou fiado. As despesas também guardam a forma de pagamento.',
              image: 'features/pagamentos.webp',
              tutorial: 'gerenciar',
            },
            {
              icon: 'bx-sync',
              name: 'Cadastro recorrente',
              benefit: 'O que se repete, o app anota sozinho',
              description:
                'Ao lançar uma despesa que se repete, como o aluguel, marque "Recorrente (mensal)?" e o app lança os próximos meses sozinho. O salário fixo dos colaboradores também entra todo mês.',
              image: 'features/recorrente.webp',
              tutorial: 'faq',
            },
          ],
        },
        {
          id: 'negocio',
          label: 'Entenda o negócio',
          icon: 'bx-bar-chart-alt-2',
          items: [
            {
              icon: 'bx-time-five',
              name: 'Horários de pico',
              benefit: 'Descubra seus horários mais movimentados',
              description:
                'Veja os dias da semana e os horários com mais atendimentos e planeje a agenda e a equipe.',
              image: 'features/horarios-pico.webp',
              tutorial: 'dashboard',
            },
            {
              icon: 'bx-trending-up',
              name: 'Serviços mais vendidos',
              benefit: 'Saiba o que seus clientes mais pedem',
              description:
                'Descubra quais serviços e produtos mais saem para ajustar preços, montar combos e criar promoções.',
              image: 'features/mais-vendidos.webp',
              tutorial: 'dashboard',
            },
            {
              icon: 'bx-refresh',
              name: 'Frequência de retorno',
              benefit: 'Saiba de quanto em quanto tempo o cliente volta',
              description:
                'Acompanhe a fidelização com o intervalo médio entre as visitas e os clientes novos do período.',
              image: 'features/retorno.webp',
              tutorial: 'dashboard',
            },
          ],
        },
        {
          id: 'equipe',
          label: 'Gerencie a equipe',
          icon: 'bx-id-card',
          items: [
            {
              icon: 'bx-user-plus',
              name: 'Cadastro de colaboradores',
              benefit: 'Toda a equipe organizada no app',
              description:
                'Cadastre barbeiros e recepcionistas, veja quem está ativo e pause ou encerre quando precisar.',
              image: 'features/equipe.webp',
              tutorial: 'equipe',
            },
            {
              icon: 'bx-money',
              name: 'Salário e comissão',
              benefit: 'Salário fixo, comissão ou os dois',
              description:
                'Escolha salário fixo, comissão ou os dois, com o percentual sobre serviços e produtos e o dia do pagamento.',
              image: 'features/remuneracao.webp',
              tutorial: 'equipe',
            },
            {
              icon: 'bx-lock-alt',
              name: 'Permissões de acesso',
              benefit: 'Cada um vê só o que precisa',
              description:
                'Dê um login para cada colaborador e escolha, por área, o que ele pode ver, criar e editar.',
              image: 'features/permissoes.webp',
              tutorial: 'equipe',
            },
            {
              icon: 'bx-user-check',
              name: 'Painel do colaborador',
              benefit: 'O barbeiro acompanha o próprio mês',
              description:
                'Cada colaborador vê os atendimentos dele e quanto tem a receber no mês.',
              image: 'features/painel-colaborador.webp',
              tutorial: 'equipe',
            },
          ],
        },
      ],
      multiDevice: 'Use a mesma conta em mais de um celular, ideal para barbearias com equipe.',
      tutorialLink: 'Ver no tutorial',
      // Versão A do teste A/B (grade de 12 cards); a versão B é o explorador acima (groups)
      gridItems: [
        { icon: 'bx-line-chart', title: 'DASHBOARD FINANCEIRO' },
        { icon: 'bx-calendar-check', title: 'GESTÃO DE ATENDIMENTOS' },
        { icon: 'bx-group', title: 'CADASTRO DE CLIENTES' },
        { icon: 'bx-cut', title: 'CATÁLOGO DE SERVIÇOS' },
        { icon: 'bx-wallet', title: 'CONTROLE DE DESPESAS' },
        { icon: 'bx-credit-card', title: 'FORMAS DE PAGAMENTO' },
        { icon: 'bx-time-five', title: 'HORÁRIOS DE PICO' },
        { icon: 'bx-trending-up', title: 'SERVIÇOS MAIS VENDIDOS' },
        { icon: 'bx-refresh', title: 'FREQUÊNCIA DE RETORNO' },
        { icon: 'bx-sync', title: 'CADASTRO RECORRENTE' },
        { icon: 'bx-bell', title: 'NOTIFICAÇÕES' },
        { icon: 'bx-devices', title: 'USE EM MAIS DE UM CELULAR' },
      ],
    },
    loading: 'Carregando indicadores de atividade...',
  },

  about: {
    hero: {
      breadcrumb: { home: 'Home', current: 'Sobre' },
      title: 'Conheça o',
      titleHighlight: 'AnotaCorts',
      description:
        'A plataforma completa de gestão criada especialmente para barbearias. Simplifique sua rotina, controle suas finanças e leve seu negócio para o próximo nível.',
    },
    story: {
      tag: 'Nossa história',
      title: 'Feito por quem entende o dia a dia da barbearia',
      p1: 'Sabemos que a rotina de um barbeiro vai muito além do corte. São despesas para controlar, pagamentos para acompanhar, metas para bater e um negócio inteiro para gerenciar.',
      p2: 'O AnotaCorts nasceu dessa necessidade real. Desenvolvemos uma ferramenta intuitiva que coloca todas as informações do seu negócio em um único lugar, com uma interface limpa e objetiva — para que você gaste menos tempo com planilhas e mais tempo fazendo o que faz de melhor.',
    },
    features: {
      tag: 'Funcionalidades',
      title: 'Por que escolher o AnotaCorts?',
      subtitle: 'Tudo pensado para facilitar a gestão da sua barbearia.',
      items: [
        {
          number: '01',
          title: 'Dashboard Inteligente',
          description:
            'Visualize lucro, faturamento e despesas com gráficos dinâmicos. Tenha a saúde financeira do seu negócio sempre à vista.',
        },
        {
          number: '02',
          title: 'Controle de Despesas',
          description:
            'Organize cada gasto por categoria. Saiba exatamente para onde vai cada centavo e mantenha sua barbearia no verde.',
        },
        {
          number: '03',
          title: 'Tempo Real',
          description:
            'Receba atualizações instantâneas sobre pagamentos e status do negócio. Informação na hora que você precisa.',
        },
        {
          number: '04',
          title: 'Seguro e Confiável',
          description:
            'Seus dados protegidos com criptografia de ponta. Acesse de qualquer lugar com total segurança.',
        },
        {
          number: '05',
          title: 'Atendimentos Completos',
          description:
            'Registre cortes, gerencie clientes, controle status e acompanhe cada atendimento do começo ao fim.',
        },
        {
          number: '06',
          title: 'Notificações em Tempo Real',
          description:
            'Receba alertas instantâneos sobre pagamentos confirmados, novos atendimentos e atualizações importantes.',
        },
      ],
    },
    gallery: {
      tag: 'Galeria',
      title: 'Veja o app em ação',
      subtitle: 'Navegue pelas telas e conheça a experiência AnotaCorts.',
    },
    cta: {
      title: 'Pronto para transformar sua barbearia?',
      description: 'Baixe o AnotaCorts e comece a ter controle total do seu negócio.',
    },
  },

  metrics: {
    hero: {
      breadcrumb: { home: 'Home', current: 'Métricas' },
      title: 'Os números que movem o',
      titleHighlight: 'AnotaCorts',
      subtitle:
        'Transparência sobre a escala, o engajamento e o alcance das barbearias que crescem com a nossa plataforma. Dados agregados e atualizados continuamente.',
    },
    status: { online: 'Plataforma Online', unstable: 'Plataforma Instável' },
    loading: 'Carregando métricas da plataforma...',
    error: 'Não foi possível carregar as métricas no momento.',
    retry: 'Tentar novamente',
    cache: {
      nextUpdate: 'Dados serão atualizados em',
      fresh: 'Dados recém-atualizados',
    },
    userStats: {
      registered: {
        label: 'Usuários cadastrados',
        sub: 'total de contas registradas na plataforma',
      },
      active: { label: 'Usuários ativos', subSuffix: '% da base — não excluíram a conta' },
    },
    kpis: {
      barbeariasAtivas: { label: 'Barbearias ativas', badge: 'cadastradas no total' },
      cortes: { label: 'Cortes realizados', badge: 'Atendimentos concluídos' },
      clientes: { label: 'Clientes gerenciados', badge: 'Base de clientes das barbearias' },
      servicos: { label: 'Serviços cadastrados', badge: 'Cortes, barbas e combos' },
      atendimentos: { label: 'Atendimentos registrados', badge: 'Todos os status' },
      despesas: { label: 'Despesas registradas', badge: 'Controle financeiro ativo' },
    },
    highlights: {
      mediaCortes: 'Média de cortes por barbearia',
      estados: 'Estados com barbearias ativas',
      uptime: 'Disponibilidade da plataforma',
    },
    growth: {
      sectionTag: 'Crescimento',
      title: 'Crescimento da base de usuários',
      description:
        'Entradas representam novos cadastros. Os totais deixam explícita a base monitorada e quantos usuários seguem ativos dentro da janela observada.',
      legend: 'Entradas',
      noData: 'Ainda não há histórico suficiente para exibir o gráfico.',
      monthly: 'Mensal',
      daily: 'Diário',
      apply: 'Aplicar',
      rangeHint: 'Até 90 dias por consulta, sem datas futuras.',
      rangeErrors: {
        FUTURE: 'Escolha datas até hoje.',
        ORDER: 'A data inicial precisa ser antes da final.',
        TOO_LONG: 'O intervalo pode ter no máximo 90 dias.',
      },
      loadError: 'Não foi possível carregar o gráfico desse período. Tente de novo.',
      kpis: {
        monitorados: {
          label: 'Usuários na base monitorada',
          note: 'Cadastros identificados na janela do gráfico',
        },
        ativos: { label: 'Usuários ativos', note: 'Não solicitaram exclusão nesse período' },
        saldo: { label: 'Saldo líquido da janela' },
      },
    },
    engagement: {
      title: 'Fidelização e uso recorrente',
      description:
        'O AnotaCorts é inserido no coração da rotina diária das barbearias. O índice de engajamento mostra a proporção de estabelecimentos ativos por volume de cortes registrados na plataforma.',
      bars: [
        { label: 'Uso regular (≥ 10 cortes)' },
        { label: 'Uso frequente (≥ 50 cortes)' },
        { label: 'Uso intenso (≥ 100 cortes)' },
      ],
      states: {
        title: 'Atividade por estado',
        subtitle: 'Abrangência nos estados com barbearias ativas:',
        empty: 'Ainda não há distribuição geográfica disponível.',
      },
    },
    cta: {
      title: 'Faça parte desses números',
      description: 'Junte-se às barbearias que profissionalizam a gestão com o AnotaCorts.',
      button: 'Conhecer o app',
    },
  },

  tutorial: {
    hero: {
      breadcrumb: { home: 'Home', current: 'Tutorial' },
      title: 'Tutorial',
      titleHighlight: 'AnotaCorts',
      description:
        'Aprenda passo a passo como usar todas as funcionalidades do app para gerenciar sua barbearia — do cadastro às finanças, atendimentos e ranking.',
    },
    search: {
      placeholder: 'Buscar tópico (ex: cadastro, despesa, ranking...)',
      empty: 'Nenhum resultado encontrado.',
    },
  },

  privacy: {
    breadcrumb: { home: 'Home', current: 'Privacidade' },
    title: 'Política de',
    titleHighlight: 'Privacidade',
    description:
      'Como coletamos, usamos, armazenamos e protegemos seus dados pessoais, em conformidade com a LGPD.',
    updatedAt: 'Atualizado em 1 de Dezembro de 2026',
    intro:
      'O Anota Corts tem o compromisso de proteger sua privacidade e seus dados pessoais. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações, em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).',
    controller: 'Anota Corts Tecnologia LTDA',
    dpoEmail: 'anotacorts@gmail.com',
  },

  terms: {
    breadcrumb: { home: 'Home', current: 'Termos' },
    title: 'Termos de',
    titleHighlight: 'Uso',
    description:
      'As regras e condições para usar o aplicativo AnotaCorts, com seus direitos e responsabilidades.',
    updatedAt: 'Atualizado em 25 de Janeiro de 2026',
    intro:
      'Bem-vindo ao Anota Corts! Ao utilizar nosso aplicativo, você concorda com os termos e condições descritos abaixo. Leia atentamente antes de continuar.',
  },
} as const;

export type Copy = typeof COPY;
