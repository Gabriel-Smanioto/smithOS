
// FIX: Populate constants file with necessary data for the components.
import { User, Shortcut, CalendarEvent, PotentialUser, Book, LibraryLoan, LibraryReservation, Notification } from './types';

// Data for new registration flow
export const potentialUsers: PotentialUser[] = [];

export const GUEST_USER: User = {
    id: 0,
    name: 'Terminal de Acesso',
    nickname: 'Visitante',
    registrationNumber: 'GUEST',
    profileImageUrl: 'https://ui-avatars.com/api/?name=Guest&background=333&color=fff&size=128',
    status: "Modo Kiosk / Visualização",
    mission: "Toque em 'Perfil' para acessar sua conta pessoal.",
    academic: [],
    role: 'Visitante',
    permissions: []
};


// Data for HeaderControls, ProfileModal, LockScreen & AuthScreen (Login)
export const users: User[] = [
    {
        id: 4,
        name: 'Administrador Padrão',
        nickname: 'Admin',
        registrationNumber: '415665',
        profileImageUrl: 'https://i.imgur.com/7D0FHnm.png',
        status: "Superusuário do Sistema",
        mission: "Garantir a estabilidade, segurança e eficiência de todas as operações controladas pelo SmithOS.",
        academic: [
            "Certificação em Gerenciamento de Sistemas",
            "Especialização em Segurança de Redes"
        ],
        password: '123', // Senha simplificada temporariamente
        role: 'Administrador',
    },
    // Diretor
    {
        id: 99,
        name: 'Reinaldo Pinheiro',
        nickname: 'Diretor Reinaldo',
        registrationNumber: 'REI758P',
        profileImageUrl: 'https://ui-avatars.com/api/?name=Reinaldo+Pinheiro&background=1e293b&color=fff&size=128',
        status: "Diretor de Unidade",
        mission: "Gestão Estratégica e Institucional do SENAI.",
        academic: [
            "Doutorado em Gestão Educacional",
            "MBA em Liderança Executiva"
        ],
        password: '123', // Senha removida da validação lógica, mantida apenas para tipo
        role: 'Diretor',
        managedEnvironments: ['Diretoria', 'Sala de Reuniões', 'Auditório'],
        permissions: ['admin_access', 'view_all_reports', 'manage_staff', 'override_lockdown']
    },
    // Vice-Diretora
    {
        id: 100,
        name: 'Camila Magrim',
        nickname: 'Vice Camila',
        registrationNumber: 'CAM999M',
        profileImageUrl: 'https://ui-avatars.com/api/?name=Camila+Magrim&background=7c3aed&color=fff&size=128',
        status: "Vice-Diretora",
        mission: "Coordenação Pedagógica e Administrativa.",
        academic: [
            "Mestrado em Educação",
            "Gestão Escolar"
        ],
        password: '123',
        role: 'Diretor', // Mesma role para acesso administrativo
        managedEnvironments: ['Diretoria', 'Coordenação'],
        permissions: ['admin_access', 'view_reports']
    },
    // Instrutores de Formação Profissional III (Selecionados)
    {
        id: 11,
        name: 'Ana Claudia Das Neves Silva',
        nickname: 'Profª. Ana Claudia',
        registrationNumber: 'INST002',
        profileImageUrl: 'https://ui-avatars.com/api/?name=Ana+Claudia&background=be185d&color=fff&size=128',
        status: "Instrutora III",
        mission: "Excelência no Ensino Técnico",
        academic: ["Formação Profissional III"],
        role: 'Professor',
        password: '1234'
    },
    {
        id: 16,
        name: 'Guilherme Moises Correa',
        nickname: 'Prof. Guilherme',
        registrationNumber: 'INST007',
        profileImageUrl: 'https://ui-avatars.com/api/?name=Guilherme+Correa&background=0f766e&color=fff&size=128',
        status: "Instrutor III",
        mission: "Práticas Laboratoriais",
        academic: ["Formação Profissional III"],
        role: 'Professor',
        password: '1234'
    },
    {
        id: 17,
        name: 'Inaiara da Silva Santos',
        nickname: 'Profª. Inaiara',
        registrationNumber: 'INST008',
        profileImageUrl: 'https://ui-avatars.com/api/?name=Inaiara+Santos&background=db2777&color=fff&size=128',
        status: "Instrutora III",
        mission: "Educação Profissional de Qualidade",
        academic: ["Formação Profissional III"],
        role: 'Professor',
        password: '1234'
    },
    {
        id: 19,
        name: 'Josue Micaroni do Rosario',
        nickname: 'Prof. Josue',
        registrationNumber: 'INST010',
        profileImageUrl: 'https://ui-avatars.com/api/?name=Josue+Rosario&background=ea580c&color=fff&size=128',
        status: "Instrutor III",
        mission: "Engenharia e Projetos",
        academic: ["Formação Profissional III"],
        role: 'Professor',
        password: '1234'
    },
    {
        id: 21,
        name: 'Oscar da Costa Meira Junior',
        nickname: 'Prof. Oscar',
        registrationNumber: 'INST012',
        profileImageUrl: 'https://ui-avatars.com/api/?name=Oscar+Meira&background=0369a1&color=fff&size=128',
        status: "Instrutor III",
        mission: "Liderança Técnica",
        academic: ["Formação Profissional III"],
        role: 'Professor',
        password: '1234'
    },
    {
        id: 22,
        name: 'Paulo da Cruz Cardim',
        nickname: 'Prof. Paulo',
        registrationNumber: 'INST013',
        profileImageUrl: 'https://ui-avatars.com/api/?name=Paulo+Cardim&background=7c2d12&color=fff&size=128',
        status: "Instrutor III",
        mission: "Metodologias de Ensino",
        academic: ["Formação Profissional III"],
        role: 'Professor',
        password: '1234'
    }
];


