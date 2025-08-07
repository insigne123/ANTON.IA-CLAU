import { Search, Filter } from 'lucide-react';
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

const mockLeads: Lead[] = [
  { id: '1', name: 'Elena Vargas', title: 'Directora de Marketing', company: 'TechSolutions', location: 'Madrid, España', avatar: 'https://placehold.co/100x100.png', industry: 'Tecnología' },
  { id: '2', name: 'Carlos Mendoza', title: 'Gerente de Producto', company: 'Innovate Co.', location: 'Barcelona, España', avatar: 'https://placehold.co/100x100.png', industry: 'Software' },
  { id: '3', name: 'Laura Jimenez', title: 'CEO', company: 'Creative Minds', location: 'Valencia, España', avatar: 'https://placehold.co/100x100.png', industry: 'Publicidad' },
  { id: '4', name: 'Pedro Sanchez', title: 'Desarrollador Senior', company: 'Data Systems', location: 'Sevilla, España', avatar: 'https://placehold.co/100x100.png', industry: 'Tecnología' },
  { id: '5', name: 'Sofia Navarro', title: 'Analista de Negocios', company: 'HealthFirst', location: 'Madrid, España', avatar: 'https://placehold.co/100x100.png', industry: 'Salud' },
  { id: '6', name: 'Javier Rios', title: 'Jefe de Ventas', company: 'Retail King', location: 'Bilbao, España', avatar: 'https://placehold.co/100x100.png', industry: 'Retail' },
  { id: '7', name: 'Ana Morales', title: 'Especialista en RRHH', company: 'PeopleFirst', location: 'Barcelona, España', avatar: 'https://placehold.co/100x100.png', industry: 'Consultoría' },
  { id: '8', name: 'David Alonso', title: 'Ingeniero de Software', company: 'Innovate Co.', location: 'Madrid, España', avatar: 'https://placehold.co/100x100.png', industry: 'Software' },
];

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
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockLeads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} />
        ))}
      </div>
    </div>
  );
}
