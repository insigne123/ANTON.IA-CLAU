"use client";

import { useState, useTransition } from 'react';
import { Bot, Clipboard, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { generateAIMessage } from '@/app/actions';

type AiMessageGeneratorProps = {
  leadName: string;
  companyProfile: {
    name: string;
    description: string;
  };
};

export function AiMessageGenerator({ leadName, companyProfile }: AiMessageGeneratorProps) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState('');
  const { toast } = useToast();

  const handleGenerateMessage = () => {
    startTransition(async () => {
      setMessage('');
      const result = await generateAIMessage({
        leadName,
        companyProfile: `Company name: ${companyProfile.name}. Description: ${companyProfile.description}`,
      });

      if (result.success) {
        setMessage(result.message);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.message,
        });
      }
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    toast({
      title: 'Copiado',
      description: 'Mensaje copiado al portapapeles.',
    });
  };

  return (
    <DialogContent className="sm:max-w-[625px]">
      <DialogHeader>
        <DialogTitle className="font-headline flex items-center gap-2">
          <Bot className="size-6 text-primary" />
          Generador de Mensajes con IA
        </DialogTitle>
        <DialogDescription>
          Genera un mensaje personalizado para {leadName} basado en el perfil de tu empresa.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <Button onClick={handleGenerateMessage} disabled={isPending} className="w-full" variant="secondary">
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generando...
            </>
          ) : (
            'Generar Mensaje'
          )}
        </Button>
        <div className="relative">
          <Textarea
            placeholder="Tu mensaje generado aparecerá aquí..."
            value={message}
            readOnly={!message}
            onChange={(e) => setMessage(e.target.value)}
            rows={8}
            className="pr-12"
          />
          {message && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 h-8 w-8 text-muted-foreground"
              onClick={handleCopy}
            >
              <Clipboard className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline">Cerrar</Button>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Enviar Mensaje</Button>
      </DialogFooter>
    </DialogContent>
  );
}
