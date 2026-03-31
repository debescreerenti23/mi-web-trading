import React, { useState, useEffect, useRef } from 'react';
import { Search, Plus, Trash2, TrendingUp, BarChart2, Briefcase, X } from 'lucide-react';

// Componente para el Widget de Gráfica de TradingView
const TradingViewWidget = ({ symbol }) => {
  const container = useRef();

  useEffect(() => {
    // Limpiar el contenedor antes de insertar un nuevo script
    if (container.current) {
      container.current.innerHTML = '';
    }

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      "autosize": true,
      "symbol": symbol.includes(':') ? symbol : `BINANCE:${symbol}`,
      "interval": "D",
      "timezone": "Etc/UTC",
      "theme": "dark",
      "style": "1",
      "locale": "es",
      "enable_publishing": false,
      "allow_symbol_change": true,
      "calendar": false,
      "support_host": "https://www.tradingview.com"
    });
    container.current.appendChild(script);
  }, [symbol]);

  return (
    <div className="w-full h-full border border-slate-700 rounded-lg overflow-hidden bg-[#131722]" ref={container}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
};

// Componente para el Widget de Precios (Ticker)
const MarketOverviewWidget = ({ symbols }) => {
  const container = useRef();

  useEffect(() => {
    if (container.current) {
      container.current.innerHTML = '';
    }
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-tickers.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      "symbols": symbols.map(s => ({ "proName": s, "title": s.split(':')[1] || s })),
      "colorTheme": "dark",
      "isTransparent": true,
      "showSymbolLogo": true,
      "locale": "es"
    });
    container.current.appendChild(script);
  }, [symbols]);

  return (
    <div className="w-full bg-[#131722] rounded-lg p-2 border border-slate-700" ref={container}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
};

const App = () => {
  const [selectedSymbol, setSelectedSymbol] = useState('NASDAQ:AAPL');
  const [searchQuery, setSearchQuery] = useState('');
  const [watchlist, setWatchlist] = useState([
    'NASDAQ:AAPL',
    'BINANCE:BTCUSDT',
    'OANDA:XAUUSD',
    'NASDAQ:TSLA',
    'BINANCE:ETHUSDT'
  ]);

  const addToWatchlist = (e) => {
    e.preventDefault();
    if (searchQuery && !watchlist.includes(searchQuery.toUpperCase())) {
      setWatchlist([...watchlist, searchQuery.toUpperCase()]);
      setSearchQuery('');
    }
  };

  const removeFromWatchlist = (symbolToRemove) => {
    setWatchlist(watchlist.filter(s => s !== symbolToRemove));
  };

  return (
    <div className="min-h-screen bg-[#0a0e14] text-slate-200 font-sans flex flex-col">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-[#131722] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="text-blue-500 w-8 h-8" />
          <span className="text-xl font-bold tracking-tight text-white">PRO<span className="text-blue-500">TRADER</span></span>
        </div>
        
        <form onSubmit={addToWatchlist} className="relative w-full max-w-md mx-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input
            type="text"
            placeholder="Buscar activo (Ej: BINANCE:BTCUSDT, NASDAQ:TSLA)..."
            className="w-full bg-[#1e222d] border border-slate-700 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-500 p-1.5 rounded-full transition-colors">
            <Plus className="w-4 h-4 text-white" />
          </button>
        </form>

        <div className="flex items-center gap-4">
          <div className="hidden md:block text-right">
            <p className="text-xs text-slate-500">Mercado Abierto</p>
            <p className="text-sm font-medium text-green-400">En vivo</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
            <Briefcase className="w-5 h-5" />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row p-4 gap-4 overflow-hidden">
        
        {/* Sidebar Watchlist */}
        <aside className="w-full lg:w-80 flex flex-col gap-4">
          <div className="bg-[#131722] border border-slate-700 rounded-xl flex flex-col h-full overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-[#1c212d]">
              <h2 className="font-semibold flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-blue-400" />
                Watchlist
              </h2>
              <span className="text-xs bg-slate-700 px-2 py-0.5 rounded text-slate-300">{watchlist.length}</span>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              {watchlist.map((symbol) => (
                <div 
                  key={symbol}
                  onClick={() => setSelectedSymbol(symbol)}
                  className={`group flex items-center justify-between p-4 cursor-pointer border-b border-slate-800/50 transition-colors ${selectedSymbol === symbol ? 'bg-blue-900/20 border-l-4 border-l-blue-500' : 'hover:bg-slate-800/40'}`}
                >
                  <div>
                    <p className="font-bold text-white text-sm">{symbol.split(':')[1] || symbol}</p>
                    <p className="text-[10px] text-slate-500 uppercase">{symbol.split(':')[0] || 'Market'}</p>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromWatchlist(symbol);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded transition-all"
                  >
                    <X className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              ))}
              {watchlist.length === 0 && (
                <div className="p-8 text-center text-slate-500">
                  <p className="text-sm">Tu lista está vacía.</p>
                  <p className="text-xs">Busca activos arriba para empezar.</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Pequeño Widget de Tickers Inferior */}
          <div className="hidden lg:block h-32">
             <MarketOverviewWidget symbols={watchlist.slice(0, 5)} />
          </div>
        </aside>

        {/* Chart Area */}
        <section className="flex-1 flex flex-col gap-4 min-h-[500px]">
          <div className="bg-[#131722] border border-slate-700 rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
               <div>
                 <span className="text-xs text-slate-500 block uppercase font-bold tracking-wider">Activo Seleccionado</span>
                 <h1 className="text-xl font-bold text-white tracking-tight">{selectedSymbol}</h1>
               </div>
            </div>
            <div className="flex gap-2">
               <button className="px-3 py-1 bg-slate-800 rounded text-xs hover:bg-slate-700">1H</button>
               <button className="px-3 py-1 bg-blue-600 rounded text-xs hover:bg-blue-500">1D</button>
               <button className="px-3 py-1 bg-slate-800 rounded text-xs hover:bg-slate-700">1W</button>
            </div>
          </div>
          
          <div className="flex-1 relative">
            <TradingViewWidget symbol={selectedSymbol} />
          </div>
        </section>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
      `}</style>
    </div>
  );
};

const Footer = () => {
  const anioActual = new Date().getFullYear();
  
  return (
    <footer>
      <div className="social-links">
        <a href="https://linkedin.com/in/tu-usuario" target="_blank" rel="noopener noreferrer" title="LinkedIn">
          <i className="fab fa-linkedin"></i>
        </a>
        <a href="https://github.com/debescreerenti23" target="_blank" rel="noopener noreferrer" title="GitHub">
          <i className="fab fa-github"></i>
        </a>
        <a href="mailto:javigallegofenor@gmail.com" title="Enviar Email">
          <i className="fas fa-envelope"></i>
        </a>
        <a href="https://instagram.com/javilindj" target="_blank" rel="noopener noreferrer" title="Instagram">
          <i className="fab fa-instagram"></i>
        </a>
      </div>
      <p className="text-sm">javilindj - All Rights Reserved &copy; <span>{anioActual}</span></p>
    </footer>
  );
};

// Luego, dentro de tu componente App, lo usas así:
// return (
//   <div className="min-h-screen ...">
//     <nav>...</nav>
//     <main>...</main>
//     <Footer />   <-- Añádelo aquí al final
//   </div>
// );


export default App;