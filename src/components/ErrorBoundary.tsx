import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-bg-dark flex items-center justify-center p-6 text-center">
          <div className="max-w-md w-full space-y-6">
            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto">
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-display italic text-white uppercase italic">Ops! Algo deu errado.</h1>
              <p className="text-neutral-400">
                Ocorreu um erro inesperado que impediu a renderização do aplicativo. 
                Isso pode ser causado por dados corrompidos ou um bug temporário.
              </p>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="btn-primary w-full py-4 flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" /> Recarregar App
            </button>
            <button 
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="text-xs text-neutral-600 hover:text-neutral-400 underline underline-offset-4"
            >
              Limpar dados locais e resetar
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
