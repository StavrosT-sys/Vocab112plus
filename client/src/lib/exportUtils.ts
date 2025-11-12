import { Lesson } from '@/types/lesson';

interface ProgressData {
  currentDay: number;
  completedLessons: number[];
  totalWordsLearned: number;
  streak: number;
}

export const generateProgressReport = (progress: ProgressData, lessons: Lesson[]) => {
  const completionRate = ((progress.completedLessons.length / 112) * 100).toFixed(1);
  const currentWeek = Math.ceil(progress.currentDay / 7);

  // Calculate progress by week (1-16)
  const weeklyStats: Array<{
    week: number;
    totalLessons: number;
    completedLessons: number;
    totalWords: number;
    learnedWords: number;
  }> = [];
  
  const weekNumbers = Array.from(new Set(lessons.map(l => l.week))).sort((a, b) => a - b);
  
  weekNumbers.forEach((weekNum) => {
    const weekLessons = lessons.filter(l => l.week === weekNum);
    const completed = weekLessons.filter(l => progress.completedLessons.includes(l.id));
    const totalWords = weekLessons.reduce((sum, l) => sum + l.new_words_count, 0);
    const learnedWords = completed.reduce((sum, l) => sum + l.new_words_count, 0);

    weeklyStats.push({
      week: weekNum,
      totalLessons: weekLessons.length,
      completedLessons: completed.length,
      totalWords,
      learnedWords,
    });
  });

  const reportContent = `
# VOCAB112 - RELATÓRIO DE PROGRESSO
## 112 dias para a fluência em inglês

---

### RESUMO GERAL

**Data do Relatório:** ${new Date().toLocaleDateString('pt-BR')}

**Progresso Geral:** ${completionRate}%
- Dia Atual: ${progress.currentDay} de 112
- Lições Completadas: ${progress.completedLessons.length} de 112
- Palavras Aprendidas: ${progress.totalWordsLearned} de 4,025
- Sequência Atual: ${progress.streak} dias consecutivos

**Semana Atual:** ${currentWeek} de 16

---

### PROGRESSO SEMANAL

${weeklyStats.map(week => `
**Semana ${week.week}**
- Lições: ${week.completedLessons}/${week.totalLessons} completadas
- Palavras: ${week.learnedWords}/${week.totalWords} aprendidas
- Taxa de Conclusão: ${week.totalLessons > 0 ? ((week.completedLessons / week.totalLessons) * 100).toFixed(0) : 0}%
`).join('\n')}

---

### CONQUISTAS

${progress.completedLessons.length >= 1 ? '✅ Primeira Lição Completada' : '⬜ Primeira Lição'}
${progress.completedLessons.length >= 7 ? '✅ Primeira Semana Completa' : '⬜ Primeira Semana'}
${progress.totalWordsLearned >= 500 ? '✅ 500 Palavras Aprendidas' : '⬜ 500 Palavras'}
${progress.completedLessons.length >= 28 ? '✅ Primeiro Mês Completo' : '⬜ Primeiro Mês'}
${progress.totalWordsLearned >= 1000 ? '✅ 1000 Palavras Aprendidas' : '⬜ 1000 Palavras'}
${progress.completedLessons.length >= 56 ? '✅ Metade do Curso' : '⬜ Metade do Curso'}
${progress.totalWordsLearned >= 2000 ? '✅ 2000 Palavras Aprendidas' : '⬜ 2000 Palavras'}
${progress.completedLessons.length >= 112 ? '✅ Curso Completo! 🎓' : '⬜ Curso Completo'}

---

**Continue aprendendo!** 🚀

Vocab112 - Sua jornada para a fluência em inglês
`;

  return reportContent;
};

export const generateCertificate = (progress: ProgressData) => {
  const completionDate = new Date().toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const certificate = `
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║                    CERTIFICADO DE CONCLUSÃO                  ║
║                                                              ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║
║                          VOCAB112                            ║
║              112 dias para a fluência em inglês              ║
║                                                              ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║
║  Certificamos que o aluno completou com sucesso:            ║
║                                                              ║
║  📚 ${progress.completedLessons.length} lições de 112 (${((progress.completedLessons.length/112)*100).toFixed(0)}%)                              ║
║  📖 ${progress.totalWordsLearned} palavras aprendidas                                ║
║  🔥 ${progress.streak} dias de sequência de estudos                       ║
║                                                              ║
║  Data de Conclusão: ${completionDate.padEnd(35)}║
║                                                              ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║
║            Parabéns pela dedicação e conquista! 🎉           ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
`;

  return certificate;
};

export const downloadAsTextFile = (content: string, filename: string) => {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const printContent = (content: string) => {
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Vocab112 - Relatório</title>
          <meta charset="utf-8">
          <style>
            body {
              font-family: 'Courier New', monospace;
              padding: 40px;
              max-width: 800px;
              margin: 0 auto;
              line-height: 1.6;
            }
            h1, h2, h3 {
              color: #2563eb;
            }
            pre {
              white-space: pre-wrap;
              word-wrap: break-word;
            }
            @media print {
              body {
                padding: 20px;
              }
            }
          </style>
        </head>
        <body>
          <pre>${content}</pre>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  }
};
