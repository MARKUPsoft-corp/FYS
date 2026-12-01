import { useTranslation } from 'react-i18next';
import { Link } from 'rasengan';
import {
  GlassWater, Apple, ShoppingBag, Users, Tag, ArrowRight,
  TrendingUp, Loader2, Clock, CheckCircle2, Truck, Package,
  XCircle, AlertCircle, Wallet, CreditCard, LayoutTemplate, CircleDollarSign,
  CalendarCheck, Sparkles,
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { getAdminStats } from '@/services/stats';
import { OrderStatus } from '@/entities';
import type { Order } from '@/entities';
import { BoardPageShell } from '@/components/layout/BoardPageShell';
import { AdminPushPanel } from '@/components/features/admin/PushNotificationPanel';
import { LaunchNoticeCard } from '@/components/features/admin/LaunchNoticeCard';
import { EmailCampaignPanel } from '@/components/features/admin/EmailCampaignPanel';
import { AfricanCornerPattern } from '@/components/common/AfricanCornerPattern';

type Props = { name: string };

// ── Status config (subset for activity feed) ─────────────────────────────────

const STATUS_CONFIG: Record<OrderStatus, { labelKey: string; dot: string; icon: React.ElementType }> = {
  [OrderStatus.PENDING]:   { labelKey: 'orders.status.pending',   dot: 'bg-amber-400',  icon: Clock },
  [OrderStatus.CONFIRMED]: { labelKey: 'orders.status.confirmed',    dot: 'bg-blue-400',   icon: CheckCircle2 },
  [OrderStatus.PREPARING]: { labelKey: 'orders.status.preparing', dot: 'bg-violet-400', icon: Package },
  [OrderStatus.READY]:     { labelKey: 'orders.status.ready',        dot: 'bg-teal-400',   icon: Truck },
  [OrderStatus.DELIVERED]: { labelKey: 'orders.status.delivered',       dot: 'bg-primary',    icon: CheckCircle2 },
  [OrderStatus.CANCELLED]: { labelKey: 'orders.status.cancelled',      dot: 'bg-rose-400',   icon: XCircle },
};

const STATUS_ORDER: OrderStatus[] = [
  OrderStatus.PENDING,
  OrderStatus.CONFIRMED,
  OrderStatus.PREPARING,
  OrderStatus.READY,
  OrderStatus.DELIVERED,
  OrderStatus.CANCELLED,
];

function StatusBadge({ status }: { status: OrderStatus }) {
  const { t } = useTranslation();
  const cfg = STATUS_CONFIG[status];
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
      <span className={`size-2 rounded-full ${cfg.dot} shrink-0`} />
      {t(cfg.labelKey)}
    </span>
  );
}