// Data for Shortcuts component
export const initialShortcuts: Shortcut[] = [
    { name: 'SENAI', url: 'https://www.sp.senai.br/', domain: 'sp.senai.br' },
    { name: 'Notion', url: 'https://notion.so', domain: 'notion.so' },
    { name: 'ChatGPT', url: 'https://chat.openai.com', domain: 'chat.openai.com' },
    { name: 'Perplexity', url: 'https://perplexity.ai', domain: 'perplexity.ai' },
    { name: 'Vercel', url: 'https://vercel.com', domain: 'vercel.com' },
    { name: 'Jusbrasil', url: 'https://www.jusbrasil.com.br/', domain: 'jusbrasil.com.br' },
];

// Data for Calendar component
export const calendarEvents: CalendarEvent[] = [
    { date: '2025-11-01', title: 'Todos os Santos', type: 'holiday' },
    { date: '2025-11-15', title: 'Proclamação da República', type: 'holiday' },
    { date: '2025-11-20', title: 'Consciência Negra', type: 'holiday' },
];


// --- Library Mock Data ---

export const books: Book[] = [
    // Clássicos Brasileiros
    { id: '1', title: 'Dom Casmurro', author: 'Machado de Assis', publisher: 'Companhia das Letras', genre: 'Realismo', status: 'available', rating: 5, loanCount: 124, keywords: ['Ciúme', 'Traição', 'Rio de Janeiro', 'Memória'] },
    { id: '2', title: 'Grande Sertão: Veredas', author: 'João Guimarães Rosa', publisher: 'Companhia das Letras', genre: 'Regionalismo', status: 'loaned', rating: 5, loanCount: 98, keywords: ['Sertão', 'Jagunços', 'Pacto Fáustico', 'Amor'] },
    { id: '3', title: 'A Hora da Estrela', author: 'Clarice Lispector', publisher: 'Rocco', genre: 'Romance', status: 'available', rating: 4.8, loanCount: 110, keywords: ['Existencialismo', 'Miséria', 'Solidão', 'Identidade'] },
    { id: '4', title: 'Vidas Secas', author: 'Graciliano Ramos', publisher: 'Record', genre: 'Regionalismo', status: 'available', rating: 4.9, loanCount: 105, keywords: ['Seca', 'Retirantes', 'Desigualdade', 'Opressão'] },
    { id: '5', title: 'Capitães da Areia', author: 'Jorge Amado', publisher: 'Companhia das Letras', genre: 'Modernismo', status: 'loaned', rating: 4.7, loanCount: 130, keywords: ['Infância', 'Bahia', 'Questão Social', 'Amizade'] },
    { id: '6', title: 'Memórias Póstumas de Brás Cubas', author: 'Machado de Assis', publisher: 'Várias', genre: 'Realismo', status: 'available', rating: 5, loanCount: 115, keywords: ['Ironia', 'Morte', 'Elite', 'Pessimismo'] },
    { id: '7', title: 'O Cortiço', author: 'Aluísio Azevedo', publisher: 'Várias', genre: 'Naturalismo', status: 'available', rating: 4.6, loanCount: 88, keywords: ['Naturalismo', 'Determinismo', 'Exploração', 'Rio Antigo'] },
    { id: '8', title: 'Quarto de Despejo', author: 'Carolina Maria de Jesus', publisher: 'Ática', genre: 'Não-ficção', status: 'loaned', rating: 5, loanCount: 140, keywords: ['Fome', 'Favela', 'Racismo', 'Superação'] },
    { id: '9', title: 'Torto Arado', author: 'Itamar Vieira Junior', publisher: 'Todavia', genre: 'Realismo Mágico', status: 'loaned', rating: 4.9, loanCount: 200, keywords: ['Quilombolas', 'Terra', 'Família', 'Escravidão'] },
    { id: '10', title: 'Triste Fim de Policarpo Quaresma', author: 'Lima Barreto', publisher: 'Várias', genre: 'Pré-Modernismo', status: 'available', rating: 4.5, loanCount: 70, keywords: ['Nacionalismo', 'Loucura', 'Política', 'Crítica'] },
    
    // Clássicos Mundiais
    { id: '11', title: '1984', author: 'George Orwell', publisher: 'Companhia das Letras', genre: 'Distopia', status: 'available', rating: 5, loanCount: 180, keywords: ['Totalitarismo', 'Vigilância', 'Censura'] },
    { id: '12', title: 'Cem Anos de Solidão', author: 'Gabriel García Márquez', publisher: 'Record', genre: 'Realismo Mágico', status: 'available', rating: 5, loanCount: 160, keywords: ['América Latina', 'Família', 'Tempo', 'Magia'] },
    { id: '13', title: 'Orgulho e Preconceito', author: 'Jane Austen', publisher: 'Penguin', genre: 'Romance', status: 'available', rating: 4.8, loanCount: 150, keywords: ['Casamento', 'Sociedade', 'Amor', 'Classes'] },
    { id: '14', title: 'Crime e Castigo', author: 'Fiódor Dostoiévski', publisher: 'Editora 34', genre: 'Romance Psicológico', status: 'available', rating: 4.9, loanCount: 95, keywords: ['Culpa', 'Moralidade', 'Rússia', 'Psicologia'] },
    { id: '15', title: 'O Pequeno Príncipe', author: 'Antoine de Saint-Exupéry', publisher: 'Agir', genre: 'Infantil', status: 'available', rating: 5, loanCount: 300, keywords: ['Inocência', 'Amizade', 'Amor', 'Filosofia'] },
    { id: '16', title: 'A Revolução dos Bichos', author: 'George Orwell', publisher: 'Companhia das Letras', genre: 'Sátira', status: 'available', rating: 4.8, loanCount: 175, keywords: ['Corrupção', 'Poder', 'Sátira', 'Comunismo'] },
    { id: '17', title: 'O Sol é Para Todos', author: 'Harper Lee', publisher: 'José Olympio', genre: 'Romance', status: 'loaned', rating: 4.9, loanCount: 110, keywords: ['Racismo', 'Justiça', 'Infância', 'Coragem'] },
    { id: '18', title: 'O Apanhador no Campo de Centeio', author: 'J.D. Salinger', publisher: 'Todavia', genre: 'Romance', status: 'available', rating: 4.5, loanCount: 120, keywords: ['Adolescência', 'Rebeldia', 'Alienação'] },
    { id: '19', title: 'O Grande Gatsby', author: 'F. Scott Fitzgerald', publisher: 'Várias', genre: 'Romance', status: 'available', rating: 4.4, loanCount: 100, keywords: ['Sonho Americano', 'Riqueza', 'Anos 20'] },
    { id: '20', title: 'A Metamorfose', author: 'Franz Kafka', publisher: 'Companhia das Letras', genre: 'Novela', status: 'available', rating: 4.8, loanCount: 130, keywords: ['Alienação', 'Absurdo', 'Família'] },

    // Ficção e Fantasia
    { id: '21', title: 'O Senhor dos Anéis: A Sociedade do Anel', author: 'J.R.R. Tolkien', publisher: 'HarperCollins', genre: 'Fantasia', status: 'available', rating: 5, loanCount: 190, keywords: ['Aventura', 'Bem x Mal', 'Mitologia'] },
    { id: '22', title: 'Harry Potter e a Pedra Filosofal', author: 'J.K. Rowling', publisher: 'Rocco', genre: 'Fantasia', status: 'available', rating: 4.9, loanCount: 250, keywords: ['Magia', 'Escola', 'Bruxos'] },
    { id: '23', title: 'Duna', author: 'Frank Herbert', publisher: 'Aleph', genre: 'Ficção Científica', status: 'loaned', rating: 4.8, loanCount: 140, keywords: ['Ecologia', 'Política', 'Espaço'] },
    { id: '24', title: 'O Guia do Mochileiro das Galáxias', author: 'Douglas Adams', publisher: 'Arqueiro', genre: 'Ficção Científica', status: 'available', rating: 4.7, loanCount: 155, keywords: ['Humor', 'Espaço', 'Absurdo'] },
    { id: '25', title: 'Fahrenheit 451', author: 'Ray Bradbury', publisher: 'Biblioteca Azul', genre: 'Distopia', status: 'available', rating: 4.6, loanCount: 125, keywords: ['Censura', 'Livros', 'Conhecimento'] },
    { id: '26', title: 'A Guerra dos Tronos', author: 'George R.R. Martin', publisher: 'Suma', genre: 'Fantasia', status: 'loaned', rating: 4.9, loanCount: 180, keywords: ['Política', 'Traição', 'Dragões'] },
    { id: '27', title: 'O Nome do Vento', author: 'Patrick Rothfuss', publisher: 'Arqueiro', genre: 'Fantasia', status: 'available', rating: 4.8, loanCount: 110, keywords: ['Música', 'Magia', 'Narrativa'] },
    { id: '28', title: 'Neuromancer', author: 'William Gibson', publisher: 'Aleph', genre: 'Cyberpunk', status: 'available', rating: 4.5, loanCount: 90, keywords: ['Tecnologia', 'Hacker', 'Futuro'] },
    { id: '29', title: 'Eu, Robô', author: 'Isaac Asimov', publisher: 'Aleph', genre: 'Ficção Científica', status: 'available', rating: 4.7, loanCount: 100, keywords: ['Robôs', 'Ética', 'Lógica'] },
    { id: '30', title: 'Jogos Vorazes', author: 'Suzanne Collins', publisher: 'Rocco', genre: 'Distopia', status: 'available', rating: 4.6, loanCount: 210, keywords: ['Sobrevivência', 'Mídia', 'Revolução'] },

    // Suspense
    { id: '31', title: 'It: A Coisa', author: 'Stephen King', publisher: 'Suma', genre: 'Terror', status: 'loaned', rating: 4.8, loanCount: 115, keywords: ['Medo', 'Infância', 'Monstros'] },
    { id: '32', title: 'E Não Sobrou Nenhum', author: 'Agatha Christie', publisher: 'Globo Livros', genre: 'Mistério', status: 'available', rating: 4.9, loanCount: 145, keywords: ['Assassinato', 'Suspense', 'Enigma'] },
    { id: '33', title: 'O Código Da Vinci', author: 'Dan Brown', publisher: 'Arqueiro', genre: 'Thriller', status: 'available', rating: 4.5, loanCount: 220, keywords: ['Conspiração', 'Arte', 'Religião'] },
    { id: '34', title: 'Garota Exemplar', author: 'Gillian Flynn', publisher: 'Intrínseca', genre: 'Thriller', status: 'available', rating: 4.6, loanCount: 130, keywords: ['Manipulação', 'Casamento', 'Reviravolta'] },
    { id: '35', title: 'O Silêncio dos Inocentes', author: 'Thomas Harris', publisher: 'Record', genre: 'Thriller', status: 'available', rating: 4.8, loanCount: 105, keywords: ['Serial Killer', 'FBI', 'Psicopatia'] },
    { id: '36', title: 'Drácula', author: 'Bram Stoker', publisher: 'DarkSide', genre: 'Terror Gótico', status: 'available', rating: 4.7, loanCount: 95, keywords: ['Vampiro', 'Sangue', 'Gótico'] },
    { id: '37', title: 'A Sombra do Vento', author: 'Carlos Ruiz Zafón', publisher: 'Suma', genre: 'Mistério', status: 'available', rating: 4.9, loanCount: 110, keywords: ['Livros', 'Barcelona', 'Segredos'] },

    // Não-Ficção
    { id: '38', title: 'Sapiens: Uma Breve História da Humanidade', author: 'Yuval Noah Harari', publisher: 'L&PM', genre: 'História', status: 'loaned', rating: 4.9, loanCount: 240, keywords: ['Evolução', 'Biologia', 'Cultura'] },
    { id: '39', title: 'O Poder do Hábito', author: 'Charles Duhigg', publisher: 'Objetiva', genre: 'Negócios', status: 'available', rating: 4.7, loanCount: 190, keywords: ['Produtividade', 'Rotina', 'Cérebro'] },
    { id: '40', title: 'O Diário de Anne Frank', author: 'Anne Frank', publisher: 'Record', genre: 'Biografia', status: 'available', rating: 5, loanCount: 160, keywords: ['Holocausto', 'Guerra', 'Esperança'] },
    { id: '41', title: 'Rápido e Devagar', author: 'Daniel Kahneman', publisher: 'Objetiva', genre: 'Psicologia', status: 'available', rating: 4.6, loanCount: 110, keywords: ['Decisão', 'Mente', 'Vieses'] },
    { id: '42', title: 'O Mundo de Sofia', author: 'Jostein Gaarder', publisher: 'Companhia das Letras', genre: 'Filosofia', status: 'available', rating: 4.7, loanCount: 130, keywords: ['Filosofia', 'Aprendizado', 'Mistério'] },
    { id: '43', title: 'Essencialismo', author: 'Greg McKeown', publisher: 'Sextante', genre: 'Autoajuda', status: 'available', rating: 4.6, loanCount: 150, keywords: ['Foco', 'Prioridades', 'Minimalismo'] },
    { id: '44', title: 'A Coragem de Ser Imperfeito', author: 'Brené Brown', publisher: 'Sextante', genre: 'Psicologia', status: 'available', rating: 4.8, loanCount: 170, keywords: ['Vulnerabilidade', 'Coragem', 'Empatia'] },
    { id: '45', title: 'Meditações', author: 'Marco Aurélio', publisher: 'Várias', genre: 'Filosofia', status: 'available', rating: 4.9, loanCount: 85, keywords: ['Estoicismo', 'Virtude', 'Razão'] },
    { id: '46', title: 'Pai Rico, Pai Pobre', author: 'Robert Kiyosaki', publisher: 'Alta Books', genre: 'Finanças', status: 'loaned', rating: 4.7, loanCount: 230, keywords: ['Dinheiro', 'Investimento', 'Educação Financeira'] },
    { id: '47', title: 'Maus', author: 'Art Spiegelman', publisher: 'Quadrinhos na Cia', genre: 'Graphic Novel', status: 'available', rating: 5, loanCount: 120, keywords: ['Holocausto', 'Memória', 'HQ'] },
    { id: '48', title: 'Persépolis', author: 'Marjane Satrapi', publisher: 'Quadrinhos na Cia', genre: 'Graphic Novel', status: 'available', rating: 4.9, loanCount: 110, keywords: ['Irã', 'Revolução', 'Mulher'] },
    { id: '49', title: 'Justiça', author: 'Michael J. Sandel', publisher: 'Civilização Brasileira', genre: 'Filosofia Política', status: 'available', rating: 4.6, loanCount: 95, keywords: ['Ética', 'Moral', 'Sociedade'] },
    { id: '50', title: 'Flores para Algernon', author: 'Daniel Keyes', publisher: 'Aleph', genre: 'Ficção Científica', status: 'available', rating: 4.8, loanCount: 105, keywords: ['Inteligência', 'Emoção', 'Ética'] },
];

export const libraryLoans: LibraryLoan[] = [];

export const libraryReservations: LibraryReservation[] = [];

export const mockNotifications: Notification[] = [
    {
        id: 1,
        title: "Alerta de Segurança",
        description: "Movimento detectado no Bloco C fora do horário permitido.",
        time: "Agora",
        type: 'alert',
        read: false
    },
    {
        id: 2,
        title: "Reunião Confirmada",
        description: "Conselho Educacional confirmou presença para as 14h.",
        time: "10 min atrás",
        type: 'info',
        read: false
    },
    {
        id: 3,
        title: "Relatório Mensal",
        description: "A contabilidade finalizou o balanço de Novembro.",
        time: "1h atrás",
        type: 'success',
        read: true
    },
    {
        id: 4,
        title: "Solicitação de Acesso",
        description: "Prof. Ana Claudia solicitou acesso ao Lab. Robótica.",
        time: "2h atrás",
        type: 'info',
        read: true
    },
    {
        id: 5,
        title: "Atualização de Sistema",
        description: "O SmithOS foi atualizado para a versão 2.8 com sucesso.",
        time: "Ontem",
        type: 'success',
        read: true
    }
];
