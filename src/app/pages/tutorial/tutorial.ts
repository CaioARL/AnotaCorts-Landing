import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { APP_VERSION, AppVersion } from '../../config/version.config';
import { COPY } from '../../config/copy';
import { Navbar } from '../../shared/navbar/navbar';
import { Footer } from '../../shared/footer/footer';

interface SectionLink {
  id: string;
  label: string;
  number: string;
}

interface SearchItem {
  sectionId: string;
  title: string;
  description: string;
  keywords: string;
}

@Component({
  selector: 'app-tutorial',
  imports: [CommonModule, RouterLink, Navbar, Footer],
  templateUrl: './tutorial.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './tutorial.css',
})
export class Tutorial {
  readonly appVersion: AppVersion = APP_VERSION;
  readonly t = COPY.tutorial;
  searchQuery = signal('');
  activeSection = signal<string>('inicio');
  menuOpen = signal(false);
  searchFocused = signal(false);

  sections: SectionLink[] = [
    { id: 'inicio', label: 'Primeiros passos', number: '01' },
    { id: 'dashboard', label: 'Início (Dashboard)', number: '02' },
    { id: 'gerenciar', label: 'Gerenciar', number: '03' },
    { id: 'equipe', label: 'Equipe', number: '04' },
    // { id: 'ranking', label: 'Ranking', number: '04' },
    { id: 'perfil', label: 'Perfil', number: '05' },
    { id: 'assinatura', label: 'Assinatura', number: '06' },
    { id: 'notificacoes', label: 'Notificações', number: '07' },
    { id: 'tema', label: 'Modo escuro/claro', number: '08' },
    { id: 'faq', label: 'Perguntas frequentes', number: '09' },
    { id: 'suporte', label: 'Suporte', number: '10' },
  ];

  constructor() {
    // Links como /tutorial#dashboard (ex.: "Ver no tutorial" da Home) abrem direto na seção
    const fragment = inject(ActivatedRoute).snapshot.fragment;
    if (fragment && this.sections.some((s) => s.id === fragment)) this.activeSection.set(fragment);
  }

