import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface HeroContent {
  title: string;
  subtitle: string;
  buttonText: string;
  phone: string;
  address: string;
}

export interface QuemSomosFeature {
  icon: string;
  title: string;
  description: string;
}

export interface QuemSomosContent {
  features: QuemSomosFeature[];
  paragraphs: string[];
}

export interface Tratamento {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Diferencial {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface FooterContent {
  phone: string;
  email: string;
  address: string;
  schedule: {
    weekdays: string;
    saturday: string;
  };
}

export interface ContatoContent {
  text: string;
  whatsappLink: string;
  phone: string;
  email: string;
  address: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private heroContent = new BehaviorSubject<HeroContent>({
    title: 'Bem-vindo à Clínica Fisio',
    subtitle: 'Cuidamos da sua saúde e bem-estar com tratamentos especializados em fisioterapia. Nossa missão é ajudar você a recuperar sua qualidade de vida.',
    buttonText: 'Entre em Contato',
    phone: '(11) 98765-4321',
    address: 'Rua Saúde, 123 - Centro - SP'
  });

  private quemSomosContent = new BehaviorSubject<QuemSomosContent>({
    features: [
      {
        icon: 'add_circle',
        title: 'Especialização em Fisioterapia',
        description: 'Equipe qualificada e tratamentos de alta qualidade.'
      },
      {
        icon: 'person_outline',
        title: 'Cuidado Personalizado',
        description: 'Tratamentos individualizados para cada paciente.'
      },
      {
        icon: 'bar_chart',
        title: 'Compromisso com Resultados',
        description: 'Dedicação para a recuperação e bem-estar.'
      }
    ],
    paragraphs: [
      'Nossa missão é ajudar você a recuperar sua saúde, aliviar dores e melhorar sua qualidade de vida com técnicas modernas e eficazes de fisioterapia.',
      'Trabalhamos com dedicação e compromisso para garantir o melhor atendimento e resultados satisfatórios em cada tratamento.'
    ]
  });

  private tratamentos = new BehaviorSubject<Tratamento[]>([
    { id: 1, icon: 'build', title: 'Fisioterapia Ortopédica', description: 'Tratamento de lesões musculoesqueléticas, fraturas e pós-operatórios.' },
    { id: 2, icon: 'accessibility_new', title: 'Fisioterapia Neurológica', description: 'Reabilitação para pacientes com condições neurológicas e AVC.' },
    { id: 3, icon: 'airline_seat_flat', title: 'Fisioterapia Respiratória', description: 'Tratamento de doenças respiratórias e melhora da capacidade pulmonar.' },
    { id: 4, icon: 'pregnant_woman', title: 'Fisioterapia Pélvica', description: 'Tratamento especializado para disfunções do assoalho pélvico.' },
    { id: 5, icon: 'elderly', title: 'Fisioterapia Geriátrica', description: 'Cuidados especializados para a terceira idade.' },
    { id: 6, icon: 'sports', title: 'Fisioterapia Esportiva', description: 'Prevenção e tratamento de lesões em atletas e praticantes de esportes.' }
  ]);

  private diferenciais = new BehaviorSubject<Diferencial[]>([
    { id: 1, icon: 'verified', title: 'Profissionais Qualificados', description: 'Equipe de fisioterapeutas especializados e certificados.' },
    { id: 2, icon: 'schedule', title: 'Atendimento Personalizado', description: 'Tratamentos individualizados de acordo com suas necessidades.' },
    { id: 3, icon: 'medical_services', title: 'Equipamentos Modernos', description: 'Utilizamos tecnologia de ponta para melhores resultados.' },
    { id: 4, icon: 'location_on', title: 'Localização Acessível', description: 'Fácil acesso e estacionamento disponível.' },
    { id: 5, icon: 'favorite', title: 'Ambiente Acolhedor', description: 'Espaço confortável e acolhedor para seu tratamento.' },
    { id: 6, icon: 'star', title: 'Excelência no Atendimento', description: 'Comprometimento com a qualidade e satisfação dos pacientes.' }
  ]);

  private footerContent = new BehaviorSubject<FooterContent>({
    phone: '(00) 0000-0000',
    email: 'contato@clinicafisio.com.br',
    address: 'Rua Exemplo, 123 - Centro',
    schedule: {
      weekdays: 'Segunda a Sexta: 8h às 18h',
      saturday: 'Sábado: 8h às 12h'
    }
  });

  private contatoContent = new BehaviorSubject<ContatoContent>({
    text: 'Estamos prontos para ajudar você. Entre em contato conosco através do WhatsApp e agende sua consulta.',
    whatsappLink: 'https://wa.me/5511987654321',
    phone: '(11) 98765-4321',
    email: 'contato@clinicafisio.com.br',
    address: 'Av. Exemplo, 123, Bairro Exemplar, São Paulo, SP'
  });

  // Observables
  heroContent$ = this.heroContent.asObservable();
  quemSomosContent$ = this.quemSomosContent.asObservable();
  tratamentos$ = this.tratamentos.asObservable();
  diferenciais$ = this.diferenciais.asObservable();
  footerContent$ = this.footerContent.asObservable();
  contatoContent$ = this.contatoContent.asObservable();

  // Getters
  getHeroContent(): HeroContent {
    return this.heroContent.value;
  }

  getQuemSomosContent(): QuemSomosContent {
    return this.quemSomosContent.value;
  }

  getTratamentos(): Tratamento[] {
    return this.tratamentos.value;
  }

  getDiferenciais(): Diferencial[] {
    return this.diferenciais.value;
  }

  getFooterContent(): FooterContent {
    return this.footerContent.value;
  }

  getContatoContent(): ContatoContent {
    return this.contatoContent.value;
  }

  // Setters
  updateHeroContent(content: HeroContent): void {
    this.heroContent.next(content);
  }

  updateQuemSomosContent(content: QuemSomosContent): void {
    this.quemSomosContent.next(content);
  }

  updateTratamentos(tratamentos: Tratamento[]): void {
    this.tratamentos.next(tratamentos);
  }

  addTratamento(tratamento: Omit<Tratamento, 'id'>): void {
    const current = this.tratamentos.value;
    const newId = Math.max(...current.map(t => t.id), 0) + 1;
    this.tratamentos.next([...current, { ...tratamento, id: newId }]);
  }

  updateTratamento(id: number, tratamento: Partial<Tratamento>): void {
    const current = this.tratamentos.value;
    const updated = current.map(t => t.id === id ? { ...t, ...tratamento } : t);
    this.tratamentos.next(updated);
  }

  deleteTratamento(id: number): void {
    const current = this.tratamentos.value;
    this.tratamentos.next(current.filter(t => t.id !== id));
  }

  updateDiferenciais(diferenciais: Diferencial[]): void {
    this.diferenciais.next(diferenciais);
  }

  addDiferencial(diferencial: Omit<Diferencial, 'id'>): void {
    const current = this.diferenciais.value;
    const newId = Math.max(...current.map(d => d.id), 0) + 1;
    this.diferenciais.next([...current, { ...diferencial, id: newId }]);
  }

  updateDiferencial(id: number, diferencial: Partial<Diferencial>): void {
    const current = this.diferenciais.value;
    const updated = current.map(d => d.id === id ? { ...d, ...diferencial } : d);
    this.diferenciais.next(updated);
  }

  deleteDiferencial(id: number): void {
    const current = this.diferenciais.value;
    this.diferenciais.next(current.filter(d => d.id !== id));
  }

  updateFooterContent(content: FooterContent): void {
    this.footerContent.next(content);
  }

  updateContatoContent(content: ContatoContent): void {
    this.contatoContent.next(content);
  }
}

