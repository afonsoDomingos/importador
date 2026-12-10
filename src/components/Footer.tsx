import React, { useState } from 'react';
import { ShieldCheck, Ship, PhoneCall, MapPin, X } from 'lucide-react';

interface FooterProps {
  onOpenRfq: () => void;
  onOpenLogistics: () => void;
  onOpenSell: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenRfq,
  onOpenLogistics,
  onOpenSell,
}) => {
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <footer className="bg-white border-t border-slate-200 mt-12">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-xs text-slate-600">
          <div className="col-span-2 md:col-span-1 space-y-3">
            <div className="text-base font-extrabold text-[#0056d2]">
              Solutions <span className="text-[#0a1f44]">Importadora</span>
            </div>
            <p className="leading-relaxed text-slate-500">
              Solutions Importadora & Logistics Services — A maior plataforma B2B de importação, consolidação de cargas e desembaraço aduaneiro para Moçambique.
            </p>
            <div className="flex items-start gap-1.5 text-slate-700 font-semibold leading-snug">
              <MapPin className="w-4 h-4 text-[#0056d2] shrink-0 mt-0.5" />
              <span>Bairro da Coop, próximo à Praça da OMM, Rua D. 3.º edifício à direita, portão preto, n.º 26.</span>
            </div>
            <div className="space-y-1">
              <a
                href="https://wa.me/258879260334"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-700 hover:text-[#0056d2] font-semibold"
              >
                <PhoneCall className="w-4 h-4 text-[#0056d2]" /> +258 87 926 0334 (WhatsApp)
              </a>
              <a
                href="tel:+258848606641"
                className="flex items-center gap-1.5 text-slate-700 hover:text-[#0056d2] font-semibold"
              >
                <PhoneCall className="w-4 h-4 text-[#0056d2]" /> +258 84 860 6641
              </a>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://www.facebook.com/people/Solutions-Importadora-Mz/61578281615792/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0056d2] hover:underline font-semibold"
                >
                  Facebook
                </a>
                <span className="text-slate-300">·</span>
                <a
                  href="https://www.instagram.com/solutions.importadora.mz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0056d2] hover:underline font-semibold"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-3 text-sm">Obter Suporte</h4>
            <ul className="space-y-2">
              <li><button onClick={onOpenRfq} className="hover:text-[#0056d2] cursor-pointer">Central de Ajuda</button></li>
              <li><button onClick={onOpenRfq} className="hover:text-[#0056d2] cursor-pointer">Chat ao Vivo 24/7</button></li>
              <li><button onClick={onOpenLogistics} className="hover:text-[#0056d2] cursor-pointer">Estado do Contentor</button></li>
              <li><button onClick={onOpenRfq} className="hover:text-[#0056d2] cursor-pointer">Política de Reembolso</button></li>
              <li><button onClick={() => setShowPrivacy(true)} className="hover:text-[#0056d2] cursor-pointer">Privacidade & Termos</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-3 text-sm">Pagamentos & Proteção</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-[#0056d2]" /> Garantia Comercial</li>
              <li>M-Pesa & e-Mola Empresarial</li>
              <li>Millennium BIM / BCI / Standard Bank</li>
              <li>Inspeção de Qualidade na China</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-3 text-sm">Logística Moçambique</h4>
            <ul className="space-y-2">
              <li><button onClick={onOpenLogistics} className="hover:text-[#0056d2] cursor-pointer flex items-center gap-1"><Ship className="w-3.5 h-3.5 text-[#0056d2]" /> Porto de Maputo</button></li>
              <li><button onClick={onOpenLogistics} className="hover:text-[#0056d2] cursor-pointer">Porto da Beira</button></li>
              <li><button onClick={onOpenLogistics} className="hover:text-[#0056d2] cursor-pointer">Porto de Nacala</button></li>
              <li><button onClick={onOpenLogistics} className="hover:text-[#0056d2] cursor-pointer">Frete Aéreo Express</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-3 text-sm">Venda Connosco</h4>
            <ul className="space-y-2">
              <li><button onClick={onOpenSell} className="hover:text-[#0056d2] cursor-pointer">Tornar-se Fornecedor</button></li>
              <li><button onClick={onOpenRfq} className="hover:text-[#0056d2] cursor-pointer">Responder a RFQs</button></li>
              <li><button onClick={onOpenSell} className="hover:text-[#0056d2] cursor-pointer">Programa Dropshipping MZ</button></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <span>
              © {new Date().getFullYear()} Solutions Importadora & Logistics Services, Lda. Todos os direitos reservados.
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <a
              href="https://www.wehosthere.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-600 hover:text-[#0056d2] font-semibold transition"
            >
              <span>Powered by WeHosThere</span>
              <img
                src="/wehosthere-logo.png"
                alt="WeHosThere"
                className="h-6 rounded-md bg-black px-1.5 py-0.5 object-contain"
              />
            </a>
          </div>
          <div className="flex items-center gap-3 font-semibold text-slate-600">
            <span className="px-2.5 py-1 rounded bg-slate-100">M-Pesa</span>
            <span className="px-2.5 py-1 rounded bg-slate-100">e-Mola</span>
            <span className="px-2.5 py-1 rounded bg-slate-100">Millennium BIM</span>
            <span className="px-2.5 py-1 rounded bg-blue-50 text-[#0056d2]">Trade Assurance</span>
          </div>
        </div>
      </div>

      {showPrivacy && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-3 text-xs text-slate-600">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-slate-900">
                Política de Privacidade & Termos de Uso
              </h3>
              <button onClick={() => setShowPrivacy(false)} className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p>
              A <strong>Solutions Importadora & Logistics Services, Lda.</strong> (Bairro da Coop, Maputo, Moçambique) recolhe apenas os dados necessários para processar encomendas, cotações (RFQ), desembaraço aduaneiro e entregas em Moçambique.
            </p>
            <p>
              Os seus dados nunca são vendidos a terceiros. Para remoção de conta ou suporte, contacte via WhatsApp <strong>+258 87 950 5901</strong> / <strong>+258 87 926 0334</strong> ou Tel <strong>+258 84 860 6641</strong>.
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};
