import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Building2, Clock3, HeartPulse, House, TrendingUp, UsersRound, Wrench } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Dashboard', href: '/dashboard' }];

type Lease = {
    lease_id: number;
    lease_start: string;
    lease_end: string;
    monthly_rent: number | string;
    tenant_name: string;
    building_block: string;
    unit_number: string;
};

type DashboardProps = {
    stats: {
        totalUnits: number;
        vacantUnits: number;
        occupiedUnits: number;
        maintenanceUnits: number;
        monthlyRevenue: number;
        activeLeases: number;
    };
    recentLeases: Lease[];
};

const formatAmount = (value: number | string) =>
    new Intl.NumberFormat(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(Number(value));

const formatDate = (value: string) => {
    const [year, month, day] = value.slice(0, 10).split('-').map(Number);
    return new Intl.DateTimeFormat(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date(year, month - 1, day, 12));
};

export default function Dashboard({ stats, recentLeases }: DashboardProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <main className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <header className="flex items-end justify-between gap-3">
                    <div>
                        <p className="text-xs font-medium text-neutral-500">
                            Overview <span className="ml-2 inline-block h-px w-10 align-middle bg-emerald-500" />
                        </p>
                        <h1 className="mt-1 text-xl font-semibold text-neutral-900 dark:text-neutral-100">Apartment portfolio</h1>
                    </div>
                    <span className="mb-1 flex items-center gap-1.5 rounded-md border border-[#cde8df] bg-[#eff8f4] px-2.5 py-1 text-[11px] font-medium text-[#166d5d] dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
                        <span className="size-1.5 rounded-full bg-[#238575]" />
                        Live data
                    </span>
                </header>

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatCard
                        label="Total units"
                        value={String(stats.totalUnits)}
                        icon={<House className="h-5 w-5" />}
                        accent="bg-emerald-100/80 text-emerald-700"
                    />
                    <StatCard
                        label="Occupied"
                        value={String(stats.occupiedUnits)}
                        icon={<UsersRound className="h-5 w-5" />}
                        accent="bg-emerald-100/80 text-emerald-700"
                    />
                    <StatCard
                        label="Vacant"
                        value={String(stats.vacantUnits)}
                        icon={<Building2 className="h-5 w-5" />}
                        accent="bg-amber-100/80 text-amber-700"
                    />
                    <StatCard
                        label="Monthly revenue"
                        value={formatAmount(stats.monthlyRevenue)}
                        icon={<span className="text-lg font-semibold leading-none" aria-label="Philippine peso">₱</span>}
                        accent="bg-rose-100/80 text-rose-700"
                    />
                </div>

                <div className="grid gap-3 lg:grid-cols-[1.55fr_1fr]">
                    <section className="rounded-xl border border-neutral-200/80 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                        <div className="mb-3 flex items-center justify-between">
                            <h2 className="flex items-center gap-2 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                                <Clock3 className="h-4 w-4" />
                                Recent Leases
                            </h2>
                        </div>
                        <div className="space-y-1">
                            {recentLeases.length === 0 ? (
                                <p className="text-sm text-neutral-500">No leases found yet.</p>
                            ) : (
                                recentLeases.map((lease) => (
                                    <div
                                        key={lease.lease_id}
                                        className="flex items-center justify-between gap-3 py-2"
                                    >
                                        <div>
                                            <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{lease.tenant_name}</p>
                                            <p className="mt-0.5 text-[10px] text-neutral-500">
                                                {lease.building_block} {lease.unit_number ? `/ ${lease.unit_number}` : ''}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{formatAmount(lease.monthly_rent)}</p>
                                            <p className="mt-0.5 text-[9px] text-neutral-500">
                                                {formatDate(lease.lease_start)} – {formatDate(lease.lease_end)}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>

                    <section className="rounded-xl border border-neutral-200/80 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                        <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                            <HeartPulse className="h-4 w-4" />
                            Portfolio Health
                        </h2>
                        <div className="space-y-2">
                            <MetricRow icon={<Building2 />} label="Vacant Units" value={String(stats.vacantUnits)} tone="text-amber-600" />
                            <MetricRow icon={<House />} label="Occupied Units" value={String(stats.occupiedUnits)} tone="text-emerald-600" />
                            <MetricRow icon={<Wrench />} label="Maintenance" value={String(stats.maintenanceUnits)} tone="text-emerald-600" />
                            <MetricRow icon={<TrendingUp />} label="Monthly Profit" value={formatAmount(stats.monthlyRevenue)} tone="text-emerald-600" />
                        </div>
                    </section>
                </div>
            </main>
        </AppLayout>
    );
}

function StatCard({ label, value, icon, accent }: { label: string; value: string; icon: React.ReactNode; accent: string }) {
    return (
        <div className="rounded-xl border border-neutral-200/80 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
            <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-neutral-600 dark:text-neutral-300">{label}</p>
                <div className={`rounded-md p-2 ${accent}`}>{icon}</div>
            </div>
            <p className="mt-3 text-lg font-semibold text-neutral-900 dark:text-neutral-100">{value}</p>
        </div>
    );
}

function MetricRow({ icon, label, value, tone }: { icon: React.ReactNode; label: string; value: string; tone: string }) {
    return (
        <div className="flex items-center justify-between gap-3 rounded-md border border-neutral-100 px-3 py-2.5 dark:border-neutral-800">
            <span className="flex items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                <span className={tone}>
                    {icon}
                </span>
                {label}
            </span>
            <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{value}</span>
        </div>
    );
}
