import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ThankYou from './pages/ThankYou'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/thank-you" element={<ThankYou />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
