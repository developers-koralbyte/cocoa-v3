import { createRoot } from 'react-dom/client'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import './index.css'
import { Theme } from '@astryxdesign/core/theme'
import { themes, defaultThemeSlug } from './astryx-themes'
import App from './App.tsx'
import Notification from './components/notification/Notification.tsx'

createRoot(document.getElementById('root')!).render(
    <Theme theme={themes[defaultThemeSlug]}>
    <Notification/>
    <App />
    </Theme>
)
