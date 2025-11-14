import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from 'wouter';
import { 
  ArrowRight, BookOpen, Target, Trophy, Users, Zap, Globe, Clock,
  CheckCircle2, Star, Award, TrendingUp, Shield
} from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-4 py-20 lg:py-32 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Oxford Certification Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-6 py-3 mb-4">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold text-primary">
                100% Oxford 3000 Inspired
              </span>
              <Award className="w-5 h-5 text-primary" />
            </div>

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
                <Button size="lg" className="text-lg px-8 py-6 group shadow-lg hover:shadow-xl transition-shadow">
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

      {/* Oxford 3000 Certification Section */}
      <section className="py-16 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4">
              <Award className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
              Baseado no Oxford 3000 Oficial
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nosso currículo é baseado na lista oficial Oxford 3000 da Oxford University Press.
              Cada palavra foi cuidadosamente selecionada do vocabulário mais importante do inglês,
              verificado para garantir alinhamento com os padrões internacionais.
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-4">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                2,981 Palavras Base
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                1,072 Inflexões
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                3,360+ Frases Práticas
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Journey Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Sua Jornada de Aprendizado
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Progressão estruturada de iniciante a avançado em 16 semanas
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-6">
              {/* Week 1-4 */}
              <Card className="relative overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 pb-6 px-6">
                  <div className="text-sm font-semibold text-primary mb-2">Semanas 1-4</div>
                  <div className="text-2xl font-bold text-foreground mb-2">Básico</div>
                  <Badge variant="outline" className="mb-4">A1-A2</Badge>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Presente simples</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Vocabulário essencial</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Frases do dia a dia</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Week 5-8 */}
              <Card className="relative overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 pb-6 px-6">
                  <div className="text-sm font-semibold text-secondary mb-2">Semanas 5-8</div>
                  <div className="text-2xl font-bold text-foreground mb-2">Intermediário</div>
                  <Badge variant="outline" className="mb-4">A2-B1</Badge>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                      <span>Passado e futuro</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                      <span>Comparativos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                      <span>Conversação prática</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Week 9-12 */}
              <Card className="relative overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 pb-6 px-6">
                  <div className="text-sm font-semibold text-primary mb-2">Semanas 9-12</div>
                  <div className="text-2xl font-bold text-foreground mb-2">Avançado</div>
                  <Badge variant="outline" className="mb-4">B1-B2</Badge>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Tempos perfeitos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Voz passiva</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Expressões complexas</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Week 13-16 */}
              <Card className="relative overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 pb-6 px-6">
                  <div className="text-sm font-semibold text-secondary mb-2">Semanas 13-16</div>
                  <div className="text-2xl font-bold text-foreground mb-2">Fluência</div>
                  <Badge variant="outline" className="mb-4">B2</Badge>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                      <span>Phrasal verbs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                      <span>Condicionais</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                      <span>Domínio completo</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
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

      {/* Social Proof Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              O Que Nossos Alunos Dizem
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Junte-se a milhares de estudantes que já estão dominando o inglês
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Testimonial 1 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 pb-6 px-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "O método estruturado do Vocab112 me ajudou a aprender inglês de forma consistente. Em 8 semanas já vejo resultados!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold">M</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Maria Silva</div>
                    <div className="text-sm text-muted-foreground">Estudante</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 2 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 pb-6 px-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "Finalmente um curso que foca no que realmente importa - as palavras mais usadas do inglês. Recomendo!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                    <span className="text-secondary font-bold">J</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">João Santos</div>
                    <div className="text-sm text-muted-foreground">Profissional</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 3 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 pb-6 px-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "A progressão gramatical é perfeita. Cada lição constrói sobre a anterior. Muito bem estruturado!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold">A</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Ana Costa</div>
                    <div className="text-sm text-muted-foreground">Professora</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tudo que você precisa saber sobre o Vocab112
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                  O que é o Oxford 3000?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  O Oxford 3000 é uma lista das 3.000 palavras mais importantes do inglês, selecionadas pela Oxford University Press.
                  Estas palavras foram escolhidas por especialistas com base em frequência de uso e relevância para estudantes de inglês.
                  Dominar estas palavras permite que você compreenda aproximadamente 85% do inglês escrito e falado.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                  Quanto tempo leva para completar o curso?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  O curso é estruturado para ser completado em 16 semanas (112 dias), com uma lição por dia.
                  Cada lição leva aproximadamente 15-20 minutos. No entanto, você pode estudar no seu próprio ritmo -
                  mais rápido ou mais devagar conforme sua disponibilidade.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left">
                  É adequado para o meu nível?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Sim! O Vocab112 é projetado para estudantes de todos os níveis, do iniciante (A1) ao intermediário avançado (B2).
                  O curso começa com o básico e progride gradualmente através de estruturas gramaticais mais complexas.
                  Você pode começar do Dia 1 ou pular para uma lição que corresponda ao seu nível atual.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left">
                  Posso começar de qualquer lição?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Sim! Embora recomendemos seguir a progressão estruturada do Dia 1 ao Dia 112, você pode começar
                  de qualquer lição que corresponda ao seu nível atual. Cada lição mostra claramente o tópico gramatical
                  e as palavras que serão ensinadas.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left">
                  É realmente gratuito?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Sim! O Vocab112 é completamente gratuito para usar. Todas as 112 lições, quizzes, acompanhamento de progresso
                  e recursos estão disponíveis sem custo. Não há taxas ocultas ou assinaturas necessárias.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger className="text-left">
                  Em quais dispositivos funciona?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  O Vocab112 funciona em qualquer dispositivo com um navegador web moderno - computador, tablet ou smartphone.
                  O design é totalmente responsivo, então você pode estudar em casa no seu computador ou em movimento no seu telefone.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7">
                <AccordionTrigger className="text-left">
                  Como isso é diferente de outros aplicativos de vocabulário?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  O Vocab112 é único porque: (1) Usa apenas palavras verificadas do Oxford 3000 oficial, (2) Organiza
                  o aprendizado por progressão gramatical, não listas aleatórias, (3) Fornece 30+ frases práticas de exemplo
                  para cada lição, e (4) Oferece um caminho estruturado de 16 semanas do iniciante ao avançado.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Pronto para Começar sua Jornada?
            </h2>
            <p className="text-lg text-muted-foreground">
              Junte-se a milhares de estudantes que já estão dominando o inglês com Vocab112
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Sem cartão de crédito
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                100% Gratuito
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Comece de qualquer nível
              </Badge>
            </div>
            <Link href="/dashboard">
              <Button size="lg" className="text-lg px-10 py-6 group shadow-lg hover:shadow-xl transition-shadow">
                Começar Gratuitamente
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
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
