import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const initialStations = [
  { id: "S001", name: "Alger Centre", address: "Rue Didouche Mourad", bikes: 12, slots: 20, lat: 36.7538, lng: 3.0588, active: true },
  { id: "S002", name: "Bab El Oued", address: "Place des Martyrs", bikes: 8, slots: 15, lat: 36.7900, lng: 3.0500, active: true },
  { id: "S003", name: "Hussein Dey", address: "Avenue Hassiba Ben Bouali", bikes: 5, slots: 10, lat: 36.7400, lng: 3.1000, active: true },
  { id: "S004", name: "Bir Mourad Raïs", address: "Rue Ahmed Zabana", bikes: 10, slots: 18, lat: 36.7300, lng: 3.0400, active: true },
  { id: "S005", name: "El Harrach", address: "Boulevard Mohamed V", bikes: 7, slots: 12, lat: 36.7200, lng: 3.1400, active: false },
];

export default function AdminStations() {
  const [stations] = useState(initialStations);
  const [search, setSearch] = useState("");

  const filtered = stations.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Stations</h1>
          <p className="text-muted-foreground">Gérez les stations de vélos.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild><Button className="gap-2"><Plus className="h-4 w-4" /> Ajouter</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Ajouter une station</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2"><Label>Nom</Label><Input placeholder="Nom de la station" /></div>
              <div className="space-y-2"><Label>Adresse</Label><Input placeholder="Adresse" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Latitude</Label><Input type="number" placeholder="36.75" /></div>
                <div className="space-y-2"><Label>Longitude</Label><Input type="number" placeholder="3.05" /></div>
              </div>
              <div className="space-y-2"><Label>Emplacements</Label><Input type="number" placeholder="20" /></div>
              <Button className="w-full">Ajouter la station</Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead><TableHead>Nom</TableHead><TableHead>Adresse</TableHead>
                <TableHead>Vélos</TableHead><TableHead>Emplacements</TableHead><TableHead>Statut</TableHead><TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-mono text-xs">{s.id}</TableCell>
                  <TableCell className="font-medium flex items-center gap-1"><MapPin className="h-3 w-3 text-primary" />{s.name}</TableCell>
                  <TableCell>{s.address}</TableCell>
                  <TableCell>{s.bikes}</TableCell>
                  <TableCell>{s.slots}</TableCell>
                  <TableCell><span className={`text-xs px-2 py-1 rounded-full ${s.active ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>{s.active ? "Active" : "Inactive"}</span></TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
