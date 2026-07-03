export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 md:p-24 max-w-4xl mx-auto">
      
       
      <section className="w-full text-center py-12">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
          Meryem Aydın
        </h1>
        <p className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto">
          Full-stack developer with a passion for creating innovative web applications. I specialize in building responsive and user-friendly interfaces, as well as developing robust backend systems.
        </p>
        
         
        <div className="mt-4">
          <button className="bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-semibold px-6 py-3 rounded-xl transition-all duration-200 active:scale-95 shadow-lg">
            🗓️ Schedule a meeting
          </button>
        </div>
      </section>

       
      
    </main>
  );
}