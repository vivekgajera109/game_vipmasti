import { useEffect } from "react";

/**
 * ✅ GOING LIVE CHECKLIST:
 * 1. Replace 'ca-pub-XXXXXXXXXXXXXXXX' with your ACTUAL AdSense Pub ID.
 * 2. Replace 'XXXXXXXXXX' with your ACTUAL Ad Slot ID.
 * 3. Ensure your domain is approved in the AdSense Dashboard.
 */

export default function AdBanner() {
    useEffect(() => {
        try {
            // @ts-ignore
            (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (err) { }
    }, []);

    return (
        <div className="my-10 flex flex-col items-center">
            <div className="w-full max-w-4xl min-h-[90px] bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-center overflow-hidden relative group">
                <ins
                    className="adsbygoogle"
                    style={{ display: "block", width: "100%", height: "100%" }}
                    data-ad-client="ca-pub-1125345011132798" /* ✅ Update with ACTUAL ID */
                    data-ad-slot="6721413176" /* ✅ Update with ACTUAL Slot ID */
                    data-ad-format="auto"
                    data-full-width-responsive="true"
                ></ins>

                {/* Subtle Placeholder for Banners */}
                <div className="absolute inset-x-0 bottom-2 flex items-center justify-center pointer-events-none opacity-20 group-hover:opacity-30 transition-opacity">
                    <p className="text-[8px] font-black text-gray-700 uppercase tracking-[0.4em]">
                        Reserved_Terminal_Slot
                    </p>
                </div>
            </div>
        </div>
    );
}

