import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#060B14] text-[#E2E8F0] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#0A121F] border border-slate-800 rounded-lg p-8 space-y-4">
            <p className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
              System Recovery
            </p>
            <h1 className="text-3xl font-display font-bold text-white">
              Something interrupted this briefing
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed break-words">
              {this.state.message}
            </p>
            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] font-semibold text-sm rounded transition-colors"
              >
                Reload Page
              </button>
              <a
                href="/index.html"
                className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 text-sm rounded transition-colors"
              >
                Return to Command HQ
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
