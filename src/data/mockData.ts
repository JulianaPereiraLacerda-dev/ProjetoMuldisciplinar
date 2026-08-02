export const currentUser = {
  name: "Juliana Pereira",
  email: "teste@sige.com",
  role: "student" as "student" | "teacher" | "coordinator",
  turma: "3º Ano A",
  curso: "Ensino Médio",
  avatar: "LF",
  avatarColor: "#023E8A",
}

export const disciplines = [
  { id: 1, name: "Matemática", color: "#023E8A", teacher: "Prof. Gileno" },
  { id: 2, name: "Português", color: "#0077B6", teacher: "Prof. Lourdinha" },
  { id: 3, name: "Física", color: "#C77DFF", teacher: "Prof. Roberto Silva" },
  { id: 4, name: "Química", color: "#F59E0B", teacher: "Profa. Mariana Costa" },
  { id: 5, name: "História", color: "#22C55E", teacher: "Prof. João Oliveira" },
  { id: 6, name: "Biologia", color: "#EF4444", teacher: "Profa. Fernanda Rocha" },
  { id: 7, name: "Inglês", color: "#8B5CF6", teacher: "Prof. Diego Martins" },
]

export interface Activity {
  id: number
  title: string
  discipline: string
  disciplineColor: string
  type: "prova" | "trabalho" | "atividade" | "evento"
  date: string
  time?: string
  description: string
  status: "pendente" | "entregue" | "atrasado"
  weight?: number
}

export const activities: Activity[] = [
  { id: 1, title: "Prova de Cálculo Diferencial", discipline: "Matemática", disciplineColor: "#023E8A", type: "prova", date: "2026-08-05", time: "08:00", description: "Conteúdo: limites, derivadas e integrais. Trazer calculadora científica.", status: "pendente", weight: 8 },
  { id: 2, title: "Redação — Dissertação Argumentativa", discipline: "Português", disciplineColor: "#0077B6", type: "trabalho", date: "2026-08-07", time: "14:00", description: "Tema: Impactos das redes sociais na sociedade contemporânea. Mínimo 30 linhas.", status: "pendente", weight: 6 },
  { id: 3, title: "Lista de Exercícios — Termodinâmica", discipline: "Física", disciplineColor: "#C77DFF", type: "atividade", date: "2026-08-08", time: "10:00", description: "Exercícios de 1 a 20 do livro didático. Mostrar desenvolvimento completo.", status: "pendente", weight: 4 },
  { id: 4, title: "Prova de Reações Orgânicas", discipline: "Química", disciplineColor: "#F59E0B", type: "prova", date: "2026-08-12", time: "08:00", description: "Capítulos 7, 8 e 9. Tabela periódica fornecida.", status: "pendente", weight: 8 },
  { id: 5, title: "Seminário — Primeira Guerra Mundial", discipline: "História", disciplineColor: "#22C55E", type: "trabalho", date: "2026-08-14", time: "13:00", description: "Apresentação em grupo de 5 integrantes. 15 minutos por grupo.", status: "pendente", weight: 7 },
  { id: 6, title: "Prova de Genética", discipline: "Biologia", disciplineColor: "#EF4444", type: "prova", date: "2026-08-18", time: "08:00", description: "Leis de Mendel, herança ligada ao sexo e mutações.", status: "pendente", weight: 8 },
  { id: 7, title: "Reading Comprehension Test", discipline: "Inglês", disciplineColor: "#8B5CF6", type: "prova", date: "2026-08-20", time: "10:00", description: "Textos de nível B2 com questões de interpretação e gramática avançada.", status: "pendente", weight: 7 },
  { id: 8, title: "Atividade de Revisão — Funções", discipline: "Matemática", disciplineColor: "#023E8A", type: "atividade", date: "2026-07-28", time: "08:00", description: "Exercícios de revisão para a prova.", status: "entregue", weight: 3 },
  { id: 9, title: "Análise Literária — Dom Casmurro", discipline: "Português", disciplineColor: "#0077B6", type: "trabalho", date: "2026-07-25", time: "14:00", description: "Análise comparativa dos personagens principais.", status: "entregue", weight: 5 },
  { id: 10, title: "Relatório de Laboratório", discipline: "Química", disciplineColor: "#F59E0B", type: "trabalho", date: "2026-07-22", time: "10:00", description: "Relatório da prática de eletroquímica.", status: "atrasado", weight: 4 },
]

