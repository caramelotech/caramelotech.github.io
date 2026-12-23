import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main id="error-page" className="flex min-h-screen items-center justify-center px-4 bg-background">
          <div className="text-center">
            <h1 className="mb-4">Não conseguimos abrir a página</h1>
            <p className="mb-4 text-xl text-muted-foreground">
              Recarregue ou volte para o início.
            </p>
            <a href="/" className="inline-block py-2.5 text-link underline hover:no-underline">
              Voltar para o início
            </a>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
