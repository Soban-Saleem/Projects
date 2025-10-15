import { getClients } from "@/lib/api";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";

export default async function ClientsPage() {
  const clients = await getClients();

  return (
    <>
      <PageHeader title="Clients" description="Manage all your buyers, sellers, and investors.">
        <Button asChild>
          <Link href="/dashboard/clients/add">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Client
          </Link>
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Client Records</CardTitle>
          <CardDescription>A list of all clients in the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="hidden md:table-cell">Phone</TableHead>
                <TableHead className="hidden lg:table-cell">CNIC</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client['Client ID']}>
                  <TableCell className="font-medium">{client.Name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{client.Role}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{client.Phone}</TableCell>
                  <TableCell className="hidden lg:table-cell">{client.CNIC}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/dashboard/clients/${client['Client ID']}`}>View</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
