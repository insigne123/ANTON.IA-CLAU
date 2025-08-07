import { Search, Filter, Users } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { LeadCard } from '@/components/lead-card';
import type { Lead } from '@/lib/types';

const mockLeads: Lead[] = [];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">Búsqueda de Leads</h1>
        <p className="text-muted-foreground mt-2">Encuentra y conecta con tus próximos clientes potenciales.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <div className="lg:col-span-2">
            <label htmlFor="search" className="block text-sm font-medium text-muted-foreground mb-1">Buscar por nombre o empresa</label>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="search" placeholder="Ej. Carlos Mendoza, Innovate Co." className="pl-10" />
            </div>
        </div>
         <div>
            <label htmlFor="industry" className="block text-sm font-medium text-muted-foreground mb-1">Industria</label>
            <Select>
                <SelectTrigger id="industry">
                    <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="tech">Tecnología</SelectItem>
                    <SelectItem value="software">Software</SelectItem>
                    <SelectItem value="marketing">Publicidad</SelectItem>
                    <SelectItem value="health">Salud</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <div>
            <label htmlFor="location" className="block text-sm font-medium text-muted-foreground mb-1">Ubicación</label>
            <Select>
                <SelectTrigger id="location">
                    <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="madrid">Madrid</SelectItem>
                    <SelectItem value="barcelona">Barcelona</SelectItem>
                    <SelectItem value="valencia">Valencia</SelectItem>
                    <SelectItem value="sevilla">Sevilla</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>
      
      {mockLeads.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mockLeads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} />
            ))}
        </div>
        ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 border-2 border-dashed rounded-lg">
            <Users className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h2 className="text-2xl font-bold">No se encontraron leads</h2>
            <p className="text-muted-foreground mt-2">Intenta ajustar tus filtros de búsqueda para encontrar nuevos leads.</p>
            <Button className="mt-6 bg-accent hover:bg-accent/90 text-accent-foreground">Limpiar Búsqueda</Button>
        </div>
      )}
    </div>
  );
}
