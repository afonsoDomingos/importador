import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Camera,
  Globe,
  ShoppingCart,
  MessageSquare,
  ClipboardList,
  User,
  Menu,
  ChevronDown,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Heart,
  Package,
  LogOut,
  Settings,
  Truck,
  Building2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CartItem,
  Category,
  CurrencyCode,
  MozambiqueLocation,
} from '../types';
import {
  CATEGORIES,
  CURRENCY_RATES,
  TRENDING_SEARCHES,
  formatPrice,
} from '../data/catalog';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchTab: 'products' | 'suppliers' | 'logistics';
  onSearchTabChange: (tab: 'products' | 'suppliers' | 'logistics') => void;
  selectedLocation: MozambiqueLocation;
  onOpenLocationModal: () => void;
  currency: CurrencyCode;
  onOpenCurrencyModal: () => void;
  cart: CartItem[];
  onOpenCart: () => void;
  unreadMessages: number;
  onOpenMessages: () => void;
  onOpenOrders: () => void;
  onOpenRfq: () => void;
  onOpenLens: () => void;
  onOpenLogisticsCalc: () => void;
  onOpenSellModal: () => void;
  onSelectCategory: (catId: string | null) => void;
  activeView: string;
  onChangeView: (view: 'home' | 'dropshipping' | 'verified' | 'favorites' | 'panel' | 'about') => void;
  favoritesCount: number;
  userName: string;
  userRole: 'admin' | 'buyer';
  isLoggedIn: boolean;
  onToggleAuth: () => void;
  onOpenAuthModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  searchTab,
  onSearchTabChange,
  selectedLocation,
  onOpenLocationModal,
  currency,
  onOpenCurrencyModal,
  cart,
  onOpenCart,
  unreadMessages,
  onOpenMessages,
  onOpenOrders,
  onOpenRfq,
  onOpenLens,
  onOpenLogisticsCalc,
  onOpenSellModal,
  onSelectCategory,
  activeView,
  onChangeView,
  favoritesCount,
  userName,
  userRole,
  isLoggedIn,
  onToggleAuth,
  onOpenAuthModal,
}) => {
  const [searchFocused, setSearchFocused] = useState(false);
  const [showCartPopover, setShowCartPopover] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showVerifiedMega, setShowVerifiedMega] = useState(false);
  const [showCategoriesMega, setShowCategoriesMega] = useState(false);
  const [promoVisible, setPromoVisible] = useState(true);

  const searchRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const cartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
      if (cartRef.current && !cartRef.current.contains(e.target as Node)) {
        setShowCartPopover(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartMzn = cart.reduce(
    (acc, item) => acc + item.product.minPriceMzn * item.quantity,
    0
  );

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Top Promo Banner (Blue Theme) */}
      {promoVisible && (
        <div className="bg-gradient-to-r from-[#002d7a] via-[#0056d2] to-[#0077ff] text-white text-xs sm:text-sm py-2 px-4 relative">
          <div className="max-w-[1440px] mx-auto flex items-center justify-center gap-3 pr-8">
            <span className="font-semibold tracking-wide">
              Prepare-se para 2027: até 20% de desconto em 5M+ itens · Consolidação direta China/Dubai → {selectedLocation.port}
            </span>
            <button
              onClick={() => {
                onChangeView('home');
                onSelectCategory(null);
              }}
              className="hidden sm:inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 text-white px-3 py-0.5 rounded-full text-xs font-medium transition cursor-pointer"
            >
              Aproveite agora <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <button
            onClick={() => setPromoVisible(false)}
            aria-label="Fechar banner"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Header Row */}
      <div className="max-w-[1440px] mx-auto px-4 lg:px-6 pt-3 pb-2">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => {
              onChangeView('home');
              onSelectCategory(null);
            }}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer group text-left"
          >
            <img
              src="/simbolo-importadora.png"
              alt="Solutions Importadora"
              className="w-10 h-10 rounded-xl object-contain shadow-sm group-hover:scale-105 transition shrink-0 bg-white"
            />
            <div className="leading-tight">
              <div className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0056d2]">
                Solutions <span className="text-[#0a1f44]">Importadora</span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                & Logistics Services · Moçambique
              </div>
            </div>
          </button>

          {/* Right Utility Icons (Matching Screenshots 2 & 3) */}
          <div className="flex items-center gap-2 sm:gap-5 text-xs sm:text-sm text-slate-700">
            {/* Delivery Location MZ */}
            <button
              onClick={onOpenLocationModal}
              className="hidden md:flex flex-col items-start hover:text-[#0056d2] transition cursor-pointer"
            >
              <span className="text-[11px] text-slate-500 leading-none">Local de entrega:</span>
              <span className="flex items-center gap-1.5 font-semibold mt-0.5">
                <span className="inline-block w-4 h-3 rounded-[2px] overflow-hidden border border-slate-200 relative bg-[#007168]">
                  <span className="absolute inset-x-0 top-1/3 h-1/3 bg-[#111827] border-y border-white" />
                  <span className="absolute inset-x-0 bottom-0 h-1/3 bg-[#fce100]" />
                  <span className="absolute left-0 top-0 bottom-0 w-2 bg-[#d21034]" />
                </span>
                MZ · {selectedLocation.city}
              </span>
            </button>

            {/* Language & Currency */}
            <button
              onClick={onOpenCurrencyModal}
              className="hidden sm:flex items-center gap-1.5 hover:text-[#0056d2] font-medium transition cursor-pointer px-2 py-1.5 rounded-lg hover:bg-blue-50"
            >
              <Globe className="w-4 h-4 text-slate-600" />
              <span>Português-{currency}</span>
            </button>

            {/* Cart Popover (Matching Screenshot 3) */}
            <div className="relative" ref={cartRef}>
              <button
                onClick={() => setShowCartPopover(!showCartPopover)}
                onMouseEnter={() => setShowCartPopover(true)}
                className="relative p-2 rounded-full hover:bg-blue-50 hover:text-[#0056d2] transition cursor-pointer"
                aria-label="Carrinho de compras"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalCartItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#0056d2] text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1">
                    {totalCartItems}
                  </span>
                )}
              </button>

              {showCartPopover && (
                <div
                  onMouseLeave={() => setShowCartPopover(false)}
                  className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 p-5 z-50"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-base text-slate-900">Carrinho de compras</h3>
                    {totalCartItems > 0 && (
                      <span className="text-xs font-semibold text-[#0056d2]">
                        {totalCartItems} {totalCartItems === 1 ? 'item' : 'itens'}
                      </span>
                    )}
                  </div>

                  {cart.length === 0 ? (
                    <div className="py-5 flex flex-col items-center text-center">
                      <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center mb-3">
                        <Package className="w-10 h-10 text-[#0056d2]" />
                      </div>
                      <p className="font-semibold text-slate-800 mb-4">
                        Seu carrinho está vazio
                      </p>
                      <button
                        onClick={() => {
                          setShowCartPopover(false);
                          onOpenCart();
                        }}
                        className="w-full py-2.5 px-4 rounded-full border border-slate-800 text-slate-900 font-semibold text-sm hover:bg-slate-50 transition cursor-pointer"
                      >
                        Ir para o carrinho
                      </button>
                    </div>
                  ) : (
                    <div>
                      <div className="max-h-56 overflow-y-auto space-y-3 divide-y divide-slate-100">
                        {cart.map((item) => (
                          <div key={`${item.product.id}-${item.variant}`} className="flex gap-3 pt-2 first:pt-0">
                            <img
                              src={item.product.image}
                              alt={item.product.title}
                              className="w-12 h-12 rounded-lg object-cover border border-slate-100 shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-slate-800 line-clamp-1">
                                {item.product.title}
                              </p>
                              <p className="text-[11px] text-slate-500">{item.variant}</p>
                              <p className="text-xs font-bold text-[#0056d2] mt-0.5">
                                {item.quantity}x · {formatPrice(item.product.minPriceMzn, currency)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-slate-100 mt-3 pt-3">
                        <div className="flex justify-between text-sm font-bold mb-3">
                          <span>Subtotal estimado:</span>
                          <span className="text-[#0056d2]">{formatPrice(totalCartMzn, currency)}</span>
                        </div>
                        <button
                          onClick={() => {
                            setShowCartPopover(false);
                            onOpenCart();
                          }}
                          className="w-full py-2.5 px-4 rounded-full bg-[#0056d2] hover:bg-[#0041a8] text-white font-semibold text-sm transition cursor-pointer"
                        >
                          Ir para o carrinho e pagar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Messages */}
            <button
              onClick={onOpenMessages}
              className="relative p-2 rounded-full hover:bg-blue-50 hover:text-[#0056d2] transition cursor-pointer"
              aria-label="Mensagens"
            >
              <MessageSquare className="w-5 h-5" />
              {unreadMessages > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1">
                  {unreadMessages}
                </span>
              )}
            </button>

            {/* Orders & RFQ */}
            <button
              onClick={onOpenOrders}
              className="p-2 rounded-full hover:bg-blue-50 hover:text-[#0056d2] transition cursor-pointer"
              aria-label="Pedidos"
            >
              <ClipboardList className="w-5 h-5" />
            </button>

            {/* User Account Dropdown (Matching Screenshot 2) */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-1.5 p-2 rounded-full hover:bg-blue-50 hover:text-[#0056d2] transition cursor-pointer"
                aria-label="Conta de utilizador"
              >
                <User className="w-5 h-5" />
                <span className="hidden lg:inline text-xs font-semibold text-slate-800">
                  {isLoggedIn ? userName : 'Entrar'}
                </span>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 py-3 z-50">
                  <div className="px-5 py-2.5 border-b border-slate-100">
                    {isLoggedIn ? (
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold text-base text-slate-900">Oi, {userName}</p>
                          <p className="text-xs text-[#0056d2] font-medium">
                            {userRole === 'admin' ? 'Administrador Geral' : 'Conta Importador Verificado MZ'}
                          </p>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#0056d2] text-[10px] font-bold uppercase">
                          {userRole === 'admin' ? 'ADMIN' : 'VIP'}
                        </span>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          onOpenAuthModal();
                          setShowUserMenu(false);
                        }}
                        className="w-full py-2 rounded-full bg-[#0056d2] text-white font-semibold text-sm hover:bg-[#0041a8] transition cursor-pointer"
                      >
                        Entrar / Criar Conta
                      </button>
                    )}
                  </div>

                  <div className="py-1.5 text-sm text-slate-700">
                    <button
                      onClick={() => {
                        onChangeView('panel');
                        setShowUserMenu(false);
                      }}
                      className="w-full px-5 py-2.5 text-left hover:bg-blue-50 hover:text-[#0056d2] flex items-center gap-3 cursor-pointer"
                    >
                      <Building2 className="w-4 h-4 text-slate-400" /> Meu Painel Solutions
                    </button>
                    <button
                      onClick={() => {
                        onOpenOrders();
                        setShowUserMenu(false);
                      }}
                      className="w-full px-5 py-2.5 text-left hover:bg-blue-50 hover:text-[#0056d2] flex items-center gap-3 cursor-pointer"
                    >
                      <Package className="w-4 h-4 text-slate-400" /> Pedidos & Rastreio
                    </button>
                    <button
                      onClick={() => {
                        onOpenMessages();
                        setShowUserMenu(false);
                      }}
                      className="w-full px-5 py-2.5 text-left hover:bg-blue-50 hover:text-[#0056d2] flex items-center justify-between cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <MessageSquare className="w-4 h-4 text-slate-400" /> Mensagens
                      </span>
                      {unreadMessages > 0 && (
                        <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                          {unreadMessages}
                        </span>
                      )}
                    </button>
                    <button
                      onClick={() => {
                        onOpenRfq();
                        setShowUserMenu(false);
                      }}
                      className="w-full px-5 py-2.5 text-left hover:bg-blue-50 hover:text-[#0056d2] flex items-center gap-3 cursor-pointer"
                    >
                      <ClipboardList className="w-4 h-4 text-slate-400" /> Solicitação de Cotação (RFQ)
                    </button>
                    <button
                      onClick={() => {
                        onChangeView('dropshipping');
                        setShowUserMenu(false);
                      }}
                      className="w-full px-5 py-2.5 text-left hover:bg-blue-50 hover:text-[#0056d2] flex items-center gap-3 cursor-pointer"
                    >
                      <Truck className="w-4 h-4 text-slate-400" /> Dropshipping MZ
                    </button>
                    <button
                      onClick={() => {
                        onChangeView('favorites');
                        setShowUserMenu(false);
                      }}
                      className="w-full px-5 py-2.5 text-left hover:bg-blue-50 hover:text-[#0056d2] flex items-center justify-between cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <Heart className="w-4 h-4 text-slate-400" /> Favoritos
                      </span>
                      {favoritesCount > 0 && (
                        <span className="text-xs font-semibold text-[#0056d2]">{favoritesCount}</span>
                      )}
                    </button>
                    <button
                      onClick={() => {
                        onOpenLocationModal();
                        setShowUserMenu(false);
                      }}
                      className="w-full px-5 py-2.5 text-left hover:bg-blue-50 hover:text-[#0056d2] flex items-center gap-3 cursor-pointer"
                    >
                      <Settings className="w-4 h-4 text-slate-400" /> Conta & Endereço MZ
                    </button>
                  </div>

                  {isLoggedIn && (
                    <div className="border-t border-slate-100 pt-1.5 mt-1">
                      <button
                        onClick={() => {
                          onOpenAuthModal();
                          setShowUserMenu(false);
                        }}
                        className="w-full px-5 py-2 text-left text-xs font-semibold text-[#0056d2] hover:bg-blue-50 flex items-center gap-3 cursor-pointer"
                      >
                        <User className="w-4 h-4" /> Trocar de Conta / Admin
                      </button>
                      <button
                        onClick={() => {
                          onToggleAuth();
                          setShowUserMenu(false);
                        }}
                        className="w-full px-5 py-2.5 text-left text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-3 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" /> Sair
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Quick Location & Currency Bar */}
        <div className="flex md:hidden items-center justify-between gap-2 mt-2 pt-2 border-t border-slate-100 text-[11px]">
          <button
            onClick={onOpenLocationModal}
            className="flex items-center gap-1.5 font-semibold text-slate-700 hover:text-[#0056d2] cursor-pointer"
          >
            <span className="inline-block w-3.5 h-2.5 rounded-[2px] overflow-hidden border border-slate-200 relative bg-[#007168]">
              <span className="absolute inset-x-0 top-1/3 h-1/3 bg-[#111827] border-y border-white" />
              <span className="absolute inset-x-0 bottom-0 h-1/3 bg-[#fce100]" />
              <span className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#d21034]" />
            </span>
            <span>Entrega: {selectedLocation.city}</span>
          </button>
          <button
            onClick={onOpenCurrencyModal}
            className="flex items-center gap-1 font-semibold text-[#0056d2] cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Português-{currency}</span>
          </button>
        </div>

        {/* Sub-Navigation Bar (Matching Screenshot 1 & 5) */}
        <div className="flex items-center justify-between gap-4 mt-2.5 pt-2 border-t border-slate-100 text-xs sm:text-sm">
          <div className="flex items-center gap-5 overflow-x-auto no-scrollbar py-1">
            {/* Todas as categorias */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowCategoriesMega(!showCategoriesMega);
                  setShowVerifiedMega(false);
                }}
                className="flex items-center gap-1.5 font-semibold text-slate-800 hover:text-[#0056d2] whitespace-nowrap cursor-pointer"
              >
                <Menu className="w-4 h-4" /> Todas as categorias
              </button>
            </div>

            {/* Fabricantes verificados */}
            <button
              onClick={() => {
                setShowVerifiedMega(!showVerifiedMega);
                setShowCategoriesMega(false);
              }}
              className={`font-semibold whitespace-nowrap pb-0.5 border-b-2 transition cursor-pointer ${
                activeView === 'verified' || showVerifiedMega
                  ? 'text-[#0056d2] border-[#0056d2]'
                  : 'text-slate-700 border-transparent hover:text-[#0056d2]'
              }`}
            >
              Fabricantes verificados
            </button>

            {/* Dropshipping */}
            <button
              onClick={() => {
                setShowVerifiedMega(false);
                setShowCategoriesMega(false);
                onChangeView('dropshipping');
              }}
              className={`font-medium whitespace-nowrap pb-0.5 border-b-2 transition cursor-pointer ${
                activeView === 'dropshipping'
                  ? 'text-[#0056d2] border-[#0056d2]'
                  : 'text-slate-700 border-transparent hover:text-[#0056d2]'
              }`}
            >
              Dropshipping
            </button>

            {/* Calculadora de Frete MZ */}
            <button
              onClick={() => {
                setShowVerifiedMega(false);
                onOpenLogisticsCalc();
              }}
              className="font-medium text-slate-700 hover:text-[#0056d2] whitespace-nowrap flex items-center gap-1 cursor-pointer"
            >
              <Truck className="w-3.5 h-3.5 text-[#0056d2]" /> Simulador Frete & Alfândega MZ
            </button>

            {/* Sobre Nós */}
            <button
              onClick={() => {
                setShowVerifiedMega(false);
                setShowCategoriesMega(false);
                onChangeView('about');
              }}
              className={`font-semibold whitespace-nowrap pb-0.5 border-b-2 transition cursor-pointer ${
                activeView === 'about'
                  ? 'text-[#0056d2] border-[#0056d2]'
                  : 'text-slate-700 border-transparent hover:text-[#0056d2]'
              }`}
            >
              Sobre Nós
            </button>
          </div>

          {/* Right Links */}
          <div className="hidden lg:flex items-center gap-5 text-xs text-slate-600 shrink-0">
            <button
              onClick={() => onChangeView('panel')}
              className={`font-semibold cursor-pointer ${
                activeView === 'panel' ? 'text-[#0056d2] underline underline-offset-4' : 'hover:text-[#0056d2]'
              }`}
            >
              Dashboard
            </button>
            <button onClick={onOpenRfq} className="hover:text-[#0056d2] font-medium text-[#0056d2] cursor-pointer">
              Solicitar Cotação (RFQ)
            </button>
            <button onClick={onOpenSellModal} className="hover:text-[#0056d2] cursor-pointer">
              Venda na plataforma
            </button>
          </div>
        </div>

        {/* Search Bar Row (Blue Border - Matching Screenshot 4) */}
        <div className="mt-3 mb-1 max-w-4xl mx-auto relative" ref={searchRef}>
          <div className="flex items-center gap-4 text-xs font-semibold mb-1.5 pl-4">
            <button
              onClick={() => onSearchTabChange('products')}
              className={`cursor-pointer transition ${
                searchTab === 'products' ? 'text-[#0056d2] underline underline-offset-4' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Produtos
            </button>
            <button
              onClick={() => onSearchTabChange('suppliers')}
              className={`cursor-pointer transition ${
                searchTab === 'suppliers' ? 'text-[#0056d2] underline underline-offset-4' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Fabricantes
            </button>
            <button
              onClick={() => {
                onSearchTabChange('logistics');
                onOpenLogisticsCalc();
              }}
              className={`cursor-pointer transition ${
                searchTab === 'logistics' ? 'text-[#0056d2] underline underline-offset-4' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Logística & Contentores
            </button>
          </div>

          <div
            className={`flex items-center bg-white rounded-full border-2 transition-shadow ${
              searchFocused ? 'border-[#0056d2] shadow-lg ring-4 ring-blue-500/10' : 'border-[#0056d2]'
            } p-1 pl-4`}
          >
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="sapatos masculinos, painéis solares, impressora L8050..."
              className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 outline-none bg-transparent min-w-0"
            />

            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Limpar busca"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => {
                setSearchFocused(false);
                onOpenLens();
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0056d2] border-l border-slate-200 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>Buscar com imagem</span>
            </button>

            <button
              onClick={() => setSearchFocused(false)}
              className="flex items-center gap-1.5 bg-gradient-to-r from-[#0056d2] to-[#1a73e8] hover:from-[#0041a8] hover:to-[#0056d2] text-white font-semibold text-sm px-5 sm:px-7 py-2 rounded-full transition cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4" />
              <span>Buscar</span>
            </button>
          </div>

          {/* Search Focused Dropdown (Matching Screenshot 4) */}
          {searchFocused && (
            <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 p-5 z-50">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0056d2]">
                  <Sparkles className="w-4 h-4" />
                  <span>Navegue por requisitos complexos com a Deep Search</span>
                </div>
                <span className="text-xs text-slate-400 underline cursor-pointer">Termos de uso</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {TRENDING_SEARCHES.map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      onSearchChange(term);
                      setSearchFocused(false);
                    }}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-[#0056d2] hover:bg-blue-50/50 text-xs sm:text-sm text-slate-700 transition cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5 text-[#0056d2]" />
                    <span>{term}</span>
                  </button>
                ))}
              </div>

              <div className="bg-blue-50/70 rounded-xl p-3.5 flex items-center justify-between gap-4 border border-blue-100">
                <div>
                  <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                    <Camera className="w-4 h-4 text-[#0056d2]" />
                    <span>Pesquise com o Solutions Lens</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Encontre produtos similares: envie uma foto ou captura de tela para pesquisar e comparar preços em MTn.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSearchFocused(false);
                    onOpenLens();
                  }}
                  className="shrink-0 text-xs font-semibold text-[#0056d2] hover:underline cursor-pointer"
                >
                  Testar Solutions Lens →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mega Dropdown: Todas as Categorias */}
      {showCategoriesMega && (
        <div className="border-t border-slate-200 bg-white shadow-xl">
          <div className="max-w-[1440px] mx-auto px-6 py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat: Category) => (
              <div key={cat.id} className="p-3 rounded-xl hover:bg-blue-50/60 transition">
                <button
                  onClick={() => {
                    onSelectCategory(cat.id);
                    onChangeView('home');
                    setShowCategoriesMega(false);
                  }}
                  className="font-bold text-sm text-[#0a1f44] hover:text-[#0056d2] mb-1.5 block text-left cursor-pointer"
                >
                  {cat.name}
                </button>
                <ul className="space-y-1">
                  {cat.subCategories.map((sub) => (
                    <li key={sub}>
                      <button
                        onClick={() => {
                          onSearchChange(sub.split(' ')[0]);
                          onChangeView('home');
                          setShowCategoriesMega(false);
                        }}
                        className="text-xs text-slate-600 hover:text-[#0056d2] text-left cursor-pointer"
                      >
                        {sub}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mega Dropdown: Fabricantes Verificados (Matching Screenshot 5) */}
      {showVerifiedMega && (
        <div className="border-t border-slate-200 bg-white shadow-2xl">
          <div className="max-w-[1440px] mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Blue Gradient Card */}
            <div className="lg:col-span-4 bg-gradient-to-br from-[#dbeafe] via-[#eff6ff] to-[#bfdbfe] rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-[#0a1f44] leading-snug">
                  Seu acesso direto a fábricas verificadas
                </h3>
                <div className="grid grid-cols-3 gap-3 mt-5">
                  <div>
                    <div className="text-xl font-extrabold text-[#0a1f44]">+34 mil</div>
                    <div className="text-[11px] text-slate-600 leading-tight">Fabricantes verificados</div>
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-[#0a1f44]">+5 mil</div>
                    <div className="text-[11px] text-slate-600 leading-tight">Indústrias presentes</div>
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-[#0a1f44]">78</div>
                    <div className="text-[11px] text-slate-600 leading-tight">Serviços especializados</div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  onChangeView('verified');
                  setShowVerifiedMega(false);
                }}
                className="mt-6 w-fit bg-[#0a2540] hover:bg-[#0056d2] text-white font-semibold text-xs px-5 py-2.5 rounded-full transition cursor-pointer"
              >
                Explorar agora
              </button>
            </div>

            {/* 3 Visual Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div
                onClick={() => {
                  onChangeView('verified');
                  setShowVerifiedMega(false);
                }}
                className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#0056d2] to-[#0a2540] text-white p-4 flex flex-col justify-end min-h-[180px] cursor-pointer group"
              >
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
                  <Search className="w-5 h-5" />
                </div>
                <p className="font-bold text-sm leading-snug">Busca inteligente por fábricas</p>
                <span className="mt-2 inline-flex w-7 h-7 rounded-full bg-white text-[#0056d2] items-center justify-center group-hover:translate-x-1 transition">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>

              <div
                onClick={() => {
                  onChangeView('verified');
                  setShowVerifiedMega(false);
                }}
                className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#1d4ed8] to-[#0f172a] text-white p-4 flex flex-col justify-end min-h-[180px] cursor-pointer group"
              >
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <p className="font-bold text-sm leading-snug">Ranking dos melhores fabricantes</p>
                <span className="mt-2 inline-flex w-7 h-7 rounded-full bg-white text-[#0056d2] items-center justify-center group-hover:translate-x-1 transition">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>

              <div
                onClick={() => {
                  onOpenRfq();
                  setShowVerifiedMega(false);
                }}
                className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#0284c7] to-[#0a2540] text-white p-4 flex flex-col justify-end min-h-[180px] cursor-pointer group"
              >
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <p className="font-bold text-sm leading-snug">Amostras direto da fábrica</p>
                <span className="mt-2 inline-flex w-7 h-7 rounded-full bg-white text-[#0056d2] items-center justify-center group-hover:translate-x-1 transition">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            {/* Outros Destaques */}
            <div className="lg:col-span-2 bg-slate-50 rounded-2xl p-4 flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-sm text-slate-900 mb-3">Outros destaques</h4>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  <li>
                    <button onClick={() => { onOpenRfq(); setShowVerifiedMega(false); }} className="hover:text-[#0056d2] cursor-pointer">
                      Central de amostras
                    </button>
                  </li>
                  <li>
                    <button onClick={() => { onOpenRfq(); setShowVerifiedMega(false); }} className="hover:text-[#0056d2] cursor-pointer">
                      Personalização rápida (OEM)
                    </button>
                  </li>
                  <li>
                    <button onClick={() => { onOpenLogisticsCalc(); setShowVerifiedMega(false); }} className="hover:text-[#0056d2] cursor-pointer">
                      Consolidação China → MZ
                    </button>
                  </li>
                  <li>
                    <button onClick={() => { onChangeView('verified'); setShowVerifiedMega(false); }} className="hover:text-[#0056d2] cursor-pointer">
                      Feiras comerciais (Canton Fair)
                    </button>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => setShowVerifiedMega(false)}
                className="text-[11px] text-slate-400 hover:text-slate-600 text-left mt-4 cursor-pointer"
              >
                Fechar painel
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
