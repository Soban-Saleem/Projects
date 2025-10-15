import { getClientById } from "@/lib/api";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { notFound } from "next/navigation";
import { ArrowLeft, User, Phone, Mail, Home, Briefcase, FileText } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default async function ClientDetailPage({ params }: { params: { id: string } }) {
  const client = await getClientById(params.id);

  if (!client) {
    notFound();
  }

  return (
    <>
      <PageHeader title={client.Name} description={`Details for client ID: ${client['Client ID']}`}>
        <Button variant="outline" asChild>
          <Link href="/dashboard/clients">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Clients
          </Link>
        </Button>
      </PageHeader>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-headline flex items-center gap-2">
              <User /> {client.Name}
            </CardTitle>
            <CardDescription>
              <Badge variant="outline" className="mt-2">{client.Role}</Badge>
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div className="flex items-center gap-4">
            <FileText className="h-6 w-6 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">CNIC</p>
              <p className="font-medium">{client.CNIC}</p>
            </div>
          </div>
           <div className="flex items-center gap-4">
            <Phone className="h-6 w-6 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">{client.Phone}</p>
            </div>
          </div>
           <div className="flex items-center gap-4">
            <Mail className="h-6 w-6 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{client.Email}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 md:col-span-2">
            <Home className="h-6 w-6 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Address</p>
              <p className="font-medium">{client.Address}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
