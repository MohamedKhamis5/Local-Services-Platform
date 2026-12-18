import { Component } from "react";
import { ErrorState } from "./States";


export default class ErrorBoundary extends Component {
  state = { failed: false, path: this.props.path };

  static getDerivedStateFromError() {
    return { failed: true };
  }


  static getDerivedStateFromProps({ path }, state) {
    return path === state.path ? null : { failed: false, path };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div dir="rtl" className="max-w-3xl mx-auto px-4 py-16 min-h-[60vh]">
        <ErrorState message="حصلت مشكلة في عرض الصفحة، تأكد من الإنترنت وحاول تاني" onRetry={() => window.location.reload()} />
      </div>);

  }
}