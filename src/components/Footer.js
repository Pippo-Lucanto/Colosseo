export default function Footer() {
    return (
        <footer className="bg-background text-white py-24 border-t border-white/5">
            <div className="max-w-[1400px] mx-auto px-8 md:px-16">
                <div className="flex flex-col md:flex-row justify-between items-start gap-16">

                    <div className="max-w-sm">
                        <h3 className="font-serif text-4xl font-black text-white mb-6 uppercase tracking-tighter">
                            Colosseo
                        </h3>
                        <p className="text-text-muted text-sm font-light leading-relaxed">
                            Dall'alba al cuore della notte. <br />
                            Un'esperienza sensoriale radicata nel cuore di Rende.
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-20">
                        <div className="space-y-4">
                            <span className="block text-primary text-[10px] tracking-[0.3em] font-bold uppercase mb-6">Navigation</span>
                            <div className="flex flex-col gap-4 text-sm font-medium">
                                <a href="#home" className="hover:text-primary transition-colors">Home</a>
                                <a href="#storia" className="hover:text-primary transition-colors">Identity</a>
                                <a href="#prodotti" className="hover:text-primary transition-colors">Moments</a>
                                <a href="#contatti" className="hover:text-primary transition-colors">Connect</a>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <span className="block text-primary text-[10px] tracking-[0.3em] font-bold uppercase mb-6">Social</span>
                            <div className="flex flex-col gap-4 text-sm font-medium">
                                <a href="https://www.facebook.com/bar.colosseo.rende" target="_blank" className="hover:text-primary transition-colors">Facebook</a>
                                <a href="#" className="hover:text-primary transition-colors">Instagram</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-[0.2em] font-bold text-white/20 uppercase">
                    <p>&copy; {new Date().getFullYear()} BAR COLOSSEO RENDE</p>
                    <p>DIGNIFIED ARTISAN EXPERIENCE</p>
                </div>
            </div>
        </footer>
    );
}
