export default function Page() {
  return (
    <main className="container">
      <header className="hero">
        <h1>Integra??o entre o Poder Judici?rio e a Advocacia por meio da Intelig?ncia Artificial</h1>
        <p className="subtitle">Caminhos pr?ticos para efici?ncia, acesso ? justi?a e qualidade na presta??o jurisdicional.</p>
      </header>

      <section className="section">
        <h2>Por que integrar com IA?</h2>
        <div className="grid">
          <article className="card">
            <h3>Agilidade processual</h3>
            <p>Automa??o de tarefas repetitivas, triagem inteligente e prioriza??o de casos reduzem o tempo de tramita??o.</p>
          </article>
          <article className="card">
            <h3>Qualidade e consist?ncia</h3>
            <p>Sumariza??o e classifica??o assistida de pe?as e decis?es elevam a padroniza??o e diminuem erros.</p>
          </article>
          <article className="card">
            <h3>Acesso ? justi?a</h3>
            <p>Ferramentas conversacionais e guias de jornada simplificam linguagem e orientam partes e advogados.</p>
          </article>
          <article className="card">
            <h3>Transpar?ncia e governan?a</h3>
            <p>M?tricas, auditoria e trilhas de explicabilidade fortalecem confian?a e accountability.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <h2>Casos de uso priorit?rios</h2>
        <div className="grid">
          <article className="card">
            <h3>Triagem de intima??es</h3>
            <p>Classifica??o autom?tica por urg?ncia, tipo de ato e prazo; distribui??o para respons?veis.</p>
          </article>
          <article className="card">
            <h3>Sumariza??o de decis?es</h3>
            <p>Resumo com extra??o de dispositivo, fundamentos e efeitos pr?ticos.</p>
          </article>
          <article className="card">
            <h3>Busca jurisprudencial</h3>
            <p>RAG com reposit?rios oficiais e verifica??o de precedentes vinculantes.</p>
          </article>
          <article className="card">
            <h3>Gera??o de minutas</h3>
            <p>Assistentes que prop?em minutas de peti??es/decis?es com checklist de conformidade.</p>
          </article>
          <article className="card">
            <h3>C?lculo de prazos</h3>
            <p>Interpreta??o de atos processuais, feriados e regras locais para contagem autom?tica.</p>
          </article>
          <article className="card">
            <h3>Extra??o de dados</h3>
            <p>OCR e extra??o de campos de PDFs para alimentar sistemas internos e pain?is.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <h2>Arquiteturas de integra??o</h2>
        <div className="arch">
          <div className="arch-box">
            <strong>RAG jur?dico</strong>
            <span>Indexe jurisprud?ncia, s?mulas e normas. Gere respostas com fontes citadas.</span>
          </div>
          <div className="arch-box">
            <strong>Orquestra??o de tarefas</strong>
            <span>Filas ass?ncronas para triagem de intima??es, prazos e alertas.</span>
          </div>
          <div className="arch-box">
            <strong>Conectores e ETL</strong>
            <span>Rob?s e APIs para coletar andamentos, publicar peti??es e sincronizar dados.</span>
          </div>
          <div className="arch-box">
            <strong>Seguran?a e LGPD</strong>
            <span>Pseudonimiza??o, controle de acesso, logs de auditoria e reten??o m?nima.</span>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Fluxo de trabalho recomendado</h2>
        <ol className="steps">
          <li><span>1</span> Descobrir dores e mapear processos cr?ticos</li>
          <li><span>2</span> Garantir bases: dados, seguran?a, privacidade e governan?a</li>
          <li><span>3</span> Implementar pilotos com m?tricas claras de sucesso</li>
          <li><span>4</span> Medir impacto, treinar usu?rios e iterar</li>
          <li><span>5</span> Escalar com automa??es e integra??o cont?nua</li>
        </ol>
      </section>

      <section className="section">
        <h2>Governan?a e ?tica</h2>
        <ul className="bullets">
          <li>Transpar?ncia: explique limites e cite fontes</li>
          <li>Seguran?a: minimize dados pessoais e aplique controles de acesso</li>
          <li>Qualidade: testes de regress?o e revis?o humana em decis?es sens?veis</li>
          <li>Conformidade: ader?ncia a LGPD e normas do CNJ/tribunais</li>
        </ul>
      </section>

      <footer className="footer">
        <p>? {new Date().getFullYear()} Integra??o IA no Judici?rio ? Conte?do educativo</p>
      </footer>
    </main>
  );
}
