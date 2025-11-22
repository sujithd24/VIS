import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './store/index.js'
import { CssVarsProvider } from '@mui/joy'
import theme from './layouts/themes.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    <CssVarsProvider theme={theme}>
       <App />
    </CssVarsProvider>
    </Provider>   
  </StrictMode>,
)