export const grades = [
  { discipline: "Matemática", b1: 8.5, b2: 7.0, b3: 9.0, b4: null, color: "#023E8A" },
  { discipline: "Português", b1: 9.0, b2: 8.5, b3: 7.5, b4: null, color: "#0077B6" },
  { discipline: "Física", b1: 7.0, b2: 6.5, b3: 8.0, b4: null, color: "#C77DFF" },
  { discipline: "Química", b1: 6.0, b2: 7.5, b3: 6.5, b4: null, color: "#F59E0B" },
  { discipline: "História", b1: 8.0, b2: 9.0, b3: 8.5, b4: null, color: "#22C55E" },
  { discipline: "Biologia", b1: 7.5, b2: 8.0, b3: 7.0, b4: null, color: "#EF4444" },
  { discipline: "Inglês", b1: 9.5, b2: 9.0, b3: 9.5, b4: null, color: "#8B5CF6" },
]

export const weeklyLoad = [
  { day: "Seg", hours: 6 },
  { day: "Ter", hours: 4 },
  { day: "Qua", hours: 7 },
  { day: "Qui", hours: 5 },
  { day: "Sex", hours: 3 },
  { day: "Sáb", hours: 2 },
]

export const performanceData = [
  { month: "Mar", avg: 7.2 },
  { month: "Abr", avg: 7.8 },
  { month: "Mai", avg: 8.1 },
  { month: "Jun", avg: 7.5 },
  { month: "Jul", avg: 8.4 },
  { month: "Ago", avg: 8.7 },
]

export const moodHistory = [
  { day: "Seg", mood: 4, label: "Feliz" },
  { day: "Ter", mood: 3, label: "Bem" },
  { day: "Qua", mood: 2, label: "Neutro" },
  { day: "Qui", mood: 1, label: "Triste" },
  { day: "Sex", mood: 3, label: "Bem" },
  { day: "Sáb", mood: 4, label: "Feliz" },
  { day: "Dom", mood: 5, label: "Ansioso" },
]

export const notifications = [
  { id: 1, title: "Prova de Matemática amanhã!", message: "Não esqueça: prova de Cálculo Diferencial às 08h. Boa sorte!", type: "alert", time: "há 2h", read: false, icon: "📚" },
  { id: 2, title: "Nota lançada — Português", message: "Sua nota na Análise Literária foi lançada: 9.0. Parabéns!", type: "success", time: "há 4h", read: false, icon: "✅" },
  { id: 3, title: "Trabalho em atraso", message: "O Relatório de Laboratório de Química está em atraso. Entre em contato com o professor.", type: "error", time: "há 1d", read: false, icon: "⚠️" },
  { id: 4, title: "Novo aviso da Coordenação", message: "Reunião de pais e mestres marcada para 15/08 às 19h. Todos os alunos devem informar os responsáveis.", type: "info", time: "há 1d", read: true, icon: "📢" },
  { id: 5, title: "Material disponível", message: "Prof. Gileno disponibilizou nova lista de exercícios em Matemática.", type: "info", time: "há 2d", read: true, icon: "📄" },
  { id: 6, title: "Check-in emocional pendente", message: "Você ainda não fez seu check-in de hoje. Como está se sentindo?", type: "info", time: "há 3h", read: false, icon: "💙" },
]

export const chatChannels = [
  { id: 1, name: "Professores", icon: "👨‍🏫", unread: 2 },
  { id: 2, name: "Coordenação", icon: "🏫", unread: 1 },
  { id: 3, name: "3º Ano A — Turma", icon: "👥", unread: 5 },
  { id: 4, name: "Avisos Gerais", icon: "📢", unread: 0 },
  { id: 5, name: "Matemática", icon: "📐", unread: 0 },
  { id: 6, name: "Português", icon: "📖", unread: 3 },
]

