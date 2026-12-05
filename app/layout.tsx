import type { Metadata } from 'next';
import './globals.css';
import { StoreShell } from './storefront';
export const metadata: Metadata = {
  title: {
    default: 'Colitas Felices · Premios que se sienten como amor',
    template: '%s · Colitas Felices',
  },
  description:
    'Pasteles personalizados para perros y gatos en La Barca, Jalisco. Premios deshidratados de 50 g a 1 kg. Envíos a México por $200 y gratis en compras mayores a $2,500 MXN.',
  icons: { icon: '/images/logo-colitas.webp' },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-MX">
      <body>
        <StoreShell>{children}</StoreShell>
      </body>
    </html>
  );
}
