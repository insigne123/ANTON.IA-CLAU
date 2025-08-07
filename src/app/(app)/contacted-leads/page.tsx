import { Send } from 'lucide-react';
import { LeadCard } from '@/components/lead-card';
import type { Lead } from '@/lib/types';

const mockContactedLeads: Lead[] = [
  { id: '1', name: 'Elena Vargas', title: 'Directora de Marketing', company: 'TechSolutions', location: 'Madrid, España', avatar: 'https://placehold.co/100x100.png', industry: 'Tecnología' },
  { id: '4', name: 'Pedro Sanchez', title: 'Desarrollador Senior', company: 'Data Systems', location: 'Sevilla, España', avatar: 'https://placehold.co/100x100.png', industry: 'Tecnología' },
];

export default function ContactedLeadsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">Leads Contactados</h1>
        <p className="text-muted-foreground mt-2">Un historial de todas tus interacciones.</p>
      </div>

      {mockContactedLeads.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockContactedLeads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 border-2 border-dashed rounded-lg">
          <Send className="h-16 w-16 text-muted-foreground/50 mb-4" />
          <h2 className="text-2xl font-bold">Aún no has contactado a ningún lead</h2>
          <p className="text-muted-foreground mt-2">Una vez que contactes a un lead, aparecerá aquí.</p>
        </div>
      )}
    </div>
  );
}
