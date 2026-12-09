import LojaHeader from '@/components/LojaHeader';
import LojaFooter from '@/components/LojaFooter';

export default function ClienteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <LojaHeader />
      <main className="flex-1 w-full">{children}</main>
      <LojaFooter />
    </div>
  );
}