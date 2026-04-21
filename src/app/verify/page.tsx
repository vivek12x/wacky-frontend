"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function VerifyPage() {
    const router = useRouter();

    useEffect(() => {
        // Auth removed — redirect straight to home
        router.replace("/");
    }, [router]);

    return null;
}
