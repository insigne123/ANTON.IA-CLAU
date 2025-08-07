import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { JobCard } from '@/components/job-card';
import type { Job } from '@/lib/types';

const mockJobs: Job[] = [
  { id: '1', title: 'Frontend Developer', company: 'WebWeavers', location: 'Remoto', type: 'Full-time', description: 'Buscamos un desarrollador frontend con experiencia en React y Next.js para unirse a nuestro equipo.' },
  { id: '2', title: 'Product Manager', company: 'Innovate Co.', location: 'Madrid, España', type: 'Full-time', description: 'Responsable de la visión y estrategia de nuestro producto SaaS líder en el mercado.' },
  { id: '3', title: 'UX/UI Designer', company: 'Creative Minds', location: 'Barcelona, España', type: 'Contract', description: 'Contrato de 6 meses para rediseñar nuestra aplicación móvil, enfocado en la experiencia de usuario.' },
  { id: '4', title: 'Backend Engineer (Go)', company: 'Data Systems', location: 'Remoto', type: 'Full-time', description: 'Desarrollador backend para construir y mantener microservicios de alto rendimiento en Go.' },
];

export default function JobSearchPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">Búsqueda de Trabajo</h1>
        <p className="text-muted-foreground mt-2">Encuentra tu próxima oportunidad profesional.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <div className="lg:col-span-2">
            <label htmlFor="search" className="block text-sm font-medium text-muted-foreground mb-1">Buscar por puesto o empresa</label>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="search" placeholder="Ej. Frontend Developer, WebWeavers" className="pl-10" />
            </div>
        </div>
         <div>
            <label htmlFor="type" className="block text-sm font-medium text-muted-foreground mb-1">Tipo de Contrato</label>
            <Select>
                <SelectTrigger id="type">
                    <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="full-time">Full-time</SelectItem>
                    <SelectItem value="part-time">Part-time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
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
                    <SelectItem value="remoto">Remoto</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
