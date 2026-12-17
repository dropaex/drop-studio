import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router';
import Layout from '@/react-app/components/Layout';
import Home from '@/react-app/pages/HomePage';
import Indice from '@/react-app/pages/Indice';
import Loja from '@/react-app/pages/Loja';
import Sobre from '@/react-app/pages/Sobre';
import Contatos from '@/react-app/pages/Contatos';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/indice" element={<Indice />} />
          <Route path="/loja" element={<Loja />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contatos" element={<Contatos />} />
          {/* endereços antigos */}
          <Route path="/links" element={<Navigate to="/contatos" replace />} />
          <Route path="/contato" element={<Navigate to="/contatos" replace />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </Router>
  );
}
