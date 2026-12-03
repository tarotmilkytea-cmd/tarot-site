import { renderToString } from 'react-dom/server';
import Site from './Site.jsx';

export function render(path, buildTime) {
  return renderToString(<Site path={path} buildTime={buildTime} />);
}
