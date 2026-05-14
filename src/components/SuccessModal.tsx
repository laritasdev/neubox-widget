interface SuccessModalProps {
    open: boolean;
    onClose: () => void;
}

export function SuccessModal({ open, onClose }: SuccessModalProps) {
    if (!open) return null;
    
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden">
                <div className="bg-slate-800 px-6 py-4 text-center">
                    <h2 className="text-2xl font-bold text-white">¡Gracias por suscribirte!</h2>
                </div>

                <img src="https://neubox.com/images/neubox/disscount-news.png" alt="Disscount newsletter" className="mx-auto my-4" width={70} height={70}/>

                <p className="mb-4 mt-4 text-lg text-gray-700 text-center">
                    Te damos la bienvenida a nuestra comunidad. 
                    <br /> Como agradecimiento, disfruta de un <strong>15%</strong> al contratar nuestros 
                    <br /><strong>Planes Hosting</strong> y <strong>Reseller</strong>
                </p>
                <p className="mb-6 text-center font-bold">¡Usa el código a continuación y aprovéchalo ya!</p>

                <div className="text-center mb-4 rounded-lg border-2 border-dashed border-gray-300 px-8 py-4 mx-8">
                    <span className="text-2xl font-bold tracking-widest text-blue-600">WELCOME15</span>
                    <button className="rounded-lg bg-yellow-500 mx-4 px-8 py-2 font-semibold text-white transition hover:opacity-90">
                        Copiar
                    </button>
                </div>

                <div className="flex justify-center mb-4">
                    <button onClick={onClose} className="rounded-lg bg-blue-500 px-8 py-3 font-semibold text-white transition hover:opacity-90">
                        Aceptar
                    </button>
                </div>

                <div className="rounded-lg bg-gray-100 px-6 py-4 text-start">
                    <p className="text-xs text-gray-700">*El código de descuento es válido al contratar Planes Hosting: cPanel, DirectAdmin y Planes Reseller por 1 año.</p>
                    <p className="text-xs text-gray-700">*El código es válido por un periodo de 30 días.</p>
                </div>               
            </div>
        </div>
    )
}