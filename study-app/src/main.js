import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/outfit/latin-500.css';
import '@fontsource/outfit/latin-600.css';
import './styles.css';
import { startApp } from './app.js';

// VITE_TARGET is set by the build script: "artifact" for claude.ai, anything else for the Power Apps code app.
const backend = import.meta.env.VITE_TARGET === 'artifact'
  ? (await import('./store/artifact.js')).default
  : (await import('./store/dataverse.js')).default;

startApp(backend);
