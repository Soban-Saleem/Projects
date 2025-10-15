
'use client';

import { useState } from 'react';
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { UploadCloud, File, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from 'next/image';

export default function MapsPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (['image/png', 'image/jpeg', 'application/pdf'].includes(file.type)) {
        setSelectedFile(file);
        if (file.type !== 'application/pdf') {
            const reader = new FileReader();
            reader.onload = (e) => setPreviewUrl(e.target?.result as string);
            reader.readAsDataURL(file);
        } else {
            setPreviewUrl(null);
        }
      } else {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload a PNG, JPG, or PDF file.',
        });
      }
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
        // Here you would typically upload the file to a server or cloud storage.
        // For now, we'll just show a success message.
        toast({
            title: 'Upload Successful',
            description: `${selectedFile.name} has been uploaded.`,
        });

        // In a real app, you would then add the map to the gallery below.
        setSelectedFile(null);
        setPreviewUrl(null);
    }
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
  }

  return (
    <>
      <PageHeader
        title="Society Maps"
        description="Manage and view society layout maps."
      />
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Upload New Map</CardTitle>
            <CardDescription>Select a PDF, PNG, or JPG file to upload.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed rounded-lg">
                {!selectedFile ? (
                    <>
                        <UploadCloud className="w-12 h-12 text-muted-foreground" />
                        <p className="mt-4 text-sm text-muted-foreground">Drag & drop your file here or</p>
                        <Input
                            id="file-upload"
                            type="file"
                            className="hidden"
                            accept="image/png, image/jpeg, application/pdf"
                            onChange={handleFileChange}
                        />
                        <Button asChild variant="link" className="mt-1">
                            <label htmlFor="file-upload">Browse files</label>
                        </Button>
                    </>
                ) : (
                    <div className="text-center">
                        {previewUrl ? (
                             <div className="relative w-48 h-48 mx-auto">
                                <Image src={previewUrl} alt="File preview" layout="fill" objectFit="contain" />
                             </div>
                        ) : (
                            <File className="w-12 h-12 text-muted-foreground mx-auto" />
                        )}
                        <p className="mt-2 font-medium">{selectedFile.name}</p>
                        <div className="flex gap-2 mt-4">
                            <Button onClick={handleUpload}>Upload</Button>
                            <Button variant="ghost" onClick={clearSelection}>
                                <X className="mr-2 h-4 w-4" /> Clear
                            </Button>
                        </div>
                    </div>
                )}
            </div>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Map Gallery</CardTitle>
                <CardDescription>View all uploaded society maps.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/50 h-96">
                    <p className="text-muted-foreground">Uploaded maps will be displayed here.</p>
                </div>
            </CardContent>
        </Card>
      </div>
    </>
  );
}