function RecentOrderRow({ order }: { order: Order }) {
  const date = order.createdAt?.toDate?.();
  const dateStr = date
    ? date.toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
    : '—';

  return (
    <div className="flex items-center gap-3 min-w-0">
      <div className="size-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
        <span className="text-primary font-bold text-sm">
          {order.userNameSnapshot.slice(0, 1).toUpperCase()}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 flex-wrap">
          <p className="text-sm font-semibold text-foreground truncate">{order.userNameSnapshot}</p>
          {order.source === 'whatsapp' && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              WhatsApp
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground truncate">{order.cocktailNameSnapshot}</p>
      </div>
      <div className="shrink-0 text-right space-y-0.5 hidden sm:block">
        <StatusBadge status={order.status} />
        <p className="text-xs text-muted-foreground">{dateStr}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-sm font-bold text-foreground tabular-nums">
          {order.totalPrice.toLocaleString()} XAF
        </p>
        <div className="sm:hidden mt-0.5">
          <StatusBadge status={order.status} />
        </div>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export function AdminHome({ name }: Props) {
  const { t } = useTranslation();
  // Flag de désactivation de l'écran pour la dégustation privée (code conservé)
  const SHOW_TASTING_ADMIN = false;

  const { data: stats, isLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: getAdminStats,
    staleTime: 60_000,
  });

  const statCards = [
    {
      label: t('home.admin.stats.fruits'),
      value: stats?.fruitsCount ?? 0,
      icon: Apple,
      path: '/board/fruits',
      color: 'text-orange-500',
      bg: 'bg-orange-50 dark:bg-orange-950/30 border-orange-100',
    },
    {
      label: t('home.admin.stats.cocktails'),
      value: stats?.catalogueCocktailsCount ?? 0,
      icon: GlassWater,
      path: '/board/catalogue',
      color: 'text-primary',
      bg: 'bg-primary/10 border-primary/20',
    },
    {
      label: t('home.admin.stats.orders'),
      value: stats?.ordersCount ?? 0,
      subLabel: stats?.whatsappOrdersCount ? `${stats.whatsappOrdersCount} via WhatsApp 💬` : undefined,
      icon: ShoppingBag,
      path: '/board/orders',
      color: 'text-secondary',
      bg: 'bg-secondary/10 border-secondary/20',
    },
    {
      label: t('home.admin.stats.users'),
      value: stats?.usersCount ?? 0,
      icon: Users,
      path: '/board/users',
      color: 'text-violet-500',
      bg: 'bg-violet-50 dark:bg-violet-950/30 border-violet-100',
    },
  ];

  const quickActions = [
    ...(SHOW_TASTING_ADMIN ? [{
      label: t('home.admin.quick.degustationTitle'),
      description: t('home.admin.quick.degustationDesc'),
      icon: Sparkles,
      iconBg: 'bg-amber-500/15 dark:bg-amber-500/25',
      iconColor: 'text-amber-500',
      path: '/board/degustation',
      cta: t('home.admin.quick.degustationCta'),
    }] : []),
    {
      label: t('home.admin.quick.programsTitle'),
      description: t('home.admin.quick.programsDesc'),
      icon: CalendarCheck,
      iconBg: 'bg-primary/15 dark:bg-primary/25',
      iconColor: 'text-primary',
      path: '/board/programs-admin',
      cta: t('home.admin.quick.programsCta'),
    },
    {
      label: t('nav.fruits'),
      description: t('fruits.subtitle'),
      icon: Apple,
      iconBg: 'bg-orange-50 dark:bg-orange-950/30',
      iconColor: 'text-orange-500',
      path: '/board/fruits',
      cta: t('fruits.addFruit'),
    },
    {
      label: t('home.admin.quick.managementTitle'),
      description: t('home.admin.quick.managementDesc'),
      icon: CircleDollarSign,
      iconBg: 'bg-emerald-50 dark:bg-emerald-950/30',
      iconColor: 'text-emerald-600',
      path: '/board/management',
      cta: t('home.admin.quick.managementCta'),
    },
    {
      label: t('home.admin.quick.landingTitle'),
      description: t('home.admin.quick.landingDesc'),
      icon: LayoutTemplate,
      iconBg: 'bg-sky-50 dark:bg-sky-950/30',
      iconColor: 'text-sky-600',
      path: '/board/landing',
      cta: t('home.admin.quick.landingCta'),
    },
    {
      label: t('pricing.title'),
      description: t('pricing.pageSubtitle'),
      icon: Wallet,
      iconBg: 'bg-amber-50 dark:bg-amber-950/30',
      iconColor: 'text-amber-600',
      path: '/board/pricing',
      cta: t('pricing.title'),
    },
    {
      label: t('nav.categories'),
      description: t('categories.subtitle'),
      icon: Tag,
      iconBg: 'bg-primary/5',
      iconColor: 'text-primary',
      path: '/board/categories',
      cta: t('categories.addCategory'),
    },
    {
      label: t('home.admin.quick.paymentsTitle'),
      description: t('home.admin.quick.paymentsDesc'),
      icon: CreditCard,
      iconBg: 'bg-emerald-50 dark:bg-emerald-950/30',
      iconColor: 'text-emerald-600',
      path: '/board/payments',
      cta: t('home.admin.quick.paymentsCta'),
    },
  ];

  return (
    <BoardPageShell
      eyebrow={t('home.admin.title')}
      titleBefore={t('home.admin.greeting')}
      titleHighlight={name}
      sectionBefore={t('home.admin.sectionBefore')}
      sectionHighlight={t('home.admin.sectionHighlight')}
      subtitle={t('home.admin.sectionSubtitle')}
      imageUrl="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1200"
      actions={
        <div className="flex items-center gap-2.5 pb-2 flex-wrap justify-end">
          {SHOW_TASTING_ADMIN && (
            <Link
              to="/board/degustation"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm shadow-md active:scale-98 transition-all cursor-pointer"
            >
              <Sparkles className="size-4.5" />
              Dégustation 18 Octobre
            </Link>
          )}
          <Link
            to="/board/investisseurs"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-2xl bg-[#F2694A] hover:bg-[#e05a3b] text-white font-bold text-xs sm:text-sm shadow-md active:scale-98 transition-all cursor-pointer"
          >
            <Users className="size-4.5" />
            Investisseurs &amp; Capital
          </Link>
          <Link
            to="/board/programs-admin"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-2xl bg-secondary text-secondary-foreground font-bold text-xs sm:text-sm shadow-md hover:bg-secondary/90 active:scale-98 transition-all cursor-pointer"
          >
            <CalendarCheck className="size-4.5" />
            {t('home.admin.header.programsCta')}
          </Link>
        </div>
      }
    >
      <div className="space-y-10 max-w-7xl mx-auto w-full overflow-x-hidden">
      {/* ── KPI CARDS ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {statCards.map((s, idx) => {
          const Icon = s.icon;
          return (
            <Link key={s.label} to={s.path} className="block group min-w-0">
              <div className="bg-card rounded-[2rem] p-5 md:p-6 border border-border/40 shadow-sm transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1.5 flex flex-col justify-between h-full relative overflow-hidden">
                <AfricanCornerPattern
                  variant={idx % 4 === 0 ? 'seed-chevron' : idx % 4 === 1 ? 'ndop-cross' : idx % 4 === 2 ? 'totem-seal' : 'centre-sun'}
                  seed={`admin-kpi-${idx}`}
                  size="md"
                  className="opacity-15 group-hover:opacity-25 transition-opacity"
                />
                <div className={`absolute -right-4 -top-4 size-24 rounded-full ${s.bg} blur-2xl opacity-50 pointer-events-none transition-opacity group-hover:opacity-100`} />
                <div className={`size-12 rounded-[1rem] ${s.bg} border flex items-center justify-center mb-6 relative z-10`}>
                  <Icon className={`size-6 ${s.color}`} strokeWidth={2.5} />
                </div>
                <div className="relative z-10 mt-auto min-w-0">
                  {isLoading ? (
                    <Loader2 className="size-6 text-muted-foreground animate-spin mb-1" />
                  ) : (
                    <p className="font-display font-extrabold text-3xl md:text-4xl text-foreground mb-1 truncate">{s.value}</p>
                  )}
                  <p className="text-sm font-semibold text-muted-foreground">{s.label}</p>
                  {(s as any).subLabel && (
                    <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">{(s as any).subLabel}</p>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* ── BANDEAU SPÉCIAL DÉGUSTATION 18 OCTOBRE (Désactivé à l'écran - code conservé) ── */}
      {SHOW_TASTING_ADMIN && (
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-transparent border border-amber-500/30 p-6 md:p-8 shadow-sm">
          <AfricanCornerPattern variant="ndop-cross" size="lg" className="opacity-15" />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative z-10">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="size-3.5 animate-pulse text-amber-500" />
                Événement Privé • Dimanche 18 Octobre 2026
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-foreground">
                Monitoring Dégustation Privée FYS
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Consultez en direct les inscrits, les pass d'accès téléchargés, les présences confirmées et les commandes de cocktails VIP à 1000 F.
              </p>
            </div>
            <div className="shrink-0">
              <Button asChild size="default" className="rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-md">
                <Link to="/board/degustation" className="inline-flex items-center gap-2">
                  <Sparkles className="size-4" />
                  Accéder au monitoring
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ── 2. CHARTS & PERFORMANCE FINANCIÈRE ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* BIG REVENUE METRIC */}
        <div className="lg:col-span-4 bg-card rounded-[2.5rem] border border-border/40 shadow-sm p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group min-w-0">
          <AfricanCornerPattern variant="centre-sun" size="lg" className="opacity-15 group-hover:opacity-25 transition-opacity" />
          <div className="absolute right-0 bottom-0 size-48 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none group-hover:bg-emerald-500/10 transition-colors" />
          <div>
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="size-12 rounded-[1.2rem] bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-800 flex items-center justify-center shrink-0">
                 <TrendingUp className="size-6 text-emerald-500" strokeWidth={2.5} />
              </div>
              <p className="font-semibold text-muted-foreground uppercase tracking-widest text-xs">{t('home.admin.revenue.title')}</p>
            </div>
            <div className="relative z-10 min-w-0">
              {isLoading ? (
                <Loader2 className="size-8 text-muted-foreground animate-spin" />
              ) : (
                <p className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-foreground break-words">
                  {(stats?.totalRevenue ?? 0).toLocaleString()}{' '}
                  <span className="text-xl md:text-2xl text-muted-foreground font-medium">XAF</span>
                </p>
              )}
            </div>
          </div>

          <div className="relative z-10 mt-6 pt-4 border-t border-border/30 flex items-center justify-between">
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-100 dark:border-emerald-800">
               {t('home.admin.recentFilter')}
            </span>
            <span className="text-xs text-muted-foreground font-medium">{t('home.admin.revenue.subtitle')}</span>
          </div>
        </div>

        {/* ORDERS BY STATUS */}
        <div className="lg:col-span-8 bg-card rounded-[2.5rem] border border-border/40 shadow-sm p-6 md:p-8 min-w-0 overflow-hidden flex flex-col justify-between relative">
           <AfricanCornerPattern variant="ndop-cross" size="lg" className="opacity-15" />
           <div className="flex items-center justify-between gap-4 mb-6 relative z-10">
             <h3 className="font-display font-bold text-xl text-foreground">{t('home.admin.chartTitle')}</h3>
             <span className="text-xs font-semibold px-3 py-1 rounded-full bg-muted text-muted-foreground border border-border/40">
               Total : {stats?.ordersCount ?? 0}
             </span>
           </div>
           
           <div className="space-y-4">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="size-8 text-muted-foreground animate-spin" />
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3.5">
                 {STATUS_ORDER.map((status) => {
                  const cfg = STATUS_CONFIG[status];
                  const count = stats?.ordersByStatus?.[status] ?? 0;
                  const total = stats?.ordersCount ?? 0;
                  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                  if (count === 0 && total > 0) return null;
                  
                  return (
                    <div key={status} className="flex items-center gap-3 bg-muted/20 hover:bg-muted/40 transition-colors p-3.5 rounded-2xl border border-border/30 min-w-0">
                      <div className="size-10 rounded-xl bg-background border flex items-center justify-center shrink-0 shadow-xs">
                         <cfg.icon className="size-5 text-muted-foreground drop-shadow-xs" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <span className={`size-2 rounded-full ${cfg.dot} shrink-0`} />
                          <span className="text-sm font-semibold text-foreground truncate">{t(cfg.labelKey)}</span>
                        </div>
                        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                           <div className={`h-full ${cfg.dot} transition-all duration-500`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                         <span className="block text-lg font-bold text-foreground leading-none">{count}</span>
                         <span className="text-[11px] font-semibold text-muted-foreground">{pct}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            {!isLoading && stats?.ordersCount === 0 && (
               <p className="text-sm font-medium text-muted-foreground text-center py-4 bg-muted/50 rounded-2xl">
                  {t('home.admin.emptyState')}
               </p>
            )}
           </div>
        </div>
      </div>

      {/* ── 3. ACTIONS RAPIDES & CATALOGUE (GRILLE HORIZONTALE PLEINE LARGEUR) ── */}
      <div className="space-y-4">
        <div>
          <h3 className="font-display font-bold text-xl md:text-2xl text-foreground">{t('home.admin.quickActions')}</h3>
          <p className="text-muted-foreground font-medium text-sm mt-0.5">{t('home.admin.quickActionsSubtitle')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {quickActions.map((a) => {
            const Icon = a.icon;
            return (
              <Link
                key={a.label}
                to={a.path}
                className="bg-card rounded-[2rem] border border-border/40 p-5 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group min-w-0 relative overflow-hidden"
              >
                <div className="space-y-3">
                  <div className={`size-12 rounded-[1.2rem] ${a.iconBg} border border-border/50 flex items-center justify-center transition-transform group-hover:scale-105 duration-200`}>
                    <Icon className={`size-6 ${a.iconColor}`} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-base group-hover:text-primary transition-colors flex items-center gap-1.5">
                      {a.label}
                    </h4>
                    <p className="text-xs font-medium text-muted-foreground leading-relaxed mt-1 line-clamp-2">
                      {a.description}
                    </p>
                  </div>
                </div>
                <div className="pt-4 mt-auto flex items-center text-xs font-bold text-primary group-hover:text-primary/80">
                  <span>{a.cta}</span>
                  <ArrowRight className="size-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ── 4. ACTIVITÉ RÉCENTE (COMMANDES EN PLEINE LARGEUR) ── */}
      <div className="bg-card rounded-[2.5rem] border border-border/40 shadow-sm p-6 md:p-8 min-w-0 overflow-hidden relative">
        <AfricanCornerPattern variant="totem-seal" size="lg" className="opacity-15" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 md:mb-8 relative z-10">
           <div className="min-w-0">
             <div className="flex items-center gap-2.5">
               <div className="size-9 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                 <ShoppingBag className="size-5" />
               </div>
               <h3 className="font-display font-bold text-xl md:text-2xl text-foreground">{t('home.admin.recentActivity')}</h3>
             </div>
             <p className="text-muted-foreground font-medium mt-1 text-sm">{t('home.admin.recentActivitySub')}</p>
           </div>
           <Button asChild size="sm" className="rounded-full bg-secondary/10 text-secondary hover:bg-secondary hover:text-white font-bold transition-colors shrink-0 self-start sm:self-auto">
              <Link to="/board/orders" className="inline-flex items-center gap-1.5">
                {t('home.admin.viewAll')} <ArrowRight className="size-4" />
              </Link>
           </Button>
        </div>

        <div className="min-w-0">
           {isLoading ? (
             <div className="flex items-center justify-center py-12">
               <Loader2 className="size-8 text-muted-foreground animate-spin" />
             </div>
           ) : stats?.recentOrders?.length ? (
             <div className="space-y-2.5">
               {(stats?.recentOrders || []).map((order) => (
                 <div key={order.id} className="bg-muted/20 hover:bg-muted/40 transition-colors rounded-2xl p-3.5 border border-border/30 min-w-0 overflow-hidden">
                   <RecentOrderRow order={order} />
                 </div>
               ))}
             </div>
           ) : (
             <div className="flex flex-col items-center justify-center py-16 gap-4 text-center bg-muted/20 rounded-3xl border border-dashed border-border/60">
               <div className="size-16 rounded-full bg-background border flex items-center justify-center shadow-sm">
                 <AlertCircle className="size-6 text-muted-foreground" />
               </div>
               <p className="text-base font-semibold text-muted-foreground">{t('home.admin.recentOrders.empty')}</p>
             </div>
           )}
        </div>
      </div>

      {/* ── 5. COMMUNICATION & OUTILS D'ADMINISTRATION (CÔTE À CÔTE SUR PC) ── */}
      <div className="space-y-6">
        <div>
          <h3 className="font-display font-bold text-xl md:text-2xl text-foreground">{t('home.admin.communication.title')}</h3>
          <p className="text-muted-foreground font-medium text-sm mt-0.5">{t('home.admin.communication.desc')}</p>
        </div>

        <EmailCampaignPanel />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <LaunchNoticeCard />
          <AdminPushPanel />
        </div>
      </div>

      </div>
    </BoardPageShell>
  );
}
