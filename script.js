// Dados JSON fornecidos por você — já embutidos e prontos!
const questoes = [
    {
        "questao_numero": 1,
        "id_da_questao": 282755304,
        "enunciado": "Assinale a alternativa que apresenta uma Progressão Geométrica.",
        "alternativa_correta": {
            "C": "[IMAGEM] https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/0WrIt7QqcrZRdJznR5VDWsq97b3Kb8.jpg  "
        }
    },
    {
        "questao_numero": 2,
        "id_da_questao": 282755305,
        "enunciado": "O montante de uma capitalização a juros compostos de 9% ao ano, no decorrer dos anos, formam uma Progressão Geométrica, na qual sua razão é:",
        "alternativa_correta": {
            "C": "1,09"
        }
    },
    {
        "questao_numero": 3,
        "id_da_questao": 282755306,
        "enunciado": "(FCC) A média geométrica dos números 4, 8 e 16 é:",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/Q1fsqQH3VVaHTQQmdkmNiTYlOrHS6e.jpg  ",
        "alternativa_correta": {
            "C": "igual a 8."
        }
    },
    {
        "questao_numero": 4,
        "id_da_questao": 282755307,
        "enunciado": "Ângela estava estudando para a prova de Matemática e decidiu refazer cinco exercícios que o professor propôs. Observe os exercícios que Ângela refez e as respostas que obteve. Ela errou apenas um. Ângela errou apenas a",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/gEER7rnrvHkf8JZ3HQBNh8BKkEp9Qc.jpg  ",
        "alternativa_correta": {
            "D": "resolução IV."
        }
    },
    {
        "questao_numero": 5,
        "id_da_questao": 282755308,
        "enunciado": "A professora Ana Cristina propôs o seguinte desafio para seus alunos: A resposta correta é:",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/WT1Eg8tvfcfGs7Gz8o4Jo03A8WFya3.jpg  ",
        "alternativa_correta": {
            "C": "[IMAGEM] https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/CcBsKtDdgWG7V9YWej51rPEmZ6ZTsP.jpg  "
        }
    },
    {
        "questao_numero": 6,
        "id_da_questao": 282755309,
        "enunciado": "Fernanda decidiu juntar dinheiro para comprar um novo celular. Para isso, ela criou um plano de economia no qual dobra o valor guardado a cada semana, começando com R$ 3,00 na primeira semana. Assim, nas semanas seguintes, ela guarda R$ 6,00, depois R$ 12,00, e assim por diante, formando a PG (3, 6, 12, ...). Qual será o total acumulado por Fernanda ao final de 7 semanas, seguindo esse plano de economia?",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/EAo8NZgPwsixRGXJE2J0o0Ya1bBAd3.jpg  ",
        "alternativa_correta": {
            "E": "R$ 381,00"
        }
    },
    {
        "questao_numero": 7,
        "id_da_questao": 282755310,
        "enunciado": "Durante uma corrida de orientação, Lucas percorre 8 metros em linha reta para o norte e depois 6 metros para o leste, formando um ângulo reto entre os dois trechos. Ele quer saber qual seria a distância direta entre o ponto de partida e o ponto onde está agora, como se pudesse ir em linha reta. Para isso, ele utiliza a expressão: Qual é essa distância direta, em metros?",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/hScrxBNGHt0Ar81yj5vUZJWqM74n8l.jpg  ",
        "alternativa_correta": {
            "E": "10"
        }
    },
    {
        "questao_numero": 8,
        "id_da_questao": 282755311,
        "enunciado": "Seja um disco A de raio 4cm e um disco B cujo raio é a metade do comprimento do raio do disco A. A medida do raio do disco C é a metade da medida do raio do disco B e assim vai se construindo infinitos discos. Qual a soma de todos os comprimentos dos discos construídos?",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/C2hwIKOgDy8o0Df3DSdQ8dprHawhVM.jpg  ",
        "alternativa_correta": {
            "A": "[IMAGEM] data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QAiRXhpZgAATU0AKgAAAAgAAQESAAMAAAABAAEAAAAAAAD/2wBDAAIBAQIBAQICAgICAgICAwUDAwMDAwYEBAMFBwYHBwcGBwcICQsJCAgKCAcHCg0KCgsMDAwMBwkODw0MDgsMDAz/2wBDAQICAgMDAwYDAwYMCAcIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAAoACwDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9/KKKzvF3i3TfAXhbUdb1i8h0/SdJt3u7u5lOEgiRSzMfoAenNAGjRXyvc/8ABZ74B2ixtJqHxSEc+unwxE4+EXi9km1YMV/s9GGmYa63Kw8kEvkHivpjwn4mt/GnhXTdYs49Qhs9WtIryCO/sJ7C6RJEDqJbedEmhkAIDRyosiHKsqsCAAaFFFFABRRRQB+YfjT4deNB8GLLxJ/wr7x/JD4Z/a9n8YXVhD4eu5dSl0VdVuIv7RhtVTzprdlkSYSinMRLDIBr9NNHv5NU0m1upLW4sZLiFJXtrjZ51uWAJR9jMu5c4O1mGQcEjmrFFABRRRQAUUUUAFFFFABRRRQB/9k="
        }
    },
    {
        "questao_numero": 9,
        "id_da_questao": 282755312,
        "enunciado": "O resultado da expressão (1,1)² é:",
        "alternativa_correta": {
            "B": "1,21"
        }
    },
    {
        "questao_numero": 10,
        "id_da_questao": 282755313,
        "enunciado": "Camila está preparando bolos para a festa da escola. Ela tem 15 quilos de farinha e cada receita de bolo consome exatamente ¾ de quilo de farinha. Ela quer saber quantas receitas de bolo consegue fazer com essa quantidade de farinha. Para isso, ela precisa calcular: Quantas receitas de bolo Camila pode preparar?",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/CiRFHZ3HafZPSC5pn1K4RlGS2Btk7F.jpg  ",
        "alternativa_correta": {
            "C": "[IMAGEM] https://fiscallizeremote.nyc3.cdn.digitaloceanspaces.com/fiscallizeremote/media/mceu_90245763251754999329489.jpg  "
        }
    },
    {
        "questao_numero": 11,
        "id_da_questao": 282755314,
        "enunciado": "Em um parque de diversões, João está ajudando a montar as duplas para um campeonato de jogos. Ele começa a pensar nas diferentes formas de organizar os participantes e, para isso, resolve fazer alguns testes com fatoriais. Ele criou a seguinte expressão para calcular uma situação hipotética: Calculando corretamente essa expressão, João obteve como resultado",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/GXj5tUfzI3k1aQAFqAVwSrf3M2x98y.jpg  ",
        "alternativa_correta": {
            "D": "10"
        }
    },
    {
        "questao_numero": 12,
        "id_da_questao": 282755315,
        "enunciado": "Jaílton quer pintar as 8 listras de uma bandeira, como a figura a seguir. Ele dispõe de 5 cores diferentes. De quantas maneiras ele pode pintar essa bandeira de modo que duas listras consecutivas não tenham a mesma cor?",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/FBD0SIWgueqC3mCa3ExbP2Wh5sc2Ju.jpg  ",
        "alternativa_correta": {
            "A": "[IMAGEM] https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/soKRhHsEh6hWJoF4p6ulY9cxUY3vnX.jpg  "
        }
    },
    {
        "questao_numero": 13,
        "id_da_questao": 282755316,
        "enunciado": "A expressão 4 2 . 4 3 . 4 +5 3 : 5 é equivalente a:",
        "alternativa_correta": {
            "A": "[IMAGEM] data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QAiRXhpZgAATU0AKgAAAAgAAQESAAMAAAABAAEAAAAAAAD/2wBDAAIBAQIBAQICAgICAgICAwUDAwMDAwYEBAMFBwYHBwcGBwcICQsJCAgKCAcHCg0KCgsMDAwMBwkODw0MDgsMDAz/2wBDAQICAgMDAwYDAwYMCAcIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAAhAE4DASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9/KK+c/8Agq3+1T4m/Yw/Yc8VePvCVvYnWbG50+wW+voGns9Diu72C1l1GaNSN0dtHK0xBZV/djcQua4Hwd8QviT8D/2/fhd8Nbj4t6j8cvCPxO8L6xrGsLq+k6TBfeF/sa2zW99FJplrbx/Y7l52hCXCOxYKUlbDgAH1vo/jXR/EOt6ppmn6tpl9qWiOkeo2lvdJLPYM67kWZFJaMsvIDAZHIrmvhl+078NfjX4q1jQfBvxC8D+Ltc8OkDVdO0XXbW/utMydo8+KJ2eLnj5wOa+Lf+Ca/wC0n+zneftp/tSeGfhz42+E82i3Vzo2oWlhomp2bW2o20OiRC9uYhG224RHDiaVN4DZ3tk82v2Dfj/8CP2wf22tI+IHgfxh8Nbe60DwTfeEPAXgvw3qFpNqVtoS3VtLc39/b2xP2NHeK2W3tZApijLMwEsrxQAH6AUUV5j+zx+0f/wvfxr8XNH/ALG/sn/hVfjU+D/O+1+f/amNK03UPtG3Yvlf8hDy9mX/ANTu3fNtUA9OopsxdYWMaq0mDtDNtUntk4OPrg18n/sufHj4va//AMFIPi18OPiNrPhO50bw94K8PeI9J0zQNNeGDS5L651GOWJ7mVjNdMv2RR5pWFWHIgjORQB7tJ+1N8MYfjHH8Om+I3gNviDMCyeGDr9oNZcBdxItPM84/Lz93pzXeV8N/GHxP4X8f/tv6L4NPws+IWh6L4P8d6d4jl1DSPhZqvk+M/EDokcd++rLaixisbRZQ088k/nTNblBiOPbc/clAHzN/wAFefBPxG+If7CPijSfhnY6prGqXF3p51nSNKuPs+p63oYvIjqdlaS7l2TTWnnIMEMQWVfmZa8A/Z6+B+g23/BRn4T+JP2afhD4m+C3w10fQ9Ytfir9p8D3fgjTPEStbIulWv2O6gga8vILovJ9qjiZVj81fObzNtfoxRQAUUUUAcR8b/2fdB/aC0mxstev/G+nw6fMZ4m8NeM9Y8MzMxG0iSTTbq3eVcdFkZlB5AzzXyB+xp/w''"
        }
    },
    {
        "questao_numero": 14,
        "id_da_questao": 282755317,
        "enunciado": "Uma empresa de tecnologia está desenvolvendo um novo aplicativo de segurança. Para testar o sistema de acesso, os programadores precisam gerar números de dois algarismos que serão usados como códigos temporários. Esses códigos devem ser formados usando os dígitos 1, 2, 3, 4, 5 e 6, mas sem repetir algarismos (ou seja, os dois algarismos do número devem ser distintos). Com base nessa regra, quantos códigos diferentes de dois algarismos podem ser formados?",
        "alternativa_correta": {
            "E": "30"
        }
    },
    {
        "questao_numero": 15,
        "id_da_questao": 282755318,
        "enunciado": "Quantos são os gabaritos possíveis de um teste de 20 questões de múltipla escolha com 5 alternativas cada questão?",
        "alternativa_correta": {
            "C": "5 20"
        }
    },
    {
        "questao_numero": 16,
        "id_da_questao": 282755319,
        "enunciado": "Uma empresa especializada em equipamentos eletrônicos está monitorando a queda de preço de um modelo de notebook desde seu lançamento. Há dois anos, esse modelo custava R$ 5.000,00, pois era uma tecnologia de ponta voltada para grandes empresas. Com o passar do tempo e o avanço de modelos mais modernos, o valor do notebook caiu, e atualmente ele custa R$ 3.200,00. Sabendo que essa redução de preço acontece a uma taxa percentual fixa ao ano, ou seja, de forma proporcional (PG decrescente), a empresa estima que, daqui a um ano, o valor de mercado desse modelo será:",
        "alternativa_correta": {
            "A": "R$ 2.560,00"
        }
    },
    {
        "questao_numero": 17,
        "id_da_questao": 282755321,
        "enunciado": "Durante uma roda de conversa em sala, os alunos discutem como as famílias podem organizar seus gastos para evitar dívidas e alcançar objetivos, como comprar uma casa ou fazer uma viagem. Em seguida, o professor apresenta a seguinte questão para reflexão: Qual é a principal vantagem de fazer um planejamento financeiro familiar?",
        "alternativa_correta": {
            "C": "Saber quanto se ganha e quanto se pode gastar, evitando desequilíbrios."
        }
    },
    {
        "questao_numero": 18,
        "id_da_questao": 282755322,
        "enunciado": "Joana tem percebido que está sempre com dificuldades no fim do mês. Ela costuma comprar roupas e eletrônicos no cartão de crédito, muitas vezes por impulso, e quase nunca anota o que gasta. Também não tem o hábito de organizar seus ganhos e despesas. Com base nessa situação, qual seria o diagnóstico mais adequado sobre a saúde financeira de Joana?",
        "alternativa_correta": {
            "C": "Planejamento financeiro inadequado."
        }
    },
    {
        "questao_numero": 19,
        "id_da_questao": 282755323,
        "enunciado": "Uma família percebeu que suas contas estavam sempre no vermelho. As parcelas do cartão de crédito e os gastos com coisas que não eram tão necessárias estavam tomando uma parte grande da renda mensal. Depois de conversarem bastante, decidiram mudar: renegociaram suas dívidas com o banco, cortaram despesas desnecessárias e passaram a acompanhar tudo o que entra e sai do orçamento da casa. Diante dessa atitude, qual das alternativas representa a melhor estratégia adotada por essa família para sair do endividamento?",
        "alternativa_correta": {
            "D": "Negociar as dívidas e ajustar o orçamento familiar."
        }
    },
    {
        "questao_numero": 20,
        "id_da_questao": 282755324,
        "enunciado": "Paulo foi ao supermercado com uma lista de compras planejadas. Ao chegar ao caixa, o atendente informou que, se ele gastasse mais R$ 15,00, ganharia um cupom para concorrer a um sorteio de prêmios. Tentado pela possibilidade de ganhar, Paulo pensou em comprar algo que não precisava só para atingir o valor exigido. Assinale a alternativa que apresenta uma decisão financeira consciente para Paulo:",
        "alternativa_correta": {
            "C": "Refletir se realmente precisa de algo a mais antes de decidir pela compra."
        }
    },
    {
        "questao_numero": 21,
        "id_da_questao": 282755325,
        "enunciado": "Maria está refletindo sobre sua situação financeira. Após perceber que frequentemente termina o mês com dívidas, ela começa a investigar o que pode estar levando ao descontrole de seus gastos. Em uma conversa com sua prima e com base em algumas situações do cotidiano, surgem algumas hipóteses. Com base nisso, qual das situações listadas a seguir NÃO é uma evidência de descontrole financeiro?",
        "alternativa_correta": {
            "D": "Registro diário e organizado de todos os gastos, inclusive os pequenos."
        }
    },
    {
        "questao_numero": 22,
        "id_da_questao": 282755326,
        "enunciado": "Lucas está se preparando para comprar um novo tênis. Ele pesquisou preços em diferentes lojas, analisou se realmente precisava do produto e avaliou se essa compra cabia no seu orçamento mensal. Ao conversar com seus colegas sobre isso, eles começaram a debater os benefícios de se planejar antes de consumir. Com base nesse cenário, qual das alternativas apresenta uma vantagem de planejar o consumo de forma consciente?",
        "alternativa_correta": {
            "C": "Evitar dívidas e fazer escolhas que respeitem a própria realidade financeira."
        }
    },
    {
        "questao_numero": 23,
        "id_da_questao": 282755328,
        "enunciado": "Leia o texto e responda. Um grupo de cientistas extraiu ácidos nucleicos de células vegetais para uma pesquisa. Ao analisar as amostras, notaram que uma das moléculas era de fita simples e apresentava a base nitrogenada uracila. A molécula descrita é:",
        "alternativa_correta": {
            "B": "RNA."
        }
    },
    {
        "questao_numero": 24,
        "id_da_questao": 282755329,
        "enunciado": "Leia o texto e responda. Durante uma aula sobre transcrição do DNA os estudantes aprenderam que essa é uma etapa essencial para a síntese de proteínas. No processo de transcrição,",
        "alternativa_correta": {
            "D": "realizado no núcleo, é produzida uma fita de RNA a partir do DNA."
        }
    },
    {
        "questao_numero": 25,
        "id_da_questao": 282755330,
        "enunciado": "Leia o texto e responda. As proteínas estão envolvidas em praticamente todas as funções vitais dos seres vivos: atuam como enzimas, hormônios, anticorpos, transportadores e estruturas celulares. Sua produção é fundamental para o crescimento, reparo e funcionamento adequado das células. Qual processo celular é diretamente responsável pela produção dessas proteínas?",
        "alternativa_correta": {
            "C": "Tradução, que ocorre nos ribossomos e monta cadeias de aminoácidos."
        }
    },
    {
        "questao_numero": 26,
        "id_da_questao": 282755331,
        "enunciado": "Leia o texto e responda. Em uma atividade prática, estudantes simularam cruzamentos entre ervilhas com genótipos conhecidos para analisar a cor da vagem. Eles realizaram um cruzamento entre dois heterozigotos (Aa x Aa), onde \"A\" representa a cor verde dominante e \"a\", a cor amarela recessiva. Assinale a alternativa que indica a proporção fenotípica esperada para os descendentes desse cruzamento.",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/AJItrqypFjW0AjMifSgsoq3icJd895.jpg  ",
        "alternativa_correta": {
            "B": "3 verdes : 1 amarela"
        }
    },
    {
        "questao_numero": 27,
        "id_da_questao": 282755332,
        "enunciado": "Leia o texto e responda.",
        "alternativa_correta": {
            "A": "Clone é um ser ou célula com o mesmo material genético do original, útil na produção de tecidos e no estudo de doenças."
        }
    },
    {
        "questao_numero": 28,
        "id_da_questao": 282755333,
        "enunciado": "Leia a notícia e responda. MINISTÉRIO DA SAÚDE. Ministério da Saúde viabiliza tratamento inovador no SUS para crianças com AME: pela primeira vez será ofertada uma terapia gênica na rede pública. Gov.br, Brasília, 22 mar. 2025. Atualizado em 22 mar. 2025. Disponível em https://www.gov.br/saude/pt-br/assuntos/noticias/2025/marco/ministerio-da-saude-viabiliza-tratamento-inovador-no-sus-para-criancas-com-ame-pela-primeira-vez-sera-ofertada-uma-terapia-genica-na-rede-publica   Acesso em 24 de jul. de 2025. A disponibilização do tratamento citado na notícia representa um avanço no acesso público a um tratamento inovador para a Atrofia Muscular Espinhal (AME) tipo 1. Assinale a alternativa que explica o funcionamento da terapia gênica e uma implicação ética a ser considerada ao apresentar o tratamento à família.",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/D7USoBi5wdXEaZaC6lWDZ3oBd11WVh.png  ",
        "alternativa_correta": {
            "E": "Esse tipo de tratamento atua substituindo, inativando ou reparando genes que causam doenças genéticas. É importante que a decisão da família seja baseada em informações acessíveis e compreensíveis."
        }
    },
    {
        "questao_numero": 29,
        "id_da_questao": 282755335,
        "enunciado": "As diferentes formas de percepção da luz no cotidiano envolvem fenômenos relacionados à sua emissão e a sua reflexão. A origem da luz que percebemos em determinados contextos permite classificá-la quanto à sua natureza. Considere as seguintes situações: I. A luz emitida por uma lâmpada acesa. II. A luz emitida pelo Sol que chega à Terra. III. A luz que vemos ao observar um espelho. Com base nos conceitos de fontes de luz primárias e secundárias, as situações I, II e III envolvem, respectivamente:",
        "alternativa_correta": {
            "A": "Fonte primária, fonte primária, fonte secundária."
        }
    },
    {
        "questao_numero": 30,
        "id_da_questao": 282755336,
        "enunciado": "Pedro, um estudante do Ensino Médio, aprendeu sobre a propagação retilínea da luz e resolveu montar uma câmara escura de orifício para estimar a altura de um prédio. Ele posicionou sua câmara a 3 m (300 cm) do prédio e observou que a imagem projetada no fundo da caixa tinha 30 cm de altura. A câmara utilizada por Pedro tinha 10 cm de profundidade, conforme a figura que representa a montagem feita. Considere: , em que o é a altura do prédio, i é a altura da imagem projetada, p é a distância da imagem ao orifício e p´ a profundidade da câmara. Elaborada para a Prova Paulista 3º Bimestre. Imagem fora de escala. Com base no princípio da propagação retilínea da luz e nas proporções envolvidas, a altura estimada do prédio, em centímetros, é:",
        "imagem_url": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD8AAAAcCAIAAABZBfAQAAACZklEQVR4nOSYL4yzMBjGe19OIJtTJDOTyEpkJbISyVwlycwkEllZWcncJLJqQ1YiKyYqK+v29baF7B+3kcu4Xe6nIHkDT18e3j7wvtvtwK/lHbwYrq2Ksmo0jJPQGWs0SAqWoeBm8T/wWtim1igjoVE2yhljeaRKVpue6iv1VlV5mqQ0z0hCq9aBcYE4XyRAaYhTHPonYa111vWpOFfvFMtSHuZVxRkvcFuWvct+Hk4r5SIcQd9KLZWbYhT2lJ6pNzXjLaJpDD8vYrXx2LG774ySJoimcO+DBqZFFgU9tadv7WGlebxfqdONPyEoDMC4WFUr37WCGn9rVIgMw97aU/VBiKbw6BQjRR2QMoshGBfbyhYSvhJJeL/4TP2UFHnLWWFCGISJqJPp2I3fP3IbptFjTXv71m7lWk6puDeYIC5E+Ugrna45l8Y5CxAt+4b8CUf1m81mvV73FX18fMy+mQdPYLvdbjYb8ATm8/nu4OgcbbWWUt5Uj8fjJ6n34/yL+/bRqX/7wznHtYJSftf3cSHYI77/AiOrGhST+HyA3+y9F5USUVf1Ao0+dF54PVlaOlq1KbqvHphmpQKcoLEH/U18fCG0IVzQq17+Ct/7nBbAWy64Um8kK0XdmITv8hF9MyjWd1wkZP9yNNMsQ0ArdcF4DIv1HReqIUrz2K5qh9P4e0NiGMNifceFenCSPbaryuE0/t6QGMawWN9x+XUSQB9LZYBTBBIOxwNifcfVb+VjcgikZIAsijG9MyTWd1ztlj4mB0DKAFkUY3pnSKzvuNotfEwOgZQBsihG986QWN9xNVv2mBwCKQNkUYzqnSGxvuNqNucxOQRSBsiieNQ7Q2J9x1U39jE5BFIGyKJ41DtDYn3HVTXmMTkEUgbIovjWO0Nifcf1u6mPySGQMkAWxVfvDIn1HdfPuj4mh0DKAFkUX3pnSKzvuH5U5jE5BFIGyKL43DtDYn3H9b0kj8khkDJAFsV33hkS6zsuAAAA//+s3ktIAAAAGUlEQVR4nO3NQQ0AMAwDsJX/0l6wgJ64jgMAAAAA4MM37QABuXa50AAAAABJRU5ErkJggg==",
        "alternativa_correta": {
            "A": "900"
        }
    },
    {
        "questao_numero": 31,
        "id_da_questao": 282755337,
        "enunciado": "Em nosso cotidiano, é comum observar diferentes comportamentos da luz ao interagir com superfícies e materiais diversos. Um exemplo disso ocorre com pescadores que, ao tentar capturar um peixe com uma lança, frequentemente erram o alvo ao mirar diretamente na posição em que veem o peixe. Isso acontece porque a luz refletida pelo peixe se desvia ao passar da água para o ar, fazendo com que ele pareça estar em um local diferente do real. O fenômeno físico que explica o desvio aparente da posição do peixe é:",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/Qwl3DWrlTjsue5eUHshpQtMyCAQtNl.png  ",
        "alternativa_correta": {
            "C": "Refração da luz."
        }
    },
    {
        "questao_numero": 32,
        "id_da_questao": 282755338,
        "enunciado": "Microscópios ópticos são instrumentos formados por um conjunto de lentes que ampliam imagens de objetos muito pequenos, possibilitando a observação de estruturas como células, tecidos e microrganismos. Esse tipo de microscópio é um exemplo de sistema óptico:",
        "alternativa_correta": {
            "D": "Refrator."
        }
    },
    {
        "questao_numero": 33,
        "id_da_questao": 282755339,
        "enunciado": "Durante uma atividade em um museu interativo de ciências, os visitantes são convidados a posicionar um vaso diante de dois espelhos planos que formam um ângulo entre si, conforme ilustrado na imagem. O desafio proposto aos participantes é regular o ângulo entre os espelhos de modo que sejam geradas exatamente 5 imagens do objeto.  Considere: Imagem gerada por inteligência artificial com DALL·E, da OpenAI (2025). Qual deve ser a medida do ângulo (θ ) entre os espelhos para que o desafio seja cumprido?",
        "imagem_url": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHMAAAAaCAIAAAAL2vQjAAAEcklEQVR4nOyZMWzlNBzG3VMlzABYp5NqWM5MzXZhy+jRxxQGhDcssWSMOpkt3YJERaQuGTOGLWM2LCYPDC5TbvPoDgh3Ad9UnPeoWrjSHlL7Xp50v+m9JE8v+fL35+9v719eXoJ3PAL7YMl4M/ajsoBkOc8TdONMcNPkAEn/PuitmRyMXzG8vkJ1zWhxmnOeYbBxnoDF4k0tpEpEVRAtKau1Xx8Pdqg5L5u2LrhUPl7XCl4p53RdlN0Urn4+GZ+JIrVKW7AFlqts8EZprY0HOKMJMIOys2heN0ULiq6vOZ6veHXWy9aLqsxzIXPfFI1ZvwFMC4HNaDPBCNgCy3UDSHinskASCIxzgaQpgSBMQ9152mUIQFoNymOo+AQwXpkCxBjYUbsyRXD1NeNFBrbEkn0W4gTrTlbdoJHsahbVs2bQLsC+kr23FrCqSqPqgKzdFUIEg7c+1jYE22bBPjuDMlG3rUxd347RQUNw3l8EnMu6aerc1eX3v/4ZwrWO8UMIAWycYEcpysHe+OuFKzsDk7ygoS9lb0MsSnhAUhLLFyKMgvn5lz8+jCZx9URztcIN1qvXXV0KluJPX37X65vCLlhZNwiCs1qHtYjAO+chSqLb3pTuyQefPEfBr6UNPjoFSTACGwMiQoVsmq8O/n1m0TU7Kzqr5O3kUMZZEpVlFDtt/UpGHw9++fk3DDuzOuImi9hGowCKaTmnNMboNwbKXuzB/DT2gwEpn2/Kqn6IlkYyylhGtjoReNO3nXaziCHhsmDz7cQ0K0VlUIJCIEU0WwL91LdtnNjc5FPZSLr5tsCNInvZ4x+MKpMryfYuf/+pqUzCXMU7yCgCKFY3xwNnDW51n2+he9k9blN23479lJYcdeHi3FgyDvX8zl1CoFOj8Tm737TC1BbFdfPzHyBaxeR074v6bQV4HJ4+ffrs2TOwEfYhZnGm8KOx770or4ZS8FM0LkzwW7kBTIpOFeBhOD09PT4+Bo/D0dHRycnJLSe81cbeVRoxW99clHgL9jGNA94NylxgRsm6QIPVo7kgfBs+W60AmyUKG5/Y3XEFInOh/R89Vj1YnMLM+UHKkvVYDdPYqYvDgqcbjC9bBaW8TDl4UGZlo5LafpSU6VrYOCV3+vWLkqdAST6ytqZ3Kxymrijae302q7qGPfSEGJweBu1JLth2g8wb7M9j38R1tkRejf3grAOHnGHbV46W2b2FCxPRKQE2T5hiZ6YyKWAnW9yW2xtjc0v9+p999ZNVwHYgpfTqneOskDkcCl55UYt0WZVwg6hr1QJRiSxJkBtGu4X1Aqdkhvb2Pv7ix3MAzr797H2UULGOSXs7u1sTu19awUa1DMU4SSVsVUsXNDHswIrM7VjVKZDls1cFZyYPCVqcz+4kzsSU5IBkWRXD99kr9HWFl6XsjtbsvMEYsmqM2zlqkPT5Ic3ThfXhu1qzIbaIydwUxcjYW1J0bGHC7mrNxmaT4NlY49LziIqmWF6E2dls4HRbNzruLSZ5KejCPHbmLwAAAP//g11gmgAAAAZJREFUAwDSGD/nTrq1UwAAAABJRU5ErkJggg==",
        "alternativa_correta": {
            "B": "60°"
        }
    },
    {
        "questao_numero": 34,
        "id_da_questao": 282755340,
        "enunciado": "Em grandes estacionamentos de shoppings e supermercados, é comum a instalação de espelhos em pontos estratégicos com o objetivo de aumentar a segurança, especialmente em curvas e cruzamentos com baixa visibilidade. Esses espelhos permitem que os motoristas visualizem veículos ou pedestres que se encontram fora de seu campo de visão direta. O tipo de espelho mais apropriado para essa finalidade, por proporcionar um campo visual mais amplo em comparação com outros espelhos, é o",
        "alternativa_correta": {
            "E": "espelho esférico convexo."
        }
    },
    {
        "questao_numero": 35,
        "id_da_questao": 282755342,
        "enunciado": "Pilhas, como as que usamos em brinquedos eletrônicos ou relógios, funcionam porque uma reação química espontânea de oxirredução produz corrente elétrica. Nesse processo",
        "alternativa_correta": {
            "A": "o ânodo perde elétrons e o cátodo ganha elétrons."
        }
    },
    {
        "questao_numero": 36,
        "id_da_questao": 282755343,
        "enunciado": "O número de oxidação (Nox) indica a carga hipotética de um átomo em uma substância. No composto cloreto de sódio (NaCl), o cloro (Cl) tem número de oxidação (Nox) igual a -1. Qual é o Nox do sódio (Na)?",
        "alternativa_correta": {
            "E": "+1"
        }
    },
    {
        "questao_numero": 37,
        "id_da_questao": 282755344,
        "enunciado": "Uma pilha de Daniell é formada por eletrodos de magnésio (Mg) e prata (Ag): Os potenciais-padrão de redução da pilha acima são: O valor correspondente ao diferencial de potencial (ddp) da pilha acima é de: Considere: ∆Eº = (Eº redução maior ) – (Eº redução menor )",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/fy2fNpzICtY4IWhkfaL3Z9SAhpDday.png  ",
        "alternativa_correta": {
            "C": "ΔE° = +3,17 V"
        }
    },
    {
        "questao_numero": 38,
        "id_da_questao": 282755345,
        "enunciado": "Caio está desenvolvendo um projeto escolar com uma maquete que será ligada todos os dias por algumas horas. Assim, ele verificou características de três tipos de baterias disponíveis, conforme a tabela abaixo: Para garantir o maior número de recargas antes de precisar trocar, Caio deve escolher a bateria",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/NPlHzeZuOLwxDDMvNrSu0xMrNU60O3.png  ",
        "alternativa_correta": {
            "B": "Ni-Cd, por apresentar o maior número de ciclos."
        }
    },
    {
        "questao_numero": 39,
        "id_da_questao": 282755346,
        "enunciado": "Na eletrólise aquosa de uma solução de cloreto de sódio (NaCl), além dos íons Na⁺ e Cl - , também estão presentes os íons H⁺ e OH - , provenientes da autoionização da água. Sabendo que apenas um cátion e um ânion são descarregados nos eletrodos, observe os potenciais padrão de redução abaixo: Dessa forma, o gás hidrogênio (H 2 ) é formado no polo",
        "imagem_url": "https://edusp-static.ip.tv/tms/edusp/tv.ip.edusp/uN1rIr7qvKsOIPz7Aj9Zkcj6NC48VD.png  ",
        "alternativa_correta": {
            "D": "negativo, chamado cátodo."
        }
    },
    {
        "questao_numero": 40,
        "id_da_questao": 282755347,
        "enunciado": "Dal ila observou que o banheiro de sua casa tem uma torneira brilhante e resistente à ferrugem. Sua mãe explicou que a torneira passou por um processo químico de interação de cromo com o metal. Qua l o nome do processo químico que ocorre nesse caso?",
        "alternativa_correta": {
            "A": "Galvanoplastia: uso de corrente elétrica para depositar uma camada de cromo sobre outro metal."
        }
    },
    {
        "questao_numero": 41,
        "id_da_questao": 282755349,
        "enunciado": "Os conflitos fazem parte da vida, mas saber como lidar com eles faz toda a diferença! No ambiente escolar ou em qualquer situação do dia a dia, ter boas habilidades de resolução de conflitos ajuda a encontrar soluções de maneira respeitosa e eficiente. SEDUC. Material Digital, Aula 1, 3º bim. 2025 Leia a seguinte situação: Dois colegas trabalham juntos, mas discordam sobre a melhor estratégia para um projeto. Um deles prefere rapidez, enquanto o outro valoriza o rigor. A discussão se intensifica e começa a prejudicar o ambiente de trabalho. Assinale a alternativa mais viável para uma solução deste problema:",
        "alternativa_correta": {
            "C": "Buscar um diálogo para alinhar expectativas."
        }
    },
    {
        "questao_numero": 42,
        "id_da_questao": 282755350,
        "enunciado": "Conflitos podem ser oportunidades de aprendizado e crescimento, tanto pessoal quanto nos relacionamentos. Fugir dos conflitos pode agravar problemas e gerar frustrações acumuladas. Resolver conflitos de forma aberta e madura pode fortalecer relações e desenvolver habilidades de liderança. SEDUC. Material Digital, Aula 2, 3º bim. 2025 Sobre a resolução de conflitos, pode-se afirmar que:",
        "alternativa_correta": {
            "B": "Traz melhoria no ambiente escolar, de trabalho e comunitário"
        }
    },
    {
        "questao_numero": 43,
        "id_da_questao": 282755351,
        "enunciado": "Conflitos são naturais em nossa vida, seja com amigos, familiares ou colegas de classe. Eles podem surgir por simples mal-entendidos, diferenças de opinião ou interesses. Liderar em um conflito não significa ser o \"juiz\", mas agir para que todos os envolvidos encontrem uma solução justa e respeitosa. SEDUC. Material Digital, Aula 3, 3º bim. 2025 Como objetivo de um líder diante de conflitos, pode-se assinalar a seguinte alternativa:",
        "alternativa_correta": {
            "A": "Criar um ambiente em que as partes envolvidas possam expressar suas opiniões de maneira respeitosa e chegar a uma solução que reduza ao máximo ou elimine o desentendimento."
        }
    },
    {
        "questao_numero": 44,
        "id_da_questao": 282755352,
        "enunciado": "Para a gestão de conflitos pode-se contar com pelo menos três papéis diferentes. Um é o do facilitador da comunicação; há o que distribui responsabilidades e, ainda, aquele que toma a decisão final. Assinale a alternativa que corresponde, respectivamente, a cada um desses papéis:",
        "alternativa_correta": {
            "B": "Mediação; Delegação; Arbitragem"
        }
    },
    {
        "questao_numero": 45,
        "id_da_questao": 282755353,
        "enunciado": "Uma atitude imprescindível para a mediação de conflitos é saber escutar as partes. Há uma forma de escuta para que a mediação ou o encaminhamento do conflito seja brando ou encontre melhor solução. Trata-se da:",
        "alternativa_correta": {
            "D": "Escuta ativa, técnica de comunicação que envolve prestar atenção completa e demonstrar interesse genuíno no que outra pessoa está dizendo, incluindo a compreensão das suas emoções, pensamentos e intenções, em vez de apenas ouvir as palavras."
        }
    }
];

