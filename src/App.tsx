import { getCalc } from './calcs';
import { useRoute } from './shared';
import { CalcPage, Home } from './pages';

export default function App() {
  const route = useRoute();
  const calc = route ? getCalc(route) : undefined;
  return calc ? <CalcPage key={calc.slug} calc={calc} /> : <Home />;
}
