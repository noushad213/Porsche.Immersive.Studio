"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { useProgress } from "@react-three/drei";

const STEPS = [
    { label: 'Loading 3D Models', threshold: 0 },
    { label: 'Compiling Shaders', threshold: 28 },
    { label: 'Preparing Assets', threshold: 58 },
    { label: 'Ignition Complete', threshold: 88 },
];

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
    const { progress: currentProgress, active } = useProgress();
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const [pct, setPct] = useState(0);
    const [stepIdx, setStepIdx] = useState(0);
    const [timeStr, setTimeStr] = useState("00.0s");

    // Audio triggering effect
    useEffect(() => {
        if (pct >= 98 && audioRef.current) {
            const audio = audioRef.current;

            // Only play if it hasn't started yet
            if (audio.currentTime === 0 && audio.paused) {
                audio.volume = 1.0;

                // Use a direct play promise with fallback handling
                const playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise.catch(e => {
                        console.log("Audio play blocked by browser autoplay rules. This is normal on first load without user interaction:", e);
                    });
                }

                // Wait 4 seconds, then start fading out
                setTimeout(() => {
                    const fadeAudio = setInterval(() => {
                        if (audio.volume > 0.05) {
                            audio.volume -= 0.05;
                        } else {
                            audio.volume = 0;
                            audio.pause();
                            clearInterval(fadeAudio);
                        }
                    }, 50);
                }, 4000);
            }
        }
    }, [pct]);

    // Progress Loop
    useEffect(() => {
        const TOTAL_DURATION = 3200;
        let startTime = performance.now();
        let animationFrameId: number;
        let isSimTimerDone = false;

        function easeInOutQuart(t: number) {
            return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
        }

        function tick(now: DOMHighResTimeStamp) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / TOTAL_DURATION, 1);
            const rawPct = Math.floor(easeInOutQuart(progress) * 100);

            // Sync visual progress taking Drei's actual progress into account
            const targetScore = active ? Math.min(rawPct, currentProgress) : rawPct;

            setPct(targetScore);
            setTimeStr((elapsed / 1000).toFixed(1) + 's');

            // Determine appropriate step
            const currentSIdx = STEPS.reduce((acc, s, i) => targetScore >= s.threshold ? i : acc, 0);
            setStepIdx(currentSIdx);

            if (progress < 1) {
                animationFrameId = requestAnimationFrame(tick);
            } else {
                isSimTimerDone = true;
            }

            // Completion check
            if (isSimTimerDone && (!active || currentProgress >= 100)) {
                setPct(100);
                setTimeout(() => {
                    onComplete();
                }, 750); // Pause briefly at 100% just like the original HTML
            } else if (isSimTimerDone) {
                animationFrameId = requestAnimationFrame(tick); // Keep ticking if Drei isn't done
            }
        }

        animationFrameId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(animationFrameId);
    }, [active, currentProgress, onComplete]);

    return (
        <motion.div
            className="splash-container fixed inset-0 z-50 overflow-hidden"
            exit={{
                opacity: 0,
                scale: 1.04,
                transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] }
            }}
        >
            <style dangerouslySetInnerHTML={{
                __html: `
                @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400;500&family=Barlow+Condensed:wght@300;600;900&display=swap');
                
                .splash-container {
                    --white:    #f8f6f3;
                    --offwhite: #ede9e3;
                    --platinum: #d4cfc8;
                    --steel:    #8c8882;
                    --charcoal: #2a2724;
                    --ink:      #1a1714;
                    --red:      #c8102e;
                    --red-mid:  #e01535;
                    --red-light:#ff3350;
                    background: var(--white);
                    font-family: 'Barlow Condensed', sans-serif;
                    user-select: none;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                }

                .bg-grid {
                    position: absolute;
                    inset: 0;
                    background-image:
                      linear-gradient(rgba(42,39,36,0.05) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(42,39,36,0.05) 1px, transparent 1px);
                    background-size: 48px 48px;
                    mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
                    -webkit-mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
                }

                .grain {
                    position: absolute;
                    inset: 0;
                    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
                    opacity: 0.028;
                    pointer-events: none;
                }

                .bg-radial {
                    position: absolute;
                    inset: 0;
                    background: radial-gradient(ellipse 60% 60% at 50% 50%, rgba(200,16,46,0.06) 0%, rgba(200,16,46,0.02) 40%, transparent 70%);
                    pointer-events: none;
                }

                .corner { position: absolute; width: 60px; height: 60px; pointer-events: none; }
                .corner::before, .corner::after { content: ''; position: absolute; background: var(--platinum); }
                .corner::before { width: 1px; height: 100%; }
                .corner::after  { width: 100%; height: 1px; }
                .corner-tl { top: 32px; left: 32px; }
                .corner-tl::before, .corner-tl::after { top: 0; left: 0; }
                .corner-tr { top: 32px; right: 32px; }
                .corner-tr::before, .corner-tr::after { top: 0; right: 0; }
                .corner-bl { bottom: 32px; left: 32px; }
                .corner-bl::before, .corner-bl::after { bottom: 0; left: 0; }
                .corner-br { bottom: 32px; right: 32px; }
                .corner-br::before, .corner-br::after { bottom: 0; right: 0; }

                .status-bar {
                    position: absolute;
                    top: 32px;
                    left: 50%;
                    transform: translateX(-50%);
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                    font-family: 'DM Mono', monospace;
                    font-size: 0.6rem;
                    letter-spacing: 0.18em;
                    color: var(--steel);
                    text-transform: uppercase;
                    opacity: 0;
                    animation: fadeDown 0.6s ease 0.3s forwards;
                    white-space: nowrap;
                }
                .status-dot { width: 6px; height: 6px; background: var(--red); border-radius: 50%; animation: blink 1.2s ease-in-out infinite; }
                @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
                .status-divider { width: 1px; height: 14px; background: var(--platinum); }

                .splash-content { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; }

                .wordmark {
                    font-family: 'Bebas Neue', sans-serif;
                    font-size: clamp(1.5rem, 3vw, 2rem);
                    letter-spacing: 0.55em;
                    color: var(--steel);
                    text-transform: uppercase;
                    margin-bottom: 2.5rem;
                    opacity: 0;
                    animation: fadeDown 0.6s ease 0.5s forwards;
                }
                .wordmark span { color: var(--red); }

                .counter-wrap { position: relative; display: flex; align-items: flex-start; justify-content: center; }

                .counter-main {
                    font-family: 'Bebas Neue', sans-serif;
                    font-size: clamp(9rem, 22vw, 18rem);
                    line-height: 0.85;
                    letter-spacing: -0.03em;
                    background: linear-gradient(175deg, #1a1714 0%, #3a3532 40%, #1a1714 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    position: relative;
                    z-index: 2;
                    opacity: 0;
                    animation: counterReveal 0.5s cubic-bezier(0.16,1,0.3,1) 0.7s forwards;
                }
                @keyframes counterReveal { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }

                .counter-pct {
                    font-family: 'Barlow Condensed', sans-serif;
                    font-size: clamp(2rem, 5vw, 4rem);
                    font-weight: 900;
                    letter-spacing: 0.01em;
                    color: var(--red);
                    margin-top: 1.6rem;
                    margin-left: 0.2rem;
                    line-height: 1;
                    opacity: 0;
                    animation: fadeUp 0.5s ease 0.9s forwards;
                }

                .counter-ghost {
                    position: absolute;
                    font-family: 'Bebas Neue', sans-serif;
                    font-size: clamp(12rem, 30vw, 24rem);
                    line-height: 1;
                    letter-spacing: -0.04em;
                    color: transparent;
                    -webkit-text-stroke: 1px rgba(200,16,46,0.08);
                    pointer-events: none;
                    z-index: 1;
                    top: 50%; left: 50%;
                    transform: translate(-50%, -52%);
                    white-space: nowrap;
                }

                .counter-label {
                    font-family: 'DM Mono', monospace;
                    font-size: 0.6rem;
                    letter-spacing: 0.4em;
                    color: var(--steel);
                    text-transform: uppercase;
                    margin-top: 1.2rem;
                    opacity: 0;
                    animation: fadeUp 0.5s ease 1s forwards;
                }

                .progress-system { width: clamp(260px, 35vw, 480px); margin-top: 3rem; opacity: 0; animation: fadeUp 0.5s ease 1.1s forwards; }
                .progress-header { display: flex; justify-content: space-between; margin-bottom: 0.6rem; font-family: 'DM Mono', monospace; font-size: 0.55rem; letter-spacing: 0.2em; text-transform: uppercase; }
                .progress-header .ph-label { color: var(--steel); }
                .progress-header .ph-pct { color: var(--red); font-weight: 500; }

                .bar-outer { width: 100%; height: 3px; background: var(--offwhite); border: 1px solid var(--platinum); position: relative; overflow: hidden; }
                .bar-inner { position: absolute; inset: 0; width: 0%; background: linear-gradient(90deg, var(--red) 0%, var(--red-light) 100%); transition: width 0.08s linear; box-shadow: 2px 0 12px rgba(200,16,46,0.5); }
                .bar-sheen { position: absolute; top: 0; bottom: 0; width: 60px; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent); animation: sheen 1.2s ease-in-out infinite; pointer-events: none; }
                @keyframes sheen { 0% { left: -80px; } 100% { left: 100%; } }

                .sub-steps { display: flex; gap: 0.5rem; margin-top: 0.8rem; justify-content: flex-start; }
                .sub-step { flex: 1; height: 2px; background: var(--platinum); position: relative; overflow: hidden; border-radius: 1px; }
                .sub-step-fill { position: absolute; inset: 0; width: 0%; background: var(--red); transition: width 0.6s cubic-bezier(0.16,1,0.3,1); }
                .sub-step-fill.done { width: 100%; }

                .step-labels { display: flex; gap: 0.5rem; margin-top: 0.5rem; font-family: 'DM Mono', monospace; font-size: 0.48rem; letter-spacing: 0.15em; color: var(--platinum); text-transform: uppercase; }
                .step-labels span { flex: 1; text-align: center; }
                .step-labels span:first-child { text-align: left; }
                .step-labels span:last-child { text-align: right; }
                .step-labels span.active { color: var(--red); }
                .step-labels span.done { color: var(--steel); }

                .tach-rings { position: absolute; width: clamp(300px, 50vw, 600px); height: clamp(300px, 50vw, 600px); top: 50%; left: 50%; transform: translate(-50%, -50%); pointer-events: none; z-index: 1; opacity: 0; animation: fadeIn 0.8s ease 0.8s forwards; }
                @keyframes fadeIn { to { opacity: 1; } }
                .ring { position: absolute; border-radius: 50%; border: 1px solid transparent; }
                .ring-1 { inset: 0; border-color: rgba(200,16,46,0.07); animation: ringRotate 20s linear infinite; }
                .ring-2 { inset: 10%; border-color: rgba(42,39,36,0.06); animation: ringRotate 15s linear infinite reverse; }
                .ring-3 { inset: 20%; border-color: rgba(200,16,46,0.05); animation: ringRotate 25s linear infinite; }
                .ring-1::before { content: ''; position: absolute; top: 8px; left: 50%; transform: translateX(-50%); width: 2px; height: 12px; background: var(--red); opacity: 0.5; }
                .ring-2::after { content: ''; position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); width: 1px; height: 8px; background: var(--steel); opacity: 0.4; }
                @keyframes ringRotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

                .diag-line { position: absolute; height: 1px; background: linear-gradient(90deg, transparent, var(--red), transparent); opacity: 0; animation: diagReveal 0.8s ease-out forwards; transform-origin: center; pointer-events: none; }
                .diag-line-1 { width: 30vw; top: 28%; left: -5%; transform: rotate(-18deg); animation-delay: 0.6s; opacity: 0; }
                .diag-line-2 { width: 22vw; top: 72%; right: -3%; transform: rotate(-18deg); animation-delay: 0.8s; opacity: 0; }
                @keyframes diagReveal { from { opacity: 0; transform: rotate(-18deg) scaleX(0); } to { opacity: 0.4; transform: rotate(-18deg) scaleX(1); } }

                .meta-row { position: absolute; bottom: 36px; left: 0; right: 0; display: flex; justify-content: space-between; align-items: flex-end; padding: 0 40px; opacity: 0; animation: fadeUp 0.5s ease 1.2s forwards; }
                .meta-left, .meta-right { font-family: 'DM Mono', monospace; font-size: 0.5rem; letter-spacing: 0.2em; color: var(--platinum); text-transform: uppercase; line-height: 1.8; }
                .meta-right { text-align: right; }
                .meta-highlight { color: var(--steel); }

                .edge-stripe { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: linear-gradient(to bottom, transparent 0%, var(--red) 25%, var(--red) 75%, transparent 100%); opacity: 0; animation: stripeReveal 0.8s ease 0.4s forwards; }
                @keyframes stripeReveal { from { opacity: 0; transform: scaleY(0); } to { opacity: 0.7; transform: scaleY(1); } }
                .edge-stripe-r { left: auto; right: 0; animation-delay: 0.5s; }

                .car-silhouette { position: absolute; bottom: 80px; left: 50%; transform: translateX(-50%); width: clamp(400px, 60vw, 800px); opacity: 0; animation: carFade 1.2s ease 1s forwards; pointer-events: none; z-index: 1; }
                @keyframes carFade { from { opacity: 0; transform: translateX(-50%) translateY(10px); } to { opacity: 0.07; transform: translateX(-50%) translateY(0); } }

                @keyframes fadeDown { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
            `}} />

            <div className="bg-grid"></div>
            <div className="grain"></div>
            <div className="bg-radial"></div>

            <div className="edge-stripe"></div>
            <div className="edge-stripe edge-stripe-r"></div>

            <div className="corner corner-tl"></div>
            <div className="corner corner-tr"></div>
            <div className="corner corner-bl"></div>
            <div className="corner corner-br"></div>

            <div className="tach-rings">
                <div className="ring ring-1"></div>
                <div className="ring ring-2"></div>
                <div className="ring ring-3"></div>
            </div>

            <div className="diag-line diag-line-1"></div>
            <div className="diag-line diag-line-2"></div>

            <svg className="car-silhouette" viewBox="0 0 900 350" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M80 280 Q90 230 140 200 Q200 160 280 145 Q340 130 400 128 Q460 126 510 130 Q570 135 620 150 Q680 170 720 200 Q760 230 780 260 Q790 275 800 280 L80 280Z" fill="#2a2724" />
                <path d="M250 280 Q260 240 290 210 Q330 178 380 168 Q430 158 480 160 Q530 162 570 175 Q610 190 630 215 Q650 240 655 280Z" fill="#1a1714" />
                <circle cx="210" cy="294" r="48" fill="#2a2724" />
                <circle cx="210" cy="294" r="28" fill="#1a1714" />
                <circle cx="680" cy="294" r="48" fill="#2a2724" />
                <circle cx="680" cy="294" r="28" fill="#1a1714" />
            </svg>

            <div className="status-bar">
                <span className="status-dot"></span>
                <span className="hidden sm:inline">Porsche Immersive Studio</span>
                <span className="status-divider hidden sm:inline"></span>
                <span>{STEPS[stepIdx]?.label || 'Initialising'}</span>
                <span className="status-divider"></span>
                <span>{timeStr}</span>
            </div>

            <div className="splash-content w-full px-6">
                <div className="wordmark">PORSCHE<span>.</span>STUDIO</div>

                <div className="counter-wrap relative w-full flex justify-center">
                    <div className="counter-ghost absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">{pct}</div>
                    <div className="relative z-10 flex">
                        <div className="counter-main">{pct}</div>
                        <div className="counter-pct">%</div>
                    </div>
                </div>

                <div className="counter-label">Ignition Sequence Active</div>

                <div className="progress-system">
                    <div className="progress-header">
                        <span className="ph-label">{STEPS[stepIdx]?.label || 'Initialising'}</span>
                        <span className="ph-pct">{pct}%</span>
                    </div>
                    <div className="bar-outer">
                        <div className="bar-inner" style={{ width: `${pct}%` }}></div>
                        <div className="bar-sheen"></div>
                    </div>
                    <div className="sub-steps">
                        {[0, 1, 2, 3].map(i => (
                            <div key={i} className="sub-step">
                                <div
                                    className={`sub-step-fill ${i <= stepIdx ? 'done' : ''}`}
                                    style={{ transition: i === stepIdx ? 'width 1s cubic-bezier(0.16,1,0.3,1)' : '' }}
                                ></div>
                            </div>
                        ))}
                    </div>
                    <div className="step-labels">
                        <span className={stepIdx === 0 ? 'active' : stepIdx > 0 ? 'done' : ''}>Models</span>
                        <span className={stepIdx === 1 ? 'active' : stepIdx > 1 ? 'done' : ''}>Shaders</span>
                        <span className={stepIdx === 2 ? 'active' : stepIdx > 2 ? 'done' : ''}>Assets</span>
                        <span className={stepIdx === 3 ? 'active' : stepIdx > 3 ? 'done' : ''}>Ready</span>
                    </div>
                </div>
            </div>

            <div className="meta-row hidden md:flex">
                <div className="meta-left">
                    <div className="meta-highlight">GT3 RS · Taycan Turbo S · Cayenne GTS</div>
                    <div>2025 Model Year Configuration</div>
                </div>
                <div className="meta-right">
                    <div className="meta-highlight">Desktop Experience</div>
                    <div>WebGL · GLTF · Canvas</div>
                </div>
            </div>

            <audio ref={audioRef} src="/sound/2.mp3" preload="auto" />
        </motion.div>
    );
}
