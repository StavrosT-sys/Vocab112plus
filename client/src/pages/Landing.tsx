import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'wouter';
import { ArrowRight, BookOpen, Target, Trophy, Users, Zap, Globe, Clock } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-4 py-20 lg:py-32 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Logo/Brand */}
            <div className="inline-block">
              <h1 className="text-6xl lg:text-8xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient">
                Vocab112
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground mt-2 font-medium">
                Aprenda com o Oxford 3000
              </p>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground leading-tight">
              Domine o Inglês com um Método
              <br />
              <span className="text-primary">Comprovado e Estruturado</span>
            </h2>

            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
              Aprenda 3.000 palavras essenciais do Oxford através de 112 lições organizadas por progressão gramatical.
              Do básico ao avançado em 16 semanas.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link href="/dashboard">
                <Button size="lg" className="text-lg px-8 py-6 group">
                  Começar Agora
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/lessons">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  Ver Lições
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-8">
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary">112</div>
                <div className="text-sm text-muted-foreground">Lições</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary">3,000</div>
                <div className="text-sm text-muted-foreground">Palavras</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary">16</div>
                <div className="text-sm text-muted-foreground">Semanas</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Como Funciona
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Um método simples e eficaz em 3 passos
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Step 1 */}
            <Card className="relative overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-bl-full" />
              <CardContent className="pt-8 pb-6 px-6">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-primary/20 mb-2">01</div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Escolha sua Lição
                </h3>
                <p className="text-muted-foreground">
                  112 lições organizadas por progressão gramatical em 16 semanas, do iniciante ao avançado.
                </p>
              </CardContent>
            </Card>

            {/* Step 2 */}
            <Card className="relative overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/10 rounded-bl-full" />
              <CardContent className="pt-8 pb-6 px-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Target className="w-8 h-8 text-secondary" />
                </div>
                <div className="text-4xl font-bold text-secondary/20 mb-2">02</div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Pratique Diariamente
                </h3>
                <p className="text-muted-foreground">
                  Aprenda 25-35 frases práticas por dia. Teste seu conhecimento com quizzes interativos.
                </p>
              </CardContent>
            </Card>

            {/* Step 3 */}
            <Card className="relative overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-bl-full" />
              <CardContent className="pt-8 pb-6 px-6">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Trophy className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-primary/20 mb-2">03</div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Acompanhe seu Progresso
                </h3>
                <p className="text-muted-foreground">
                  Ganhe badges, mantenha sequências e compartilhe suas conquistas com amigos.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Por Que Vocab112?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tudo que você precisa para dominar o inglês
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="text-center p-6">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Método Rápido</h3>
              <p className="text-sm text-muted-foreground">
                Resultados visíveis em semanas, não anos
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Oxford 3000</h3>
              <p className="text-sm text-muted-foreground">
                Baseado nas palavras mais importantes do inglês
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Compartilhe</h3>
              <p className="text-sm text-muted-foreground">
                Compartilhe conquistas nas redes sociais
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Seu Ritmo</h3>
              <p className="text-sm text-muted-foreground">
                Estude quando e onde quiser
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Pronto para Começar sua Jornada?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Junte-se a milhares de estudantes que já estão dominando o inglês com Vocab112
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="text-lg px-10 py-6 group">
              Começar Gratuitamente
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 Vocab112. Todos os direitos reservados.</p>
        </div>
      </footer>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        .bg-grid-pattern {
          background-image: 
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>
    </div>
  );
}
