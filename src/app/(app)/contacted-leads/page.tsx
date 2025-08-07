import { Send } from 'lucide-react';
import { LeadListItem } from '@/components/lead-list-item';
import type { Lead } from '@/lib/types';
import {
  Table,
  TableBody,
  TableHeader,
  TableHead,
  TableRow,
} from '@/components/ui/table';

const mockContactedLeads: Lead[] = [];

export default function ContactedLeadsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">Leads Contactados</h1>
        <p className="text-muted-foreground mt-2">Un historial de todas tus interacciones.</p>
      </div>

      {mockContactedLeads.length > 0 ? (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[350px]">Lead</TableHead>
                <TableHead>Compañía</TableHead>
                <TableHead>Industria</TableHead>
                <TableHead>Ubicación</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockContactedLeads.map((lead) => (
                <LeadListItem key={lead.id} lead={lead} />
              ))}
            </TableBody>
          </Table>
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
