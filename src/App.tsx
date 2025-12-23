import { useState, useEffect } from 'react';
import { CheckCircle, Shield, Clock, Zap } from 'lucide-react';

function App() {
  const [timeLeft, setTimeLeft] = useState(300);
  const [termsAccepted, setTermsAccepted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-blue-900 py-4 px-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-blue-900" />
            </div>
            <span className="text-white font-bold text-lg">Banco Seguro</span>
          </div>

          <div className="bg-red-600 px-4 py-2 rounded-lg animate-pulse flex items-center gap-2">
            <Clock className="w-5 h-5 text-white" />
            <span className="text-white font-bold text-xl">{formatTime(timeLeft)}</span>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 animate-fade-in">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 border-t-4 border-green-500">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 rounded-full p-3">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
            SEU IMPOSTO PARA SAQUE FOI REDUZIDO!
          </h1>
          <p className="text-center text-lg text-green-600 font-semibold mb-6">
            Você economizou R$ 82,00 nesta transação
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6 text-center">
              <p className="text-sm text-gray-600 mb-2">Valor Anterior</p>
              <p className="text-3xl font-bold text-red-600 line-through">R$ 297,00</p>
            </div>
            <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6 text-center relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                DESCONTO APLICADO
              </div>
              <p className="text-sm text-gray-600 mb-2">Valor com Desconto</p>
              <p className="text-4xl font-bold text-green-600">R$ 215,00</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 mb-6 border border-slate-200">
            <h3 className="font-bold text-gray-900 mb-4 text-lg">Resumo Financeiro</h3>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Valor Acumulado</span>
                <span className="font-semibold text-gray-900">R$ 5.850,00</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-700">IOF (Imposto sobre Operações)</span>
                <span className="font-semibold text-red-600">- R$ 215,00</span>
              </div>

              <div className="border-t-2 border-slate-300 my-3"></div>

              <div className="flex justify-between items-center bg-blue-50 -mx-6 px-6 py-4 rounded-lg">
                <span className="text-lg font-bold text-gray-900">Total a Receber</span>
                <span className="text-2xl font-bold text-blue-900">R$ 5.635,00</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg mb-6 flex items-start gap-3">
            <Zap className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-blue-900 mb-1">Saque Instantâneo via PIX</p>
              <p className="text-sm text-blue-800">O valor será creditado em sua conta em até 5 minutos após a confirmação do pagamento.</p>
            </div>
          </div>

          <div className="bg-green-50 border border-green-300 rounded-lg p-3 mb-6 flex items-center justify-center gap-2">
            <Shield className="w-5 h-5 text-green-700" />
            <span className="text-sm font-semibold text-green-800">Garantido pelo Banco Central do Brasil</span>
          </div>

          <div className="mb-6">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-1 w-5 h-5 text-blue-900 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">
                Declaro que li e concordo com os{' '}
                <span className="text-blue-900 font-semibold underline">termos de uso</span> e a{' '}
                <span className="text-blue-900 font-semibold underline">política de privacidade</span>.
                Autorizo o pagamento do IOF para liberação do saque.
              </span>
            </label>
          </div>

          <div className="flex justify-center items-center">
            <button
              disabled={!termsAccepted}
              className={`w-full max-w-md bg-blue-900 text-white font-bold text-lg py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 ${
                termsAccepted
                  ? 'hover:bg-blue-800 hover:shadow-2xl hover:scale-105 cursor-pointer'
                  : 'opacity-50 cursor-not-allowed'
              }`}
            >
              <Shield className="w-6 h-6" />
              PAGAR IMPOSTO
            </button>
          </div>
        </div>

        <footer className="text-center text-xs text-gray-500 pb-8 space-y-2">
          <p className="flex items-center justify-center gap-2">
            <Shield className="w-4 h-4" />
            Conexão segura protegida por SSL 256 bits
          </p>
          <p>
            Transação regulamentada pela Lei nº 12.865/2013 e supervisionada pelo Banco Central do Brasil
          </p>
        </footer>
      </main>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}

export default App;