  searchIndex: SearchItem[] = [
    {
      sectionId: 'inicio',
      title: 'Criar uma conta (Cadastro)',
      description: 'Como cadastrar uma nova conta no AnotaCorts em 3 etapas',
      keywords:
        'cadastro cadastrar registrar nova conta criar barbeiro etapa nome email senha cpf telefone cep endereço cnpj',
    },
    {
      sectionId: 'inicio',
      title: 'Confirmar e-mail',
      description: 'Digitar o código de 6 dígitos enviado por e-mail depois do cadastro',
      keywords: 'confirmar e-mail email codigo 6 digitos verificar reenviar corrigir cadastro',
    },
    {
      sectionId: 'inicio',
      title: 'Fazer login',
      description: 'Como entrar na sua conta (e-mail e senha, Google ou Apple)',
      keywords: 'login entrar acessar conta email senha google apple',
    },
    {
      sectionId: 'inicio',
      title: 'Esqueci minha senha',
      description: 'Recuperar acesso à conta quando você não lembra a senha',
      keywords: 'esqueci senha recuperar redefinir codigo email perdi nova senha',
    },
    {
      sectionId: 'inicio',
      title: 'Tour guiado',
      description: 'Conhecer o app passo a passo e rever o tutorial quando quiser',
      keywords: 'tour guiado tutorial ajuda passo a passo rever pular proximo interrogação',
    },
    {
      sectionId: 'dashboard',
      title: 'Escolher o período (Diário, Semana, Mês, Ano)',
      description: 'Filtrar dados por dia, semana, mês, ano ou datas personalizadas',
      keywords:
        'periodo diario dia semana mes ano personalizado data filtro datas dashboard inicio',
    },
    {
      sectionId: 'dashboard',
      title: 'Indicadores financeiros',
      description: 'Receita, lucro, despesas, comissão, fiados, retiradas, ticket médio e margem',
      keywords:
        'receita lucro despesas comissão fiados retiradas ticket medio margem clientes novos retorno frequencia indicadores cards detalhe',
    },
    {
      sectionId: 'dashboard',
      title: 'Fiados a receber',
      description: 'Ver quem deve e dar baixa quando o cliente pagar',
      keywords: 'fiado fiados receber recebido devendo pagar depois baixa cliente deve',
    },
    {
      sectionId: 'dashboard',
      title: 'Resumo da equipe no Início',
      description: 'Salários, comissões, vales e quanto pagar a cada colaborador',
      keywords: 'equipe resumo a pagar salario comissão vale colaborador produção mês',
    },
    {
      sectionId: 'dashboard',
      title: 'Gráficos e rankings',
      description: 'Evolução financeira, horários de pico, serviços e produtos mais vendidos',
      keywords:
        'grafico evolução financeira custos atendimentos dia semana horarios pico serviços produtos vendidos despesas categoria pagamento',
    },
    {
      sectionId: 'dashboard',
      title: 'Exportar relatório em PDF',
      description: 'Gerar o fechamento de caixa do período e compartilhar',
      keywords: 'pdf exportar relatorio fechamento caixa compartilhar contador imprimir',
    },
    {
      sectionId: 'gerenciar',
      title: 'Editar dados da barbearia',
      description: 'Atualizar nome, telefone e endereço da barbearia',
      keywords: 'barbearia editar nome telefone endereço informações',
    },
    {
      sectionId: 'gerenciar',
      title: 'Cadastrar cliente',
      description: 'Adicionar um novo cliente à sua base',
      keywords: 'cliente cadastrar adicionar novo nome telefone email base',
    },
    {
      sectionId: 'gerenciar',
      title: 'Editar ou excluir cliente',
      description: 'Atualizar ou remover um cliente cadastrado',
      keywords: 'cliente editar excluir remover deletar atualizar lapis lixeira',
    },
    {
      sectionId: 'gerenciar',
      title: 'Buscar cliente',
      description: 'Procurar cliente por nome, e-mail ou telefone',
      keywords: 'cliente buscar pesquisar procurar achar nome email telefone',
    },
    {
      sectionId: 'gerenciar',
      title: 'Criar novo atendimento',
      description: 'Agendar ou registrar um corte, barba, serviço ou venda de produto',
      keywords:
        'criar novo atendimento corte barba servico produto cliente data hora pagamento colaborador desconto',
    },
    {
      sectionId: 'gerenciar',
      title: 'Atendimento fiado',
      description: 'Registrar um atendimento que o cliente vai pagar depois',
      keywords: 'fiado pagar depois devendo forma pagamento atendimento receita',
    },
    {
      sectionId: 'gerenciar',
      title: 'Mudar status do atendimento',
      description: 'Agendado, confirmado, em andamento, concluído, cancelado, não compareceu',
      keywords:
        'status atendimento agendado confirmado andamento concluido cancelado nao compareceu mudar alterar etiqueta',
    },
    {
      sectionId: 'gerenciar',
      title: 'Filtrar e ordenar atendimentos',
      description: 'Filtrar por status ou colaborador, ordenar por data, cliente, valor ou status',
      keywords:
        'atendimento filtro filtrar ordenar buscar pesquisar status colaborador data valor nome cliente',
    },
    {
      sectionId: 'gerenciar',
      title: 'Cadastrar serviço',
      description: 'Adicionar serviços com preço, duração e cor',
      keywords: 'servico cadastrar adicionar novo preço duração cor corte barba sobrancelha',
    },
    {
      sectionId: 'gerenciar',
      title: 'Inativar/ativar serviço',
      description: 'Tirar um serviço dos novos atendimentos sem excluir o histórico',
      keywords: 'servico ativar desativar inativar olho ocultar histórico',
    },
    {
      sectionId: 'gerenciar',
      title: 'Cadastrar produto e controlar estoque',
      description: 'Adicionar produtos à venda com preço e estoque',
      keywords: 'produto produtos cadastrar estoque vender pomada shampoo oleo codigo barras preço',
    },
    {
      sectionId: 'gerenciar',
      title: 'Registrar nova despesa',
      description: 'Cadastrar gastos, pagamento do dono (pró-labore) ou retirada do dono',
      keywords:
        'despesa gasto registrar adicionar nova aluguel produto salario conta categoria subcategoria pagamento fornecedor pro-labore prolabore retirada dono',
    },
    {
      sectionId: 'gerenciar',
      title: 'Auditoria',
      description: 'Ver quem criou, editou ou excluiu dados da barbearia e quando',
      keywords: 'auditoria historico alterações quem mudou editou excluiu registro log colaborador',
    },
    {
      sectionId: 'gerenciar',
      title: 'Importar planilha',
      description: 'Trazer serviços, clientes e atendimentos de uma planilha CSV',
      keywords: 'importar planilha csv excel caderno migrar modelo serviços clientes atendimentos',
    },
    {
      sectionId: 'equipe',
      title: 'Cadastrar colaborador',
      description: 'Adicionar alguém da equipe com salário, comissão ou misto',
      keywords:
        'equipe colaborador funcionario barbeiro cadastrar novo salario comissão misto pagamento cargo',
    },
    {
      sectionId: 'equipe',
      title: 'Dar acesso ao app para o colaborador',
      description: 'Convidar por e-mail e escolher as permissões',
      keywords:
        'acesso app convite email permissões modelo barbeiro recepção gerente colaborador login',
    },
    {
      sectionId: 'equipe',
      title: 'Pausar, lançar vale ou encerrar colaborador',
      description: 'Ações de cada colaborador e o limite de vagas do plano',
      keywords:
        'pausar vale adiantamento encerrar remover restaurar limite vagas plano colaborador',
    },
    {
      sectionId: 'equipe',
      title: 'O que o colaborador vê',
      description: 'Meu Painel com comissão, vales e os atendimentos dele',
      keywords: 'meu painel colaborador comissão receber vales atendimentos permissões',
    },
    // {
    //   sectionId: 'ranking',
    //   title: 'Ver ranking de cortes',
    //   description: 'Pódio dos top 3 e lista a partir do 4º lugar',
    //   keywords: 'ranking pódio podium top 3 cortes posição competição campanha ouro prata bronze movimento',
    // },
    {
      sectionId: 'perfil',
      title: 'Editar dados pessoais',
      description: 'Atualizar nome, e-mail, telefone, CPF, endereço',
      keywords: 'perfil editar dados pessoais nome email telefone cpf data nascimento endereço cep',
    },
    {
      sectionId: 'perfil',
      title: 'Alterar senha',
      description: 'Trocar a senha em Perfil → Privacidade',
      keywords: 'senha alterar trocar mudar nova atual privacidade segurança',
    },
    {
      sectionId: 'perfil',
      title: 'Trocar o fuso horário',
      description: 'A bandeira no canto da foto define o fuso da barbearia',
      keywords: 'fuso horario bandeira pais estado horario dia mes',
    },
    {
      sectionId: 'perfil',
      title: 'Lembretes da equipe',
      description: 'Receber também os avisos dos atendimentos dos colaboradores',
      keywords: 'lembretes equipe aviso corte proximo agendamento atrasado colaboradores',
    },
    {
      sectionId: 'perfil',
      title: 'Excluir conta',
      description: 'Solicitar exclusão definitiva — você tem 90 dias para desistir',
      keywords: 'excluir conta deletar remover apagar 90 dias cancelar exclusão definitiva',
    },
    {
      sectionId: 'perfil',
      title: 'Cancelar exclusão e reativar conta',
      description: 'Reverter solicitação de exclusão pelo app ou pela tela de login',
      keywords:
        'reativar conta cancelar exclusão login tela acesso reativar restaurar 90 dias pendente',
    },
    {
      sectionId: 'perfil',
      title: 'Sair (Logout)',
      description: 'Como deslogar da sua conta',
      keywords: 'sair logout deslogar desconectar',
    },
    {
      sectionId: 'assinatura',
      title: 'Assinar um plano',
      description: 'Escolher um plano e pagar com PIX ou cartão',
      keywords:
        'assinatura plano assinar contratar comprar app store iphone android pix cartão pagamento mensal anual teste gratis',
    },
    {
      sectionId: 'assinatura',
      title: 'Pagar com cartão',
      description: 'Assinar usando um cartão salvo ou cadastrar um novo',
      keywords: 'pagar cartão cartao credito assinar salvo novo pagamento',
    },
    {
      sectionId: 'assinatura',
      title: 'Meus Cartões',
      description: 'Adicionar e remover cartões salvos',
      keywords: 'meus cartões cartao credito adicionar novo remover excluir salvo titular',
    },
    {
      sectionId: 'assinatura',
      title: 'Atualizar método de pagamento',
      description: 'Trocar entre cartão e PIX nas próximas cobranças',
      keywords: 'atualizar trocar metodo forma pagamento cartão pix renovação cobrança',
    },
    {
      sectionId: 'assinatura',
      title: 'Ver histórico de pagamentos',
      description: 'Conferir cobranças anteriores',
      keywords: 'histórico pagamentos cobrança valor data status forma',
    },
    {
      sectionId: 'assinatura',
      title: 'Cancelar assinatura',
      description: 'Como cancelar seu plano e quando há reembolso',
      keywords: 'cancelar assinatura plano encerrar parar reembolso estorno 7 dias',
    },
    {
      sectionId: 'notificacoes',
      title: 'Ver e gerenciar notificações',
      description: 'Marcar como lidas, excluir, selecionar várias',
      keywords:
        'notificação notificações sino aviso mensagem ler marcar lida excluir selecionar todas',
    },
    {
      sectionId: 'tema',
      title: 'Mudar tema (claro/escuro)',
      description: 'Alternar entre modo claro e escuro',
      keywords: 'tema modo escuro claro dark light sol lua aparência cor',
    },
    {
      sectionId: 'faq',
      title: 'Perguntas frequentes',
      description: 'Dúvidas mais comuns dos usuários',
      keywords: 'faq pergunta perguntas frequentes duvida ajuda',
    },
    {
      sectionId: 'suporte',
      title: 'Falar com o suporte',
      description: 'Ajuda e Suporte e o Grupo do WhatsApp',
      keywords: 'suporte contato ajuda atendimento equipe falar contatar whatsapp grupo comunidade',
    },
  ];

