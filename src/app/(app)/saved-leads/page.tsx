import { Star } from 'lucide-react';
import { LeadCard } from '@/components/lead-card';
import type { Lead } from '@/lib/types';

const mockSavedLeads: Lead[] = [
  { id: '2', name: 'Carlos Mendoza', title: 'Gerente de Producto', company: 'Innovate Co.', location: 'Barcelona, España', avatar: 'https://placehold.co/100x100.png', industry: 'Software' },
  { id: '5', name: 'Sofia Navarro', title: 'Analista de Negocios', company: 'HealthFirst', location: 'Madrid, España', avatar: 'https://placehold.co/100x100.png', industry: 'Salud' },
];

export default function SavedLeadsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">Leads Guardados</h1>
        <p className="text-muted-foreground mt-2">Tus leads más prometedores, listos para contactar.</p>
      </div>

      {mockSavedLeads.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockSavedLeads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 border-2 border-dashed rounded-lg">
          <Star className="h-16 w-16 text-muted-foreground/50 mb-4" />
          <h2 className="text-2xl font-bold">No tienes leads guardados</h2>
          <p className="text-muted-foreground mt-2">Empieza a buscar y guarda los perfiles que te interesen.</p>
        </div>
      )}
    </div>
  );
}
