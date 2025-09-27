import { RainEffect } from "@/components/rain-effect"

export default function LoveLetter() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-red-50">
      <RainEffect />

      <div className="absolute inset-0 bg-gradient-to-br from-rose-100/80 via-pink-100/60 to-red-100/70 z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-rose-200/20 via-transparent to-pink-200/20 z-10" />

      <main className="relative z-20 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-rose-200/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-100/30 via-transparent to-pink-100/30 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-red-50/20 via-transparent to-rose-50/20 pointer-events-none" />

            {/* Header */}
            <div className="text-center mb-10 relative z-10">
              <h1 className="text-4xl md:text-5xl font-serif text-rose-600 romantic-glow mb-4 text-balance">
                Para Mi Amor
              </h1>
              <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto opacity-60" />
              <div className="flex justify-center mt-4 space-x-4">
                <span className="text-rose-400/60 text-sm floating-heart">♥</span>
                <span className="text-rose-500/80 text-lg floating-heart" style={{ animationDelay: "1s" }}>
                  ♥
                </span>
                <span className="text-rose-400/60 text-sm floating-heart" style={{ animationDelay: "2s" }}>
                  ♥
                </span>
              </div>
            </div>

            <div className="space-y-6 text-gray-700 leading-relaxed relative z-10">
              <p className="text-xl md:text-2xl text-balance font-light">
                <span className="text-rose-600 font-medium romantic-glow">Amor mío,</span>
              </p>

              <p className="text-lg md:text-xl text-balance">
                Quiero recordarte algo que nunca me canso de decirte:{" "}
                <span className="text-rose-600 font-medium">te amo mucho</span>. Eres la razón por la que sonrío cada
                día y la persona más especial en mi vida.
              </p>

              <p className="text-base md:text-lg">
                Me alegra saber de tus logros, de tus alegrías, de todo lo que vives…{" "}
                <span className="text-rose-600 font-medium">felicidades, mi amor</span>, porque cada paso que das me
                llena de orgullo.
              </p>

              <p className="text-base md:text-lg">
                Aunque a veces esté ocupado, comiendo o con las manos sucias, siempre estoy pensando en ti. En cada
                momento, en cada detalle, <span className="text-rose-600 font-medium">mi corazón late solo por ti</span>
                .
              </p>

              <p className="text-base md:text-lg">
                Quiero que sepas que para mí eres única,{" "}
                <span className="text-rose-600 font-medium">mi niña bonita, mi vida, mi amor lindo</span>. No importa lo
                que pase, siempre estaré aquí para ti, apoyándote, animándote y amándote más de lo que imaginas.
              </p>

              <p className="text-base md:text-lg">
                Descansa, mi amor, sueña bonito y nunca olvides que{" "}
                <span className="text-rose-600 font-medium">te amo con todo mi corazón</span>.
              </p>

              <p className="text-lg md:text-xl text-balance italic text-rose-500/80">Con todo mi cariño,</p>
            </div>

            <div className="mt-12 text-center relative z-10">
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-400/60 to-transparent mx-auto mb-6" />
              <p className="text-xl md:text-2xl font-serif text-rose-600 romantic-glow text-balance mb-2">
                Tu amor que nunca deja de pensar en ti
              </p>
              <div className="text-2xl text-rose-500/80 mb-6">💕</div>

              <div className="flex justify-center space-x-8">
                <div className="w-10 h-10 rounded-full bg-rose-100/60 flex items-center justify-center floating-heart border border-rose-200/50">
                  <span className="text-rose-500 text-xl">♥</span>
                </div>
                <div
                  className="w-8 h-8 rounded-full bg-pink-100/60 flex items-center justify-center floating-heart border border-pink-200/50"
                  style={{ animationDelay: "1.5s" }}
                >
                  <span className="text-pink-500 text-lg">♥</span>
                </div>
                <div
                  className="w-10 h-10 rounded-full bg-red-100/60 flex items-center justify-center floating-heart border border-red-200/50"
                  style={{ animationDelay: "3s" }}
                >
                  <span className="text-red-500 text-xl">♥</span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -top-8 -right-8 text-rose-400/40 floating-heart">
            <span className="text-3xl">♥</span>
          </div>
          <div className="absolute -bottom-8 -left-8 text-pink-400/40 floating-heart" style={{ animationDelay: "2s" }}>
            <span className="text-2xl">♥</span>
          </div>
          <div className="absolute top-1/4 -left-12 text-red-400/30 floating-heart" style={{ animationDelay: "4s" }}>
            <span className="text-xl">♥</span>
          </div>
          <div
            className="absolute bottom-1/3 -right-12 text-rose-400/30 floating-heart"
            style={{ animationDelay: "1s" }}
          >
            <span className="text-xl">♥</span>
          </div>
          <div className="absolute top-1/2 -left-16 text-pink-300/40 floating-heart" style={{ animationDelay: "5s" }}>
            <span className="text-lg">♥</span>
          </div>
          <div className="absolute top-3/4 -right-16 text-red-300/40 floating-heart" style={{ animationDelay: "2.5s" }}>
            <span className="text-lg">♥</span>
          </div>
        </div>
      </main>
    </div>
  )
}
