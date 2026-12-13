import React from "react";
import { Component, ReactNode, createContext, useContext } from "react";
import { CustomAlert } from "@/components/ui/custom-alert.component";
import { reportError } from "@/hooks/use-error-reporting";

interface ErrorContextType {
  handleError: (error: Error, route?: string) => void;
}

const ErrorContext = createContext<ErrorContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  showAlert: boolean;
}

export class ErrorProvider extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      showAlert: false,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error,
      showAlert: true,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  handleError = (error: Error, route?: string) => {
    this.setState({
      hasError: true,
      error,
      showAlert: true,
    });
    if (route) {
      console.error("Error route:", route);
    }
  };

  handleReport = async () => {
    const { error } = this.state;
    if (!error) return;

    await reportError({
      errorMessage: error.message,
      errorStack: error.stack,
      route: window.location?.pathname || "unknown",
    });

    this.setState({ showAlert: false, hasError: false, error: null });
  };

  handleDismiss = () => {
    this.setState({ showAlert: false, hasError: false, error: null });
  };

  render() {
    const { error, showAlert } = this.state;
    const { children } = this.props;

    return (
      <ErrorContext.Provider value={{ handleError: this.handleError }}>
        {children}
        {showAlert && error && (
          <CustomAlert
            visible={showAlert}
            title="Ocorreu um erro"
            message={`${error.message}\n\nDeseja reportar esse erro?`}
            buttons={[
              {
                text: "Cancelar",
                style: "cancel",
                onPress: this.handleDismiss,
              },
              {
                text: "Reportar",
                onPress: this.handleReport,
              },
            ]}
            onClose={this.handleDismiss}
          />
        )}
      </ErrorContext.Provider>
    );
  }
}

export function useError() {
  const context = useContext(ErrorContext);
  if (!context) {
    throw new Error("useError must be used within ErrorProvider");
  }
  return context;
}
