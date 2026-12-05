import { CakeBuilder } from './personalizador';
export const metadata = {
  title: 'Pasteles personalizados para perros y gatos en La Barca',
  description:
    'Personaliza su pastel: 10 cm por $220 o 14 cm por $350, con galleta de hueso incluida en el grande. Ingredientes, color y nombre a elegir. Recogida en La Barca, Jalisco; pide con 2 días de anticipación.',
};
export default function Page() {
  return <CakeBuilder />;
}
