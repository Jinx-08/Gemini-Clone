import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ErrorBoundary } from 'react-error-boundary';
import './index.css';
import App from './App.jsx';
import Contextprovider from './context/Context.jsx';

function ErrorFallback({ error }) {
  return <div role="alert">Something went wrong: {error.message}</div>;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Contextprovider>
        <App />
      </Contextprovider>
    </ErrorBoundary>
  </StrictMode>
);