export const chatMessages: Record<number, Array<{id: number; sender: string; avatar: string; content: string; time: string; isMine: boolean; type?: string}>> = {
  1: [
    { id: 1, sender: "Prof. Gileno", avatar: "CM", content: "Bom dia, turma! A lista de exercícios de Termodinâmica está disponível no portal.", time: "08:30", isMine: false },
    { id: 2, sender: "Prof. Gileno", avatar: "CM", content: "Lembrem que a prova é dia 05/08. Estudem os capítulos 12 a 15.", time: "08:31", isMine: false },
    { id: 3, sender: "Juliana Pereira", avatar: "LF", content: "Bom dia, professor! A prova vai ter questões de múltipla escolha também?", time: "08:45", isMine: true },
    { id: 4, sender: "Prof. Gileno", avatar: "CM", content: "Sim, Juliana! 5 questões de múltipla escolha e 3 discursivas.", time: "08:50", isMine: false },
    { id: 5, sender: "Juliana Pereira", avatar: "LF", content: "Entendido! Obrigado 👍", time: "08:52", isMine: true },
  ],
  2: [
    { id: 1, sender: "Mirian", avatar: "PA", content: "Informamos que a reunião pedagógica será realizada na próxima segunda-feira.", time: "10:00", isMine: false },
    { id: 2, sender: "Mirian", avatar: "PA", content: "Todos os professores devem apresentar o planejamento do 4º bimestre.", time: "10:01", isMine: false },
    { id: 3, sender: "Juliana Pereira", avatar: "LF", content: "Coordenadora, posso solicitar revisão da nota de Química?", time: "14:20", isMine: true },
    { id: 4, sender: "Mirian", avatar: "PA", content: "Claro, Juliana! Preencha o formulário de revisão no portal e encaminhe para o setor acadêmico.", time: "14:35", isMine: false },
  ],
  3: [
    { id: 1, sender: "Julia Adriely", avatar: "AB", content: "Gente, alguém fez a lista de Física já? Tô com dificuldade na questão 15 😅", time: "19:00", isMine: false },
    { id: 2, sender: "Lailon Santos", avatar: "PH", content: "Sim! Usa a equação de Clausius-Clapeyron. A variação de entalpia é chave.", time: "19:05", isMine: false },
    { id: 3, sender: "Juliana Pereira", avatar: "LF", content: "Concordo com o Lailon. Olha também o exemplo do livro na pág. 287.", time: "19:10", isMine: true },
    { id: 4, sender: "Julia Adriely", avatar: "AB", content: "Valeu, Juliana! Consegui resolver 🎉", time: "19:25", isMine: false },
    { id: 5, sender: "Yasmin Pereira", avatar: "MS", content: "Alguém lembra como fazer o slide da professora Debora?", time: "20:00", isMine: false },
    { id: 6, sender: "Juliana Pereira", avatar: "LF", content: "Sim! A prô pediu slides no Canva ou PowerPoint, mínimo 10 slides.", time: "20:03", isMine: true },
  ],
  4: [
    { id: 1, sender: "Escola SIGE", avatar: "SG", content: "📌 AVISO: Feriado municipal no dia 09/08 (sexta-feira). Não haverá aulas.", time: "09:00", isMine: false },
    { id: 2, sender: "Escola SIGE", avatar: "SG", content: "📌 Lembrete: Prazo de rematrícula encerra dia 30/08. Acesse o portal.", time: "11:00", isMine: false },
  ],
  5: [
    { id: 1, sender: "Prof. Gileno", avatar: "CM", content: "Nova lista de exercícios postada! Capítulos 12-15.", time: "08:00", isMine: false },
    { id: 2, sender: "Juliana Pereira", avatar: "LF", content: "Obrigado professor!", time: "08:30", isMine: true },
  ],
  6: [
    { id: 1, sender: "Prof. Lourdinha", avatar: "AL", content: "A redação deve ser entregue impresso. 📄", time: "11:00", isMine: false },
    { id: 2, sender: "Juliana Pereira", avatar: "LF", content: "Profa., pode ser em fonte 12 Arial?", time: "11:10", isMine: true },
    { id: 3, sender: "Prof. Lourdinha", avatar: "AL", content: "Sim! Times New Roman ou Arial, tamanho 12, espaçamento 1.5.", time: "11:15", isMine: false },
  ],
}

export const students = [
  { id: 1, name: "Juliana Pereira", turma: "3º A", avg: 8.4, attendance: 92, status: "ok" },
  { id: 2, name: "Julia Adriely Santos", turma: "3º A", avg: 9.1, attendance: 97, status: "ok" },
  { id: 3, name: "Lailon Santos Lima", turma: "3º A", avg: 7.2, attendance: 85, status: "warning" },
  { id: 4, name: "Mariana Costa", turma: "3º A", avg: 6.8, attendance: 78, status: "alert" },
  { id: 5, name: "Rafael Souza", turma: "3º B", avg: 8.9, attendance: 94, status: "ok" },
  { id: 6, name: "Juliana Alves", turma: "3º B", avg: 7.5, attendance: 88, status: "ok" },
  { id: 7, name: "Gabriel Martins", turma: "2º A", avg: 5.9, attendance: 72, status: "alert" },
  { id: 8, name: "Camila Rodrigues", turma: "2º A", avg: 8.2, attendance: 91, status: "ok" },
]

export const coordinatorStats = {
  totalStudents: 342,
  totalTeachers: 24,
  totalClasses: 12,
  avgAttendance: 88.5,
  avgGrade: 7.8,
  emotionalAlerts: 8,
  pendingGrades: 15,
  upcomingEvents: 6,
}

export const wellbeingData = [
  { label: "Feliz", count: 142, pct: 41, color: "#22C55E", emoji: "😀" },
  { label: "Bem", count: 98, pct: 29, color: "#0077B6", emoji: "🙂" },
  { label: "Neutro", count: 67, pct: 20, color: "#64748B", emoji: "😐" },
  { label: "Triste", count: 23, pct: 7, color: "#F59E0B", emoji: "😔" },
  { label: "Ansioso", count: 12, pct: 3, color: "#EF4444", emoji: "😣" },
]
