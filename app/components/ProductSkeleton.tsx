import React from 'react';
import { Skeleton } from "@/app/components/ui/skeleton";

export default function ProductSkeleton() {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
            <div className="aspect-square p-6 bg-slate-50">
                <Skeleton className="w-full h-full rounded-xl" />
            </div>
            <div className="p-5 space-y-3">
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-8 w-20" />
            </div>
        </div>
    );
}