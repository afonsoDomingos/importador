import React from 'react';
import {
  Globe,
  CreditCard,
  Ship,
  Plane,
  Factory,
  Wrench,
  Check,
  ArrowRight,
  Download,
  User,
  Building2,
  FileText,
  PhoneCall,
  MapPin,
} from 'lucide-react';
import { downloadChecklistPdf } from '../lib/checklistPdf';

interface AboutViewProps {
  onOpenRfq: () => void;
  onOpenLogistics: () => void;
  onBackToCatalog: () => void;
}

const SERVICES = [
  {
    title: 'Importação Internacional',
    icon: <Globe className="w-5 h-5 text-white" />,
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
    bullets: [
      'Compra de produtos no exterior',
      'Importação China → Moçambique',
      'Gestão completa do processo',
      'Você não precisa saber nada sobre importação',
    ],
    action: 'rfq',
  },
  {
    title: 'Pagamento Internacional',
    icon: <CreditCard className="w-5 h-5 text-white" />,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    bullets: [
      'Pagamos os seus fornecedores na China',
      'Eliminamos bloqueios bancários',
      'Câmbio transparente',
      'Sem burocracia',
    ],
    action: 'rfq',
  },
  {
    title: 'Logística Marítima',
    icon: <Ship className="w-5 h-5 text-white" />,
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=800&q=80',
    bullets: [
      'Frete marítimo 30–60 dias',
      'Ideal para grandes volumes',
      'Documentação alfandegária',
      'Desembaraço incluído',
    ],
    action: 'logistics',
  },
  {
    title: 'Logística Aérea',
    icon: <Plane className="w-5 h-5 text-white" />,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
    bullets: [
      'Entrega expressa 3–15 dias',
      'Para encomendas urgentes',
      'Rastreio em tempo real',
      'Seguro de mercadoria',
    ],
    action: 'logistics',
  },
  {
    title: 'Equipamentos Industriais',
    icon: <Factory className="w-5 h-5 text-white" />,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    bullets: [
      'Máquinas e equipamentos industriais',
      'Importação sob encomenda',
      'Instalação no local incluída',
      'Soluções chave-na-mão',
    ],
    action: 'rfq',
  },
  {
    title: 'Manutenção e Suporte',
    icon: <Wrench className="w-5 h-5 text-white" />,
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80',
    bullets: [
      'Diagnóstico técnico',
      'Manutenção preventiva e corretiva',
      'Suporte pós-venda',
      'Peças de reposição',
    ],
    action: 'rfq',
  },
];

