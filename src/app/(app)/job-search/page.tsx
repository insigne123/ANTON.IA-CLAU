import { Search, Briefcase } from 'lucide-react';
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
import { Button } from '@/components/ui/button';

const mockJobs: Job[] = [];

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

      {mockJobs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mockJobs.map((job) => (
            <JobCard key={job.id} job={job} />
            ))}
        </div>
        ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 border-2 border-dashed rounded-lg">
            <Briefcase className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h2 className="text-2xl font-bold">No se encontraron trabajos</h2>
            <p className="text-muted-foreground mt-2">Intenta ajustar tus filtros para encontrar nuevas oportunidades.</p>
            <Button className="mt-6 bg-accent hover:bg-accent/90 text-accent-foreground">Limpiar Búsqueda</Button>
        </div>
      )}
    </div>
  );
}
