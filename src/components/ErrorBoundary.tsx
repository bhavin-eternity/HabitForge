import { Component, type ErrorInfo, type ReactNode } from "react";
import { LoadingScreen } from "./LoadingScreen";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("HabitForge error boundary", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <LoadingScreen
          label="A local rendering issue occurred. Refreshing usually recovers safely because your data stays on-device."
          tone="error"
        />
      );
    }

    return this.props.children;
  }
}
