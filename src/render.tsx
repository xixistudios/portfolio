import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import { StudioProvider } from './hooks/useStudio';

export function render(pathname: string) {
  return renderToString(
    <StaticRouter basename={import.meta.env.BASE_URL} location={pathname}>
      <StudioProvider><AppShell /></StudioProvider>
    </StaticRouter>
  );
}
