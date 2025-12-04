import { CartProvider } from './features/cart/context/CartContext'
import { ThemeProvider } from './shared/context/ThemeContext'
import Header from './shared/components/Header/Header'
import Home from './pages/Home/Home'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <div className="app">
          <Header />
          <Home />
        </div>
      </CartProvider>
    </ThemeProvider>
  )
}

export default App


