import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-2">Configuración</h1>
      <p className="text-muted-foreground mb-8">Administra la configuración de tu cuenta y las integraciones.</p>

      <Tabs defaultValue="email" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="email">Email General</TabsTrigger>
          <TabsTrigger value="outlook">Outlook</TabsTrigger>
        </TabsList>
        <TabsContent value="email">
          <Card>
            <CardHeader>
              <CardTitle>Configuración de Email General</CardTitle>
              <CardDescription>Configura los ajustes para el envío de correos. (SMTP)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="smtp-server">Servidor SMTP</Label>
                <Input id="smtp-server" placeholder="smtp.example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="smtp-port">Puerto</Label>
                <Input id="smtp-port" placeholder="587" type="number" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="smtp-user">Usuario</Label>
                <Input id="smtp-user" placeholder="your-email@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="smtp-pass">Contraseña</Label>
                <Input id="smtp-pass" type="password" />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground ml-auto">Guardar</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="outlook">
          <Card>
            <CardHeader>
              <CardTitle>Configuración de Outlook</CardTitle>
              <CardDescription>Conecta tu cuenta de Outlook para enviar emails directamente.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <Label className="text-base">Conectar con Outlook</Label>
                    <p className="text-sm text-muted-foreground">
                        Habilita la integración para enviar correos desde tu cuenta de Outlook.
                    </p>
                  </div>
                  <Switch />
                </div>
                <p className="text-sm text-muted-foreground">Serás redirigido a Microsoft para autorizar la conexión de forma segura.</p>
            </CardContent>
            <CardFooter>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground ml-auto">Conectar Cuenta</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
