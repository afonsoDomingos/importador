import React, { useState } from 'react';
import {
  Package,
  ClipboardList,
  MessageSquare,
  Heart,
  Ship,
  TrendingUp,
  Plus,
  Calculator,
  ArrowLeft,
  ShieldCheck,
  CreditCard,
  MapPin,
  CheckCircle2,
  Clock,
  Store,
  Trash2,
} from 'lucide-react';
import {
  CurrencyCode,
  MozambiqueLocation,
  Order,
  Product,
  RfqRequest,
} from '../types';
import { formatPrice } from '../data/catalog';

interface DashboardViewProps {
  userName: string;
  userRole: 'admin' | 'buyer';
  isLoggedIn: boolean;
  selectedLocation: MozambiqueLocation;
  currency: CurrencyCode;
  orders: Order[];
  rfqs: RfqRequest[];
  products: Product[];
  favoritesCount: number;
  chatsCount: number;
  onBackToCatalog: () => void;
  onOpenRfq: () => void;
  onOpenLogistics: () => void;
  onOpenSell: () => void;
  onOpenMessages: () => void;
  onOpenFavorites: () => void;
  onSelectProduct: (p: Product) => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  onDeleteProduct: (productId: string) => void;
}

type DashTab = 'overview' | 'orders' | 'rfqs' | 'catalog';

