import { useState } from 'react';
import { PageComponent, Link } from 'rasengan';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  PieChart,
  RefreshCw,
  Trash2,
  Users,
} from 'lucide-react';
import { BoardPageShell } from '@/components/layout/BoardPageShell';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  deleteCapitalApplication,
  getCapitalApplications,
  updateCapitalApplicationStatus,
  type CapitalApplication,
  type CapitalApplicationStatus,
} from '@/services/capital';

const STATUS_LABELS: Record<CapitalApplicationStatus, { label: string; className: string }> = {
  new: { label: 'Nouveau', className: 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30' },
  contacted: { label: 'Contacté', className: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30' },
  qualified: { label: 'Qualifié / Retenu', className: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' },
  archived: { label: 'Archivé', className: 'bg-muted text-muted-foreground border-border' },
};

const InvestisseursAdminPage: PageComponent = () => {
  const queryClient = useQueryClient();
  const [filterStatus, setFilterStatus] = useState<'all' | CapitalApplicationStatus>('all');
  const [busyId, setBusyId] = useState<string | null>(null);

  const { data: applications = [], isLoading, refetch, isFetching } = useQuery({
    queryKey: ['capital-applications'],
    queryFn: getCapitalApplications,
  });

  const filtered =
    filterStatus === 'all'
      ? applications
      : applications.filter((a) => a.status === filterStatus);

  const totalRequestedPct = applications
    .filter((a) => a.status !== 'archived')
    .reduce((sum, a) => sum + (Number(a.desiredSharePercent) || 0), 0);

  const handleStatusChange = async (id: string, status: CapitalApplicationStatus) => {
    setBusyId(id);
    try {
      await updateCapitalApplicationStatus(id, status);
      await queryClient.invalidateQueries({ queryKey: ['capital-applications'] });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (item: CapitalApplication) => {
    if (!window.confirm(`Supprimer la candidature de ${item.fullName} ?`)) return;
    setBusyId(item.id);
    try {
      await deleteCapitalApplication(item.id);
      await queryClient.invalidateQueries({ queryKey: ['capital-applications'] });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <BoardPageShell
      title="Investisseurs & Capital"
      subtitle="Consultez et gérez les personnes intéressées par l'ouverture des 10 % du capital FYS."
      actions={
        <div className="flex items-center gap-2">
          <Link to="/investir" target="_blank">
            <Button variant="outline" size="sm" className="rounded-xl gap-1.5">
              <ExternalLink className="size-4" />
              Voir la page publique
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="rounded-xl gap-1.5"
          >
            <RefreshCw className={`size-4 ${isFetching ? 'animate-spin' : ''}`} />
            Actualiser
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-card border border-border/70 p-4 flex items-center gap-4">
            <div className="size-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Users className="size-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-foreground">{applications.length}</div>
              <div className="text-xs text-muted-foreground">Demandes enregistrées</div>
            </div>
          </div>

          <div className="rounded-2xl bg-card border border-border/70 p-4 flex items-center gap-4">
            <div className="size-11 rounded-xl bg-[#F2694A]/10 text-[#F2694A] flex items-center justify-center shrink-0">
              <PieChart className="size-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-foreground">{totalRequestedPct} %</div>
              <div className="text-xs text-muted-foreground">Intentions cumulées (sur 10 %)</div>
            </div>
          </div>

          <div className="rounded-2xl bg-card border border-border/70 p-4 flex items-center gap-4">
            <div className="size-11 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="size-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-foreground">
                {applications.filter((a) => a.status === 'qualified').length}
              </div>
              <div className="text-xs text-muted-foreground">Partenaires qualifiés</div>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {(['all', 'new', 'contacted', 'qualified', 'archived'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                filterStatus === st
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card text-muted-foreground border-border hover:text-foreground'
              }`}
            >
              {st === 'all' ? 'Toutes' : STATUS_LABELS[st].label}
            </button>
          ))}
        </div>

        {/* List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground gap-2">
            <Loader2 className="size-5 animate-spin" />
            Chargement des candidatures...
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center space-y-2">
            <p className="font-semibold text-foreground">Aucune demande pour le moment</p>
            <p className="text-sm text-muted-foreground">
              Partagez le lien <code className="text-xs bg-muted px-1.5 py-0.5 rounded">/investir</code>{' '}
              pour recevoir vos premières manifestations d&apos;intérêt.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filtered.map((item) => {
              const statusCfg = STATUS_LABELS[item.status] || STATUS_LABELS.new;
              const cleanPhone = (item.phone || '').replace(/\D/g, '');
              const waLink = cleanPhone
                ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                    `Bonjour ${item.fullName}, suite à votre demande de partenariat sur FYS (${item.desiredSharePercent}%), nous sommes ravis d'échanger avec vous !`,
                  )}`
                : null;
              const createdDate = item.createdAt?.toDate?.()
                ? item.createdAt.toDate().toLocaleString('fr-FR', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : '—';

              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-card border border-border/70 p-5 shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-base text-foreground">{item.fullName}</h3>
                        <Badge variant="outline" className={statusCfg.className}>
                          {statusCfg.label}
                        </Badge>
                        <Badge className="bg-[#3F6D4E]/15 text-[#3F6D4E] dark:text-emerald-400 border-0 font-bold">
                          {item.desiredSharePercent} % souhaité{item.desiredSharePercent > 1 ? 's' : ''}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="size-3.5" />
                          {item.profileType}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Phone className="size-3.5" />
                          {item.phone}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Mail className="size-3.5" />
                          {item.email}
                        </span>
                        <span>Inscrit le {createdDate}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {waLink && (
                        <a href={waLink} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5">
                            <MessageCircle className="size-3.5" />
                            WhatsApp
                          </Button>
                        </a>
                      )}

                      <select
                        value={item.status}
                        disabled={busyId === item.id}
                        onChange={(e) =>
                          handleStatusChange(item.id, e.target.value as CapitalApplicationStatus)
                        }
                        className="h-9 rounded-xl border border-border bg-background px-2.5 text-xs font-semibold"
                      >
                        <option value="new">Nouveau</option>
                        <option value="contacted">Contacté</option>
                        <option value="qualified">Qualifié / Retenu</option>
                        <option value="archived">Archivé</option>
                      </select>

                      <Button
                        variant="ghost"
                        size="icon"
                        disabled={busyId === item.id}
                        onClick={() => handleDelete(item)}
                        className="text-muted-foreground hover:text-destructive rounded-xl"
                        title="Supprimer"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>

                  {item.motivation && (
                    <div className="rounded-xl bg-muted/50 border border-border/40 p-3 text-xs sm:text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">Message : </span>
                      {item.motivation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </BoardPageShell>
  );
};

export default InvestisseursAdminPage;