// Função para extrair imagem de string
function extractImage(text) {
    const imgRegex = /\[IMAGEM\]\s*(https?:\/\/[^\s]+|data:image\/[a-zA-Z]+;base64,[^\s]+)/i;
    const match = text.match(imgRegex);
    if (match && match[1]) {
        return match[1].trim();
    }
    return null;
}

// Renderiza todas as questões
function renderQuestions() {
    const container = document.getElementById('questions-container');
    const toc = document.getElementById('toc');

    questoes.forEach(q => {
        const div = document.createElement('div');
        div.className = 'question';
        div.id = `q${q.questao_numero}`;

        let correta = Object.values(q.alternativa_correta)[0];
        let imgSrc = extractImage(correta);

        let corretaHTML = correta;
        if (imgSrc) {
            corretaHTML = `<img src="${imgSrc}" alt="Imagem da alternativa correta" />`;
        }

        div.innerHTML = `
            <h2>Questão ${q.questao_numero}</h2>
            <p><strong>Enunciado:</strong> ${q.enunciado}</p>
            ${q.imagem_url ? `<img src="${q.imagem_url.trim()}" alt="Imagem da questão" />` : ''}
            <div class="correct">
                ✅ <strong>Alternativa Correta:</strong> ${corretaHTML}
            </div>
        `;

        container.appendChild(div);

        // Adiciona ao índice
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#q${q.questao_numero}`;
        a.textContent = `Questão ${q.questao_numero}`;
        a.addEventListener('click', playFireSound);
        li.appendChild(a);
        toc.appendChild(li);
    });

    // Efeitos sonoros
    document.querySelector('header').addEventListener('mouseenter', playLaugh);
}

function playLaugh() {
    const laugh = document.getElementById('demonic-laugh');
    laugh.currentTime = 0;
    laugh.play().catch(e => console.log("Áudio bloqueado pelo navegador"));
}

function playFireSound() {
    const fire = document.getElementById('fire-sound');
    fire.currentTime = 0;
    fire.play().catch(e => console.log("Áudio bloqueado"));
}

// Inicializa
document.addEventListener('DOMContentLoaded', renderQuestions);