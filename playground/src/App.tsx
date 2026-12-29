import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router';
import { applyTheme } from '@zidian-ui/token/runtime';

import PreviewPage from './pages/PreviewPage';
import CheckboxPreviewPage from './pages/CheckboxPreviewPage';
import RadioPreviewPage from './pages/RadioPreviewPage';
import TagPreviewPage from './pages/TagPreviewPage';
import SwitchPreviewPage from './pages/SwitchPreviewPage';
import SeparatorPreviewPage from './pages/SeparatorPreviewPage';
import InputPreviewPage from './pages/InputPreviewPage';
import SelectPreviewPage from './pages/SelectPreviewPage';
import NotFoundPage from './pages/NotFoundPage';
import { PlaygroundLayout } from './components/layouts/PlaygroundLayout';

import { darkTheme, lightTheme } from './styles/token';

const navItems = [
  { label: 'Button', to: '/' },
  { label: 'Checkbox', to: '/checkbox' },
  { label: 'Input', to: '/input' },
  { label: 'Radio', to: '/radio' },
  { label: 'Select', to: '/select' },
  { label: 'Separator', to: '/separator' },
  { label: 'Switch', to: '/switch' },
  { label: 'Tag', to: '/tag' },
];

export default function App() {
  const [mode, setMode] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const theme = mode === 'dark' ? darkTheme : lightTheme;
    return applyTheme(theme, { colorScheme: mode });
  }, [mode]);

  const toggleMode = () => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <PlaygroundLayout navItems={navItems}>
      <Routes>
        <Route path="/" element={<PreviewPage mode={mode} onToggleMode={toggleMode} />} />
        <Route path="/checkbox" element={<CheckboxPreviewPage mode={mode} onToggleMode={toggleMode} />} />
        <Route path="/input" element={<InputPreviewPage mode={mode} onToggleMode={toggleMode} />} />
        <Route path="/radio" element={<RadioPreviewPage mode={mode} onToggleMode={toggleMode} />} />
        <Route path="/select" element={<SelectPreviewPage mode={mode} onToggleMode={toggleMode} />} />
        <Route path="/separator" element={<SeparatorPreviewPage mode={mode} onToggleMode={toggleMode} />} />
        <Route path="/switch" element={<SwitchPreviewPage mode={mode} onToggleMode={toggleMode} />} />
        <Route path="/tag" element={<TagPreviewPage mode={mode} onToggleMode={toggleMode} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </PlaygroundLayout>
  );
}
