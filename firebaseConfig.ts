import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ===================================================================================
// !! ATENÇÃO: AÇÃO NECESSÁRIA !!
// ===================================================================================
// Para que o aplicativo funcione, você PRECISA substituir os valores de exemplo
// abaixo pelas credenciais reais do seu projeto Firebase.
//
// 1. Acesse o console do seu projeto Firebase: https://console.firebase.google.com/
// 2. Vá para as "Configurações do Projeto" (ícone de engrenagem).
// 3. Na aba "Geral", role para baixo até "Seus apps".
// 4. Encontre e copie o objeto de configuração do Firebase (firebaseConfig).
// 5. Cole os valores correspondentes abaixo.
// ===================================================================================

const firebaseConfig = {
  apiKey: "SUA_API_KEY_AQUI",
  authDomain: "SEU_AUTH_DOMAIN_AQUI",
  projectId: "SEU_PROJECT_ID_AQUI",
  storageBucket: "SEU_STORAGE_BUCKET_AQUI",
  messagingSenderId: "SEU_MESSAGING_SENDER_ID_AQUI",
  appId: "SEU_APP_ID_AQUI"
};

// NOTA: Em um projeto real, as chaves de configuração do Firebase são consideradas seguras 
// para serem expostas no lado do cliente. A segurança é garantida pelas Regras de Segurança 
// do Firebase (Firestore Security Rules) que definem quem pode ler ou escrever dados.

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Exportamos a instância 'db' para ser usada em qualquer lugar da aplicação.
export { db };