"use client";

import Image from 'next/image';
import { Star, Send } from 'lucide-react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import type { Lead } from '@/lib/types';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { AiMessageGenerator } from './ai-message-generator';
import { Badge } from './ui/badge';

// Mock company profile for AI message generation
const mockCompanyProfile = {
    name: "Innovatech Solutions",
    description: "Innovatech Solutions provides cutting-edge software development and IT consulting services. We specialize in creating custom solutions that drive business growth and efficiency."
}

export function LeadCard({ lead }: { lead: Lead }) {
  const fallback = lead.name.charAt(0).toUpperCase();

  return (
    <Dialog>
      <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
        <CardHeader className="p-0">
           <div className="relative h-24 bg-primary/10">
                <Image 
                    src={`https://placehold.co/600x200.png`} 
                    alt={`${lead.company} banner`} 
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint="office building"
                />
            </div>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col p-4 pt-0">
          <div className="flex items-end gap-4 -mt-10 mb-4">
             <Avatar className="h-20 w-20 border-4 border-card">
                <AvatarImage src={lead.avatar} alt={lead.name} />
                <AvatarFallback>{fallback}</AvatarFallback>
            </Avatar>
            <div className="pb-1">
                <h3 className="text-lg font-bold">{lead.name}</h3>
                <p className="text-sm text-muted-foreground">{lead.title}</p>
            </div>
          </div>
          
          <div className="space-y-2 text-sm text-muted-foreground flex-1">
            <p><strong>Empresa:</strong> {lead.company}</p>
            <p><strong>Ubicación:</strong> {lead.location}</p>
          </div>
          <div className="mt-4">
            <Badge variant="secondary">{lead.industry}</Badge>
          </div>
        </CardContent>
        <CardFooter className="bg-muted/50 p-2 border-t">
          <div className="flex w-full gap-2">
            <Button variant="outline" size="sm" className="w-full">
              <Star className="mr-2 h-4 w-4" />
              Guardar
            </Button>
            <DialogTrigger asChild>
              <Button size="sm" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                <Send className="mr-2 h-4 w-4" />
                Contactar
              </Button>
            </DialogTrigger>
          </div>
        </CardFooter>
      </Card>
      <AiMessageGenerator leadName={lead.name} companyProfile={mockCompanyProfile} />
    </Dialog>
  );
}
