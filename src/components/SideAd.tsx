import { useEffect } from "react";

/**
 * ✅ Side Advertisement Component
 * Optimized for vertical placement in sidebars.
 */
export default function SideAd() {
    useEffect(() => {
        try {
            // @ts-ignore
            (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (err) { }
    }, []);

    return (
        <div className="flex flex-col items-center w-full">
            <div className="w-full min-h-[600px] bg-white/[0.02] border border-white/5 rounded-3xl flex items-center justify-center overflow-hidden relative group">
                <div className="absolute inset-0 bg-indigo-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                <ins
                    className="adsbygoogle"
                    style={{ display: "block", width: "100%", height: "100%" }}
                    data-ad-client="ca-pub-1125345011132798"
                    data-ad-slot="1234567890"
                    data-ad-format="vertical"
                ></ins>

                {/* Fallback placeholder design */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none opacity-20 group-hover:opacity-30 transition-opacity">
                    <div className="w-10 h-10 border border-white/10 rounded-xl mb-4 flex items-center justify-center">
                        <span className="text-white/40 font-black text-[10px]">AD</span>
                    </div>
                    <p className="text-[8px] font-black text-gray-700 uppercase tracking-[0.3em]">
                        Reserved_Slot
                    </p>
                </div>

                {/* Subtle Scanline Decor */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))]"></div>
            </div>
        </div>
    );
}
