import { useEffect, useState } from 'react';
import type { FormEvent } from 'react'
import { subscribeNewsletter } from '../services/newsletterService';
import { isValidEmail } from '../utils/validators';
import { SuccessModal } from './SuccessModal';
import type { WidgetConfig } from '../types/widget';

export function NewsletterForm({ apiUrl, source }: WidgetConfig) {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(true);

    useEffect(() => {
        if (!error) return;

        const timer = setTimeout(() => {
            setError('');
        }, 3000);

        return () => clearTimeout(timer);
    }, [error]);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError('');

        if (!isValidEmail(email)) {
            setError('Por favor, ingresa un correo electrónico válido.');
            return;
        }

        try {
            setLoading(true);
            await subscribeNewsletter(email, source, apiUrl);
            setSuccess(true);
            setEmail('');
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('Ocurrió un error desconocido. Por favor, intenta nuevamente.');
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
        <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
            <form onSubmit={handleSubmit} className="w-full max-w-2xl rounded-3xl bg-white p-10 shadow-2xl">
                <div className="mb-8 text-center">
                    <h1 className="mb-3 text-4xl font-bold text-slate-800">Suscríbete</h1>
                    <p className="text-lg text-gray-500">Recibe promociones, novedades y contenido exclusivo.</p>
                </div>
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-2"> 
                    <strong className="font-bold">{error}</strong></div>
                )}
                <div className="flex flex-col gap-4 sm:flex-row">
                    <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Ingresa tu correo" className="flex-1 rounded-xl border border-gray-300 bg-gray-50 p-5 text-lg outline-none transition focus:border-blue-500 focus:bg-white"/>
                    <button disabled={loading} className="rounded-xl bg-blue-500 px-8 py-5 text-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50">
                        {loading ? 'Enviando...' : 'Suscribirme'}
                    </button>
                </div>
                <label className="flex items-top cursor-pointer mt-4 text-center">
                    <input type="checkbox" className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                    <span className="text-gray-700">Al suscribirte, aceptas recibir información sobre nuestros productos y ofertas especiales, podrás anular tu suscripción en cualquier momento.</span>
                </label>
            </form>
        </div>
        <SuccessModal open={success} onClose={() => setSuccess(false)}/>
        </>
    )
}
