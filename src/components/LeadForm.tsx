"use client";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import type { LeadData } from "@/lib/types";
import styles from "./LeadForm.module.css";

interface LeadFormProps {
    onSubmit: (data: LeadData) => void;
}

function formatWhatsApp(value: string): string {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function LeadForm({ onSubmit }: LeadFormProps) {
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<LeadData>();

    const handleWhatsAppChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatWhatsApp(e.target.value);
        setValue("whatsapp", formatted, { shouldValidate: true });
    };

    return (
        <motion.div
            className={styles.wrapper}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            {/* Header */}
            <div className={styles.header}>
                <div className={styles.iconWrapper}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h2 className={styles.title}>Seu diagnóstico está pronto.</h2>
                <p className={styles.subtitle}>
                    Preencha abaixo pra receber seu resultado personalizado com o plano de ação:
                </p>
            </div>

            {/* Form */}
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Name */}
                <div className={styles.fieldGroup}>
                    <label className={styles.label} htmlFor="lead-name">
                        Seu nome
                    </label>
                    <input
                        id="lead-name"
                        className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
                        placeholder="Como te chamam?"
                        type="text"
                        autoComplete="given-name"
                        {...register("name", {
                            required: "Informe seu nome",
                            minLength: { value: 2, message: "Nome muito curto" },
                        })}
                    />
                    {errors.name && (
                        <span className={styles.errorMsg}>{errors.name.message}</span>
                    )}
                </div>

                {/* Email */}
                <div className={styles.fieldGroup}>
                    <label className={styles.label} htmlFor="lead-email">
                        Seu melhor e-mail
                    </label>
                    <input
                        id="lead-email"
                        className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                        placeholder="email@exemplo.com"
                        type="email"
                        autoComplete="email"
                        {...register("email", {
                            required: "Informe seu e-mail",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "E-mail inválido",
                            },
                        })}
                    />
                    {errors.email && (
                        <span className={styles.errorMsg}>{errors.email.message}</span>
                    )}
                </div>

                {/* WhatsApp */}
                <div className={styles.fieldGroup}>
                    <label className={styles.label} htmlFor="lead-whatsapp">
                        WhatsApp
                    </label>
                    <input
                        id="lead-whatsapp"
                        className={`${styles.input} ${errors.whatsapp ? styles.inputError : ""}`}
                        placeholder="(11) 99999-9999"
                        type="tel"
                        autoComplete="tel"
                        inputMode="numeric"
                        {...register("whatsapp", {
                            required: "Informe seu WhatsApp",
                            minLength: { value: 14, message: "Número incompleto" },
                        })}
                        onChange={handleWhatsAppChange}
                    />
                    {errors.whatsapp && (
                        <span className={styles.errorMsg}>{errors.whatsapp.message}</span>
                    )}
                </div>

                {/* Submit */}
                <button
                    id="lead-submit-btn"
                    type="submit"
                    className={`btn btn-advance ${styles.submitBtn}`}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Processando..." : "Ver meu diagnóstico agora"}
                    {!isSubmitting && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    )}
                </button>

                <p className={styles.legal}>
                    🔒 Seus dados estão seguros. Sem spam.
                </p>
            </form>
        </motion.div>
    );
}
