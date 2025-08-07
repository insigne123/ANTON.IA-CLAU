import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function CompanyProfilePage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-2">Mi Perfil de Empresa</h1>
      <p className="text-muted-foreground mb-8">Este perfil se utilizará para generar mensajes y mostrar tu empresa a los leads.</p>
      
      <Card>
        <CardHeader>
          <CardTitle>Información de la Empresa</CardTitle>
          <CardDescription>Mantén esta información actualizada.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="company-name">Nombre de la Empresa</Label>
            <Input id="company-name" defaultValue="Innovatech Solutions" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company-description">Descripción de la Empresa</Label>
            <Textarea 
              id="company-description" 
              placeholder="Describe lo que hace tu empresa, tus productos y servicios..." 
              rows={6}
              defaultValue="Innovatech Solutions provides cutting-edge software development and IT consulting services. We specialize in creating custom solutions that drive business growth and efficiency."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="industry">Industria</Label>
              <Input id="industry" defaultValue="Tecnología" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">Sitio Web</Label>
              <Input id="website" type="url" defaultValue="https://innovatech.com" />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground ml-auto">Guardar Cambios</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
