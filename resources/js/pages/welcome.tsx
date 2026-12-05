import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Building2, MapPin, Star } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import { useCallback, useEffect, useState } from 'react';

const apartments = [
    { id: 1, name: 'MANHATTAN BUILDING 13', location: 'Bacolod,Lacson st.', rent: 2400, rating: 4.9, reviews: 124, bedrooms: 2, image: '/images/apartment-rental.jpg' },
    { id: 2, name: 'Lfisher A-102', location: 'Bacolod,Lacson st.', rent: 3200, rating: 4.8, reviews: 96, bedrooms: 1, image: '/images/apartment-rental-2.jpg' },
    { id: 3, name: 'MANHATTAN BUILDING 11', location: 'Bacolod,Lacson st.', rent: 2150, rating: 4.7, reviews: 82, bedrooms: 2, image: '/images/apartment-rental-3.jpg' },
    { id: 4, name: 'MANHATTAN BUILDING 12', location: 'Bacolod,Lacson st.', rent: 1900, rating: 4.8, reviews: 68, bedrooms: 1, image: '/images/apartment-rental-4.jpg' },
];

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;
    const [carouselApi, setCarouselApi] = useState<CarouselApi>();
    const [carouselPage, setCarouselPage] = useState(1);
    const [carouselPages, setCarouselPages] = useState(apartments.length);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

    const updateCarousel = useCallback((api: CarouselApi) => {
        if (!api) return;

        setCarouselPage(api.selectedScrollSnap() + 1);
        setCarouselPages(api.scrollSnapList().length);
        setCanScrollPrev(api.canScrollPrev());
        setCanScrollNext(api.canScrollNext());
    }, []);

    useEffect(() => {
        if (!carouselApi) return;

        updateCarousel(carouselApi);
        carouselApi.on('select', updateCarousel);
        carouselApi.on('reInit', updateCarousel);

        return () => {
            carouselApi.off('select', updateCarousel);
            carouselApi.off('reInit', updateCarousel);
        };
    }, [carouselApi, updateCarousel]);

    return (
        <>
            <Head title="Apartment rentals" />
            <div className="min-h-screen bg-neutral-50 text-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
                <header className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                        <Link href="/" className="flex items-center gap-2 font-semibold">
                            <span className="rounded-md bg-sky-500/10 p-2 text-sky-700 dark:text-sky-300">
                                <Building2 className="size-5" />
                            </span>
                            ArulHomes
                        </Link>
                        <div className="flex items-center gap-3 text-sm">
                            {auth.user ? (
                                <Link href={route('dashboard')} className="rounded-md bg-neutral-900 px-4 py-2 font-medium text-white dark:bg-neutral-100 dark:text-neutral-900">
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link href={route('login')} className="px-3 py-2 font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white">
                                        Log in
                                    </Link>
                                    <Link href={route('register')} className="rounded-md bg-neutral-900 px-4 py-2 font-medium text-white dark:bg-neutral-100 dark:text-neutral-900">
                                        Sign up
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
                    <div className="mb-6">
                        <p className="text-sm font-medium text-neutral-500">Find your next home</p>
                        <h1 className="mt-1 text-2xl font-semibold text-neutral-900 dark:text-neutral-100">Apartment rentals</h1>
                    </div>

                    <Carousel
                        className="mx-auto w-full"
                        opts={{ align: 'start', loop: true }}
                        setApi={setCarouselApi}
                    >
                        <CarouselContent>
                            {apartments.map((apartment) => (
                                <CarouselItem key={apartment.id} className="sm:basis-1/2">
                                    <article className="h-full rounded-xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                                        <img
                                            src={apartment.image}
                                            alt={`${apartment.name} apartment rental`}
                                            className="mb-4 aspect-[16/7] w-full rounded-lg object-cover"
                                        />
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <h2 className="font-semibold text-neutral-900 dark:text-neutral-100">{apartment.name}</h2>
                                                <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
                                                    <MapPin className="size-4" />
                                                    {apartment.location}
                                                </p>
                                            </div>
                                            <div className="flex shrink-0 items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-sm font-medium text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                                                <Star className="size-3.5 fill-current" />
                                                {apartment.rating}
                                            </div>
                                        </div>

                                        <div className="mt-5 flex items-center justify-between border-t border-neutral-200 pt-4 dark:border-neutral-800">
                                            <p className="text-sm text-neutral-500">
                                                {apartment.bedrooms} {apartment.bedrooms === 1 ? 'bedroom' : 'bedrooms'}
                                                <span className="mx-2">·</span>
                                                {apartment.reviews} reviews
                                            </p>
                                            <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                                                ₱{apartment.rent.toLocaleString()}
                                                <span className="font-normal text-neutral-500"> / month</span>
                                            </p>
                                        </div>
                                    </article>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-4 dark:border-neutral-800">
                            <p className="text-sm text-neutral-500">
                                Page {carouselPage} of {carouselPages}
                            </p>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => carouselApi?.scrollPrev()}
                                    disabled={!canScrollPrev}
                                    className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
                                >
                                    Previous
                                </button>
                                <button
                                    type="button"
                                    onClick={() => carouselApi?.scrollNext()}
                                    disabled={!canScrollNext}
                                    className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </Carousel>
                </main>
            </div>
        </>
    );
}