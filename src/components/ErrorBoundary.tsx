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
        <div className="flex min-h-screen items-center justify-center px-4 bg-background">
          <div className="text-center">
            <h1 className="mb-4 text-4xl">Algo deu errado</h1>
            <p className="mb-4 text-xl text-muted-foreground">
              Recarregue a página ou volte para o início.
            </p>
            <a href="/" className="inline-block py-1 text-caramelo underline hover:no-underline">
              Voltar para o início
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