  filteredResults = computed<SearchItem[]>(() => {
    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return this.searchIndex
      .filter((item) => {
        const haystack = `${item.title} ${item.description} ${item.keywords}`.toLowerCase();
        return tokens.every((t) => haystack.includes(t));
      })
      .slice(0, 8);
  });

  currentIndex = computed(() => this.sections.findIndex((s) => s.id === this.activeSection()));

  currentSection = computed(() => this.sections[this.currentIndex()] ?? this.sections[0]);

  prevSection = computed<SectionLink | null>(() => {
    const i = this.currentIndex();
    return i > 0 ? this.sections[i - 1] : null;
  });

  nextSection = computed<SectionLink | null>(() => {
    const i = this.currentIndex();
    return i < this.sections.length - 1 ? this.sections[i + 1] : null;
  });

  onSearchInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
  }

  clearSearch() {
    this.searchQuery.set('');
  }

  setSearchFocused(value: boolean) {
    if (!value) {
      setTimeout(() => this.searchFocused.set(false), 150);
      return;
    }
    this.searchFocused.set(true);
  }

  selectSearchResult(item: SearchItem) {
    this.goTo(item.sectionId);
    this.searchQuery.set('');
    this.searchFocused.set(false);
  }

  goTo(id: string) {
    this.activeSection.set(id);
    this.menuOpen.set(false);
  }

  toggleMenu() {
    this.menuOpen.update((v) => !v);
  }
}
