
"use client";

import { Star, Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import type { Lead } from '@/lib/types';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { AiMessageGenerator } from './ai-message-generator';
import { Badge } from './ui/badge';
import { TableRow, TableCell } from '@/components/ui/table';
import { useState } from 'react';

const mockCompanyProfile = {
    name: "",
    description: ""
}

export function LeadListItem({ lead }: { lead: Lead }) {
  const fallback = lead.name.charAt(0).toUpperCase();
  const [isSaved, setIsSaved] = useState(false);

  return (
    <Dialog>
      <TableRow>
        <TableCell>
          <div className="flex items-center gap-4">
            <Avatar className="h-10 w-10">
              <AvatarImage src={lead.avatar} alt={lead.name} />
              <AvatarFallback>{fallback}</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-medium">{lead.name}</div>
              <div className="text-sm text-muted-foreground">{lead.title}</div>
            </div>
          </div>
        </TableCell>
        <TableCell>{lead.company}</TableCell>
        <TableCell>
            <Badge variant="secondary">{lead.industry}</Badge>
        </TableCell>
        <TableCell>{lead.location}</TableCell>
        <TableCell className="text-right">
            <div className="flex justify-end gap-2">
                <Button 
                    variant={isSaved ? "default" : "outline"} 
                    size="icon" 
                    onClick={() => setIsSaved(!isSaved)}
                >
                    <Star className={`h-4 w-4 ${isSaved ? 'text-yellow-400 fill-yellow-400' : ''}`} />
                </Button>
                <DialogTrigger asChild>
                    <Button size="icon">
                        <Send className="h-4 w-4" />
                    </Button>
                </DialogTrigger>
            </div>
        </TableCell>
      </TableRow>
      <AiMessageGenerator leadName={lead.name} companyProfile={mockCompanyProfile} />
    </Dialog>
  );
}
