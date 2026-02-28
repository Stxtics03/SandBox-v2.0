import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import SelectedParticipantsPage from './pages/SelectedParticipantsPage.tsx'

const currentPath = window.location.pathname;
const isSelectedParticipantsPage = currentPath === '/selected-participants';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isSelectedParticipantsPage ? <SelectedParticipantsPage /> : <App />}
  </StrictMode>,
)
