class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Algo salió mal</h1>
            <button onClick={() => window.location.reload()} className="btn-primary">Recargar</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function BlogApp() {
  try {
    return (
      <div className="min-h-screen bg-[var(--neutral-color)]">
        <Navbar />
        <TeamSection />
        <Footer />
        <WhatsAppButton />
      </div>
    );
  } catch (error) {
    console.error('BlogApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><BlogApp /></ErrorBoundary>);