export const DashboardView: React.FC<DashboardViewProps> = ({
  userName,
  userRole,
  isLoggedIn,
  selectedLocation,
  currency,
  orders,
  rfqs,
  products,
  favoritesCount,
  chatsCount,
  onBackToCatalog,
  onOpenRfq,
  onOpenLogistics,
  onOpenSell,
  onOpenMessages,
  onOpenFavorites,
  onSelectProduct,
  onUpdateOrderStatus,
  onDeleteProduct,
}) => {
  const [tab, setTab] = useState<DashTab>('overview');

  const totalSpentMzn = orders.reduce((acc, o) => acc + o.totalMzn, 0);
  const monthlyData = [
    { month: 'Jul', value: 42 },
    { month: 'Ago', value: 68 },
    { month: 'Set', value: 55 },
    { month: 'Out', value: 84 },
    { month: 'Nov', value: 92 },
    { month: 'Dez', value: 100 },
  ];

  return (
    <section className="max-w-[1440px] mx-auto px-4 lg:px-6 py-6 space-y-6">
      {/* Top Hero Banner */}
      <div className="bg-gradient-to-r from-[#0a2540] via-[#0041a8] to-[#0056d2] rounded-3xl p-6 sm:p-8 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-lg">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full text-xs font-bold text-blue-100 mb-2">
            <ShieldCheck className="w-4 h-4" />
            {userRole === 'admin'
              ? 'Painel Administrativo · Solutions Importadora'
              : 'Dashboard Solutions Importadora & Logistics'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Bem-vindo, {isLoggedIn ? userName : 'Visitante'}
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 mt-1 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> {selectedLocation.city} ({selectedLocation.port})
            </span>
            <span>·</span>
            <span>Moeda ativa: {currency}</span>
            <span>·</span>
            <span>Conta Importador Verificado MZ</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={onOpenSell}
            className="px-4 py-2.5 rounded-full bg-white text-[#0056d2] font-bold text-xs flex items-center gap-1.5 hover:bg-blue-50 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Publicar Produto
          </button>
          <button
            onClick={onOpenRfq}
            className="px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <ClipboardList className="w-4 h-4" /> Nova Cotação (RFQ)
          </button>
          <button
            onClick={onBackToCatalog}
            className="px-4 py-2.5 rounded-full border border-white/30 hover:bg-white/10 text-white font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar à Loja
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Volume Importado</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0056d2] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
            {formatPrice(totalSpentMzn, currency)}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1">
            +18% este mês · Garantia Comercial ativa
          </div>
        </div>

        <div
          onClick={() => setTab('orders')}
          className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-[#0056d2] shadow-xs cursor-pointer transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Pedidos & Contentores</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0056d2] flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-2">{orders.length}</div>
          <div className="text-[11px] text-[#0056d2] font-semibold mt-1">
            Ver rastreio Maputo / Beira / Nacala →
          </div>
        </div>

        <div
          onClick={() => setTab('rfqs')}
          className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-[#0056d2] shadow-xs cursor-pointer transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Cotações (RFQ)</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0056d2] flex items-center justify-center">
              <ClipboardList className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-2">{rfqs.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">
            Propostas de fábricas verificadas
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Mensagens & Favoritos</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0056d2] flex items-center justify-center">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-center gap-4 mt-2">
            <button onClick={onOpenMessages} className="text-left hover:text-[#0056d2] cursor-pointer">
              <span className="text-xl font-extrabold text-slate-900 block">{chatsCount}</span>
              <span className="text-[11px] text-slate-500">Conversas</span>
            </button>
            <div className="h-8 w-px bg-slate-200" />
            <button onClick={onOpenFavorites} className="text-left hover:text-rose-600 cursor-pointer">
              <span className="text-xl font-extrabold text-slate-900 flex items-center gap-1">
                {favoritesCount} <Heart className="w-4 h-4 text-rose-500 fill-current" />
              </span>
              <span className="text-[11px] text-slate-500">Favoritos</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-1.5 flex flex-wrap gap-1 w-fit">
        {[
          { id: 'overview', label: 'Visão Geral' },
          { id: 'orders', label: `Pedidos (${orders.length})` },
          { id: 'rfqs', label: `Cotações RFQ (${rfqs.length})` },
          { id: 'catalog', label: `Catálogo MongoDB (${products.length})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as DashTab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              tab === t.id
                ? 'bg-[#0056d2] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Import Chart & Quick Tools */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-5">
            <div>
              <h3 className="font-extrabold text-sm text-slate-900">
                Volume de Importações (Últimos 6 Meses)
              </h3>
              <p className="text-xs text-slate-500">
                Consolidação China / Dubai → Moçambique
              </p>
            </div>

            <div className="h-44 flex items-end justify-between gap-3 pt-4 px-2 border-b border-slate-100">
              {monthlyData.map((d) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    style={{ height: `${d.value}%` }}
                    className="w-full max-w-[36px] rounded-t-xl bg-gradient-to-t from-[#0056d2] to-[#60a5fa] transition-all"
                  />
                  <span className="text-[11px] font-semibold text-slate-500 pb-2">
                    {d.month}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={onOpenLogistics}
                className="p-3 rounded-xl bg-blue-50/70 hover:bg-blue-100/70 text-left transition cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-[#0056d2] mb-1" />
                <div className="text-xs font-bold text-slate-900">Simulador Frete</div>
                <div className="text-[11px] text-slate-500">CBM + Alfândega MZ</div>
              </button>
              <button
                onClick={onOpenSell}
                className="p-3 rounded-xl bg-blue-50/70 hover:bg-blue-100/70 text-left transition cursor-pointer"
              >
                <Store className="w-4 h-4 text-[#0056d2] mb-1" />
                <div className="text-xs font-bold text-slate-900">Publicar Produto</div>
                <div className="text-[11px] text-slate-500">Cloudinary + MongoDB</div>
              </button>
            </div>
          </div>

          {/* Active Shipments & Payments */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <Ship className="w-4 h-4 text-[#0056d2]" /> Rastreio Logístico em Tempo Real
              </h3>
              <button
                onClick={() => setTab('orders')}
                className="text-xs font-semibold text-[#0056d2] hover:underline cursor-pointer"
              >
                Ver todos
              </button>
            </div>

            <div className="space-y-3">
              {orders.slice(0, 3).map((ord) => (
                <div
                  key={ord.id}
                  className="p-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={ord.items[0]?.image}
                      alt=""
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                    />
                    <div>
                      <div className="text-xs font-extrabold text-slate-900">
                        {ord.id} · <span className="text-[#0056d2]">{ord.trackingCode}</span>
                      </div>
                      <div className="text-xs text-slate-600 line-clamp-1">
                        {ord.items[0]?.title}
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {ord.port} · ETA {ord.eta}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-blue-50 text-[#0056d2] text-[11px] font-bold">
                      {ord.status}
                    </span>
                    <div className="text-xs font-extrabold text-slate-900 mt-1">
                      {formatPrice(ord.totalMzn, currency)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#0056d2]" />
                Métodos ativos: M-Pesa, e-Mola, Millennium BIM, BCI
              </span>
              <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Base de dados MongoDB conectada
              </span>
            </div>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 overflow-x-auto">
          <h3 className="font-extrabold text-base text-slate-900 mb-4">
            Todos os Pedidos & Contentores
          </h3>
          <table className="w-full text-left text-xs">
            <thead className="text-slate-500 border-b border-slate-200">
              <tr>
                <th className="pb-3 font-bold">Pedido</th>
                <th className="pb-3 font-bold">Mercadoria</th>
                <th className="pb-3 font-bold">Porto / Rastreio</th>
                <th className="pb-3 font-bold">Pagamento</th>
                <th className="pb-3 font-bold">Estado</th>
                <th className="pb-3 font-bold text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50">
                  <td className="py-3 font-bold text-slate-900">{ord.id}</td>
                  <td className="py-3 max-w-xs truncate">{ord.items[0]?.title}</td>
                  <td className="py-3">
                    <div className="font-semibold">{ord.port}</div>
                    <div className="text-[11px] text-slate-500">{ord.trackingCode}</div>
                  </td>
                  <td className="py-3 text-slate-600">{ord.paymentMethod}</td>
                  <td className="py-3">
                    {userRole === 'admin' ? (
                      <select
                        value={ord.status}
                        onChange={(e) =>
                          onUpdateOrderStatus(ord.id, e.target.value as Order['status'])
                        }
                        className="px-2.5 py-1 rounded-xl border border-blue-200 bg-blue-50 text-[#0056d2] font-bold text-[11px] outline-none"
                      >
                        <option value="Aguardando Pagamento">Aguardando Pagamento</option>
                        <option value="Em Trânsito Marítimo">Em Trânsito Marítimo</option>
                        <option value="Desembaraço Aduaneiro (Maputo)">Desembaraço Aduaneiro (Maputo)</option>
                        <option value="Pronto para Levantamento">Pronto para Levantamento</option>
                        <option value="Entregue">Entregue</option>
                      </select>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#0056d2] font-bold text-[11px]">
                        {ord.status}
                      </span>
                    )}
                  </td>
                  <td className="py-3 text-right font-extrabold text-[#0056d2]">
                    {formatPrice(ord.totalMzn, currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'rfqs' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-slate-900">
              Solicitações de Cotação (RFQ)
            </h3>
            <button
              onClick={onOpenRfq}
              className="px-4 py-2 rounded-full bg-[#0056d2] text-white font-bold text-xs cursor-pointer"
            >
              + Nova Cotação
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {rfqs.map((r) => (
              <div key={r.id} className="p-4 rounded-2xl border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#0056d2]">{r.id}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0056d2] text-[11px] font-bold">
                    {r.status}
                  </span>
                </div>
                <div className="font-bold text-sm text-slate-900">{r.productName}</div>
                <div className="text-xs text-slate-500">
                  {r.quantity} {r.unit} · Destino: {r.destinationCity} · Alvo: {r.targetPriceMzn}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'catalog' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-slate-900">
                Catálogo Sincronizado (MongoDB + Cloudinary)
              </h3>
              <p className="text-xs text-slate-500">
                Clique em qualquer produto para editar/visualizar ou publique um novo item.
              </p>
            </div>
            <button
              onClick={onOpenSell}
              className="px-4 py-2 rounded-full bg-[#0056d2] text-white font-bold text-xs cursor-pointer"
            >
              + Publicar Produto
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {products.map((p) => (
              <div
                key={p.id}
                onClick={() => onSelectProduct(p)}
                className="p-3 rounded-2xl border border-slate-200 hover:border-[#0056d2] flex items-center gap-3 cursor-pointer transition"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-14 h-14 rounded-xl object-cover shrink-0 border border-slate-100"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-slate-900 line-clamp-1">{p.title}</div>
                  <div className="text-[11px] text-slate-500">
                    {p.supplierName} · MOQ {p.moq}
                  </div>
                  <div className="text-xs font-extrabold text-[#0056d2] mt-0.5">
                    {formatPrice(p.minPriceMzn, currency)}
                  </div>
                </div>
                {userRole === 'admin' && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteProduct(p.id);
                    }}
                    title="Remover produto"
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
