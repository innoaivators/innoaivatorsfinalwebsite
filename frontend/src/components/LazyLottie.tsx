import { useEffect, useRef, useState } from 'react';
import type { LottieRefCurrentProps } from 'lottie-react';

interface LazyLottieProps {
    animationPath: string;
    className?: string;
    style?: React.CSSProperties;
    loop?: boolean;
    autoplay?: boolean;
}

// Pre-import all animations as URLs using Vite's glob import
const animations = import.meta.glob('../assets/animations/*.json', { as: 'url', eager: true });

// Memory cache for animation data
const animationCache: Record<string, any> = {};

export function LazyLottie({
    animationPath,
    className = '',
    style = {},
    loop = true,
    autoplay = true,
    priority = false, // New priority prop
}: LazyLottieProps & { priority?: boolean }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const lottieRef = useRef<LottieRefCurrentProps | null>(null);
    const [isVisible, setIsVisible] = useState(priority); // Initialize as visible if priority is true
    const [inViewport, setInViewport] = useState(true);
    const [Lottie, setLottie] = useState<any>(null);
    const [animationData, setAnimationData] = useState<any>(null);

    // Intersection Observer to detect when component is in viewport (triggers load & pauses off-screen)
    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    setInViewport(entry.isIntersecting);
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                    }
                }
            },
            {
                rootMargin: '400px',
                threshold: 0.01,
            }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    // Pause Lottie playback when scrolled out of view to save CPU/SVG paint
    useEffect(() => {
        if (!lottieRef.current || !autoplay) return;
        if (inViewport) {
            lottieRef.current.play();
        } else {
            lottieRef.current.pause();
        }
    }, [inViewport, autoplay, animationData]);

    // Load Lottie library and animation data when visible
    useEffect(() => {
        if (!isVisible) return;

        const loadLottie = async () => {
            try {
                // Pre-calculate keys
                const sanitizedPath = animationPath.replace(/\.json$/, '');
                const key = `../assets/animations/${sanitizedPath}.json`;
                const assetUrl = animations[key];

                if (!assetUrl) {
                    console.error(`Animation not found: ${key}`);
                    return;
                }

                // Dynamically import Lottie library (if not already loaded)
                if (!Lottie) {
                    const LottieModule = await import('lottie-react');
                    setLottie(() => LottieModule.default);
                }

                // Check cache first
                if (animationCache[key]) {
                    setAnimationData(animationCache[key]);
                    return;
                }

                // Fetch animation data
                const response = await fetch(assetUrl as string);
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const data = await response.json();

                // Save to cache and state
                animationCache[key] = data;
                setAnimationData(data);
            } catch (error) {
                console.error('Failed to load Lottie animation:', error);
            }
        };

        loadLottie();
    }, [isVisible, animationPath, Lottie]);

    return (
        <div ref={containerRef} className={className} style={style}>
            {!isVisible || !Lottie || !animationData ? (
                // Loading skeleton
                <div className="w-full h-full bg-fg/5 animate-pulse rounded-lg flex items-center justify-center">
                    <div className="w-12 h-12 border-2 border-fg/15 border-t-accent rounded-full animate-spin" />
                </div>
            ) : (
                // Render Lottie animation
                <Lottie
                    lottieRef={lottieRef}
                    animationData={animationData}
                    loop={loop}
                    autoplay={autoplay && inViewport}
                    className={className}
                    style={style}
                />
            )}
        </div>
    );
}
