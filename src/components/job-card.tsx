import Image from 'next/image';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
    CardDescription
  } from '@/components/ui/card';
  import { Badge } from '@/components/ui/badge';
  import { Button } from '@/components/ui/button';
  import { Briefcase, MapPin } from 'lucide-react';
  import type { Job } from '@/lib/types';
  
  export function JobCard({ job }: { job: Job }) {
    return (
      <Card className="flex flex-col transition-all hover:shadow-lg">
        <CardHeader>
            <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
                    <Briefcase className="w-8 h-8 text-muted-foreground"/>
                </div>
                <div>
                    <CardTitle className="text-lg">{job.title}</CardTitle>
                    <CardDescription>{job.company}</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent className="flex-1 space-y-2">
            <p className="text-sm text-muted-foreground line-clamp-3">{job.description}</p>
        </CardContent>
        <CardFooter className="flex-col items-start gap-4 p-4 border-t bg-muted/50">
            <div className="flex justify-between w-full items-center text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4"/>
                    <span>{job.location}</span>
                </div>
                <Badge variant={job.type === 'Full-time' ? 'default' : 'secondary'}>{job.type}</Badge>
            </div>
            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Ver Detalles</Button>
        </CardFooter>
      </Card>
    );
  }
  