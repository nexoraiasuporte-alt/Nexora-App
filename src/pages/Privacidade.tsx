import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { MobileLayout, PageHeader } from '@/components/nexora/MobileLayout';

const sections = [
  {
    title: '1. Introdução',
    content: `O Nexora valoriza a privacidade e a proteção dos dados pessoais de seus usuários. Nosso compromisso é garantir transparência sobre como as informações são coletadas, utilizadas e protegidas.

Esta Política foi criada para explicar de forma clara:
• Quais dados coletamos
• Como usamos essas informações
• Como protegemos os dados
• Quais são os direitos dos usuários

Nosso objetivo é oferecer uma experiência segura, personalizada e confiável dentro do aplicativo.`,
  },
  {
    title: '2. Informações que Coletamos',
    content: `Para oferecer treinos personalizados e melhorar a experiência do usuário, o Nexora pode coletar os seguintes tipos de informações:

Informações fornecidas pelo usuário:
• Nome e Email
• Idade, Peso e Altura
• Objetivos de treino (ex: ganho de massa, emagrecimento, condicionamento)
• Preferências de treino

Informações de uso:
• Histórico de treinos realizados
• Interações com o aplicativo
• Dados de progresso nos treinos
• Informações técnicas do dispositivo (modelo, sistema operacional, versão do app)

Integrações futuras (mediante autorização):
• Dispositivos fitness e wearables
• Aplicativos de saúde`,
  },
  {
    title: '3. Como Utilizamos os Dados',
    content: `As informações coletadas são utilizadas para:
• Gerar treinos personalizados com inteligência artificial
• Adaptar planos de treino conforme progresso do usuário
• Melhorar os algoritmos de recomendação
• Oferecer suporte ao usuário
• Manter a segurança e funcionamento do aplicativo
• Desenvolver novas funcionalidades

Os dados também podem ser utilizados de forma anonimizada e agregada para melhorar a experiência geral do aplicativo.`,
  },
  {
    title: '4. Compartilhamento de Informações',
    content: `O Nexora não vende, aluga ou comercializa dados pessoais dos usuários.

As informações podem ser compartilhadas apenas quando necessário para:
• Operação técnica do aplicativo
• Hospedagem de servidores
• Processamento de autenticação e banco de dados
• Cumprimento de obrigações legais

Todos os parceiros e provedores de serviço seguem padrões de segurança e confidencialidade adequados.`,
  },
  {
    title: '5. Segurança das Informações',
    content: `Adotamos medidas técnicas e organizacionais para proteger os dados dos usuários, incluindo:
• Criptografia de dados
• Controle de acesso aos sistemas
• Monitoramento de segurança
• Armazenamento em servidores protegidos

Embora utilizemos práticas reconhecidas de segurança, nenhum sistema é completamente imune a riscos. Por isso, recomendamos que os usuários também mantenham suas credenciais de acesso protegidas.`,
  },
  {
    title: '6. Cookies e Tecnologias Semelhantes',
    content: `Caso o Nexora possua versão web, podemos utilizar:
• Cookies
• Identificadores de sessão
• Tecnologias de análise de uso

Essas tecnologias ajudam a melhorar a navegação, personalizar conteúdos e analisar desempenho da plataforma. O usuário pode controlar ou desativar cookies nas configurações do navegador.`,
  },
  {
    title: '7. Direitos do Usuário',
    content: `Os usuários do Nexora possuem direitos sobre seus dados pessoais, incluindo:
• Acessar suas informações
• Corrigir dados incorretos
• Solicitar exclusão de dados
• Solicitar a portabilidade das informações
• Revogar consentimentos fornecidos

Para exercer esses direitos, entre em contato com nossa equipe de suporte.`,
  },
  {
    title: '8. Retenção e Exclusão de Dados',
    content: `Os dados pessoais serão mantidos apenas pelo tempo necessário para:
• Fornecer os serviços do aplicativo
• Cumprir obrigações legais
• Melhorar a experiência do usuário

Caso o usuário solicite a exclusão da conta, seus dados poderão ser removidos ou anonimizados, exceto quando houver necessidade legal de retenção.`,
  },
  {
    title: '9. Privacidade de Menores',
    content: `O Nexora não é destinado a menores de 13 anos sem supervisão ou consentimento dos responsáveis legais.

Caso identifiquemos que dados de menores foram coletados indevidamente, tomaremos medidas para removê-los o mais rápido possível.`,
  },
  {
    title: '10. Alterações nesta Política',
    content: `Esta Política de Privacidade pode ser atualizada periodicamente para refletir:
• Mudanças no aplicativo
• Novas funcionalidades
• Alterações legais ou regulatórias

Sempre que houver alterações relevantes, os usuários serão informados dentro do aplicativo ou por outros meios apropriados.`,
  },
  {
    title: '11. Contato',
    content: `Caso tenha dúvidas, solicitações ou preocupações relacionadas à privacidade ou aos seus dados pessoais, entre em contato conosco:

📧 Email de suporte: nexora.iasuporte@gmail.com
📱 Aplicativo: Nexora`,
  },
];

export default function Privacidade() {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <PageHeader
        title="Privacidade"
        subtitle="Política de Privacidade"
        onBack={() => navigate(-1)}
      />

      <div className="px-5 pb-8">
        {/* Header card */}
        <div className="mt-4 mb-5 bg-card border border-border rounded-2xl p-4 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Shield size={20} className="text-primary" />
          </div>
          <div>
            <p className="text-foreground font-black text-sm">Política de Privacidade — Nexora</p>
            <p className="text-muted-foreground text-xs mt-0.5">Última atualização: 09/03/2022</p>
            <p className="text-muted-foreground text-xs mt-2 leading-relaxed">
              Bem-vindo ao Nexora. Esta Política explica como coletamos, usamos, armazenamos e protegemos as informações dos usuários que utilizam nosso aplicativo de treinos personalizados gerados por inteligência artificial.
            </p>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-3">
          {sections.map((section) => (
            <div
              key={section.title}
              className="bg-card border border-border rounded-2xl overflow-hidden"
            >
              {/* Section title */}
              <div className="px-4 py-3 border-b border-border">
                <p className="text-foreground font-black text-sm">{section.title}</p>
              </div>
              {/* Section content */}
              <div className="px-4 py-3">
                <p className="text-muted-foreground text-xs leading-relaxed whitespace-pre-line">
                  {section.content}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-5 text-center">
          <p className="text-muted-foreground text-xs">
            © 2024 Nexora. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </MobileLayout>
  );
}
