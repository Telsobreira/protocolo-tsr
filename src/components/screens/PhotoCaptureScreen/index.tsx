"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import styles from "./PhotoCaptureScreen.module.css";

interface PhotoCaptureScreenProps {
    onCapture: (dataUrl: string) => void;
    onSkip: () => void;
}

export default function PhotoCaptureScreen({ onCapture, onSkip }: PhotoCaptureScreenProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [cameraReady, setCameraReady] = useState(false);
    const [cameraFailed, setCameraFailed] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);

    const stopCamera = useCallback(() => {
        streamRef.current?.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
    }, []);

    const startCamera = useCallback(async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "user", width: 640, height: 640 },
                audio: false,
            });
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                await videoRef.current.play();
                setCameraReady(true);
            }
        } catch {
            setCameraFailed(true);
        }
    }, []);

    useEffect(() => {
        startCamera();
        return () => stopCamera();
    }, [startCamera, stopCamera]);

    const takePhoto = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (!video || !canvas) return;
        canvas.width = 640;
        canvas.height = 640;
        const ctx = canvas.getContext("2d")!;
        ctx.translate(640, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, 640, 640);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        stopCamera();
        setPreview(dataUrl);
    };

    const handleConfirm = () => {
        if (preview) onCapture(preview);
    };

    const handleRetake = () => {
        setPreview(null);
        setCameraReady(false);
        startCamera();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => setPreview(ev.target?.result as string);
        reader.readAsDataURL(file);
    };

    if (preview) {
        return (
            <div className={styles.wrapper}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Ficou boa?</h2>
                    <p className={styles.subtitle}>Confirme ou tire outra foto.</p>
                </div>
                <div className={styles.circleContainer}>
                    <img src={preview} alt="Selfie" className={styles.previewImg} />
                </div>
                <div className={styles.actions}>
                    <button className={`btn btn-advance ${styles.primaryBtn}`} onClick={handleConfirm}>
                        Usar esta foto
                    </button>
                    <button className={styles.ghostBtn} onClick={handleRetake}>
                        Tirar outra
                    </button>
                </div>
                <canvas ref={canvasRef} className={styles.hiddenCanvas} />
            </div>
        );
    }

    return (
        <div className={styles.wrapper}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
            >
                <h2 className={styles.title}>Tire uma foto do seu rosto</h2>
                <p className={styles.subtitle}>Posicione seu rosto de frente, com boa iluminação.</p>
            </motion.div>

            <motion.div
                className={styles.circleContainer}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.35 }}
            >
                {cameraFailed ? (
                    <div className={styles.fallbackContent}>
                        <span className={styles.fallbackIcon}>📷</span>
                        <p className={styles.fallbackText}>Câmera não disponível</p>
                    </div>
                ) : (
                    <video
                        ref={videoRef}
                        className={styles.video}
                        playsInline
                        muted
                    />
                )}
            </motion.div>

            <canvas ref={canvasRef} className={styles.hiddenCanvas} />

            <motion.div
                className={styles.actions}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                {cameraFailed ? (
                    <>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className={styles.hiddenInput}
                            onChange={handleFileChange}
                            id="photo-file"
                        />
                        <label htmlFor="photo-file" className={`btn btn-advance ${styles.primaryBtn}`}>
                            📷 Escolher foto da galeria
                        </label>
                    </>
                ) : (
                    <button
                        className={`btn btn-advance ${styles.primaryBtn}`}
                        onClick={takePhoto}
                        disabled={!cameraReady}
                    >
                        📸 Tirar foto
                    </button>
                )}
                <button className={styles.ghostBtn} onClick={onSkip}>
                    Pular esta etapa
                </button>
            </motion.div>
        </div>
    );
}