export const AboutView: React.FC<AboutViewProps> = ({
  onOpenRfq,
  onOpenLogistics,
  onBackToCatalog,
}) => {
  return (
    <section className="max-w-[1440px] mx-auto px-4 lg:px-6 py-8 space-y-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0a2540] via-[#0041a8] to-[#0056d2] rounded-3xl p-8 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
            Sobre Nós · Solutions Importadora & Logistics Services
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-1.5 leading-tight">
            Conectamos Moçambique às maiores fábricas do mundo
          </h1>
          <p className="text-sm text-blue-100 mt-3 leading-relaxed">
            Cuidamos de todo o processo de importação: pesquisa de fornecedores verificados, pagamento internacional sem bloqueios, transporte marítimo ou aéreo e desembaraço aduaneiro até à entrega.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            onClick={downloadChecklistPdf}
            className="px-5 py-3 rounded-full bg-white text-[#0056d2] font-bold text-xs sm:text-sm flex items-center gap-2 hover:bg-blue-50 transition shadow cursor-pointer"
          >
            <Download className="w-4 h-4" /> Baixar checklist em PDF
          </button>
          <button
            onClick={onBackToCatalog}
            className="px-5 py-3 rounded-full border border-white/30 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm transition cursor-pointer"
          >
            Ver Catálogo
          </button>
        </div>
      </div>

      {/* 6 Principais Serviços */}
      <div>
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0056d2]">
            Nossos Serviços
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
            Soluções Completas de Importação e Logística
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((svc) => (
            <div
              key={svc.title}
              className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col"
            >
              <div className="relative h-52 bg-slate-100 overflow-hidden">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-[#0077ff] flex items-center justify-center shadow-md">
                  {svc.icon}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                    {svc.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {svc.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#0077ff] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={svc.action === 'logistics' ? onOpenLogistics : onOpenRfq}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0077ff] hover:text-[#0056d2] cursor-pointer w-fit"
                >
                  Ver detalhes <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Checklist de Importação */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 space-y-8 shadow-xs">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Checklist de Importação
          </h2>
          <p className="text-sm text-slate-600">
            Use este checklist para preparar a sua importação. A nossa equipa orienta-o em cada passo — basta enviar uma mensagem no WhatsApp{' '}
            <a
              href="https://wa.me/258879505901"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0056d2] font-bold hover:underline"
            >
              +258 87 950 5901
            </a>.
          </p>
          <div className="pt-2">
            <button
              onClick={downloadChecklistPdf}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0099ff] hover:bg-[#0077ff] text-white font-bold text-sm shadow-md transition cursor-pointer"
            >
              <Download className="w-4 h-4" /> Baixar checklist em PDF
            </button>
          </div>
        </div>

        {/* Particulares vs Empresas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0077ff] flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">Particulares</h3>
                <p className="text-xs text-slate-500">Para importações pessoais</p>
              </div>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {[
                'BI ou Passaporte válido',
                'NUIT (Número Único de Identificação Tributária)',
                'Comprovativo de morada',
                'Fatura proforma do fornecedor',
                'Descrição detalhada da mercadoria',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0077ff] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0077ff] flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">Empresas</h3>
                <p className="text-xs text-slate-500">Importação corporativa e revenda</p>
              </div>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {[
                'Alvará de comerciante / certidão comercial',
                'NUIT da empresa',
                'BI do representante legal',
                'Fatura proforma assinada pelo fornecedor',
                'Packing list e Bill of Lading (B/L) ou AWB',
                'Licença de importação (quando aplicável)',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0077ff] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Informação que precisamos de si */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6">
          <h3 className="font-extrabold text-base text-slate-900 mb-3">
            Informação que precisamos de si
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-slate-700">
            {[
              'Tipo de produto e quantidade',
              'Origem (China, Dubai, Turquia, etc.)',
              'Modal preferido (aéreo 3-7 dias / marítimo 25-45 dias)',
              'Cidade de entrega em Moçambique',
              'Prazo desejado',
            ].map((info) => (
              <div key={info} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#0077ff] shrink-0" />
                <span>{info}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Nota de Apoio */}
        <div className="rounded-2xl bg-blue-50/70 border border-blue-100 p-4 flex items-center gap-3 text-xs sm:text-sm text-slate-700">
          <FileText className="w-5 h-5 text-[#0077ff] shrink-0" />
          <span>
            <strong>Não tem todos os documentos?</strong> Sem problema — a nossa equipa orienta-o passo a passo no processo, incluindo NUIT e licenças quando necessário.
          </span>
        </div>

        {/* Contactos */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/258879505901"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-bold text-[#0056d2] hover:underline"
            >
              <PhoneCall className="w-4 h-4" /> WhatsApp +258 87 950 5901
            </a>
            <a href="tel:+258848606641" className="flex items-center gap-1.5 font-semibold hover:text-[#0056d2]">
              <PhoneCall className="w-4 h-4" /> Tel +258 84 860 6641
            </a>
            <a
              href="https://www.facebook.com/people/Solutions-Importadora-Mz/61578281615792/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#0056d2] hover:underline"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/solutions.importadora.mz"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#0056d2] hover:underline"
            >
              Instagram
            </a>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#0056d2]" />
            <span>Bairro da Coop, próximo à Praça da OMM, Rua D / Rua Luís Alcântara dos Santos nº 12, Maputo</span>
          </div>
        </div>
      </div>
    </section>
  );
};
