import { IS_RIREKISHO } from '../i18n/lang';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Freelance from '../pages/Freelance';
import Home from '../pages/Home';
import NotFound from '../pages/NotFound';

export default function AppRouter() {
  return (
    // The previous site now lives under /old; the hanko site owns /.
    <Router basename={IS_RIREKISHO ? '/rirekisho' : '/old'}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/freelance" element={<Freelance />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
