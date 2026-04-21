/**
 * gera o prompt utilizado na solicitação para a IA,
 * interpolando os dados do clube e suas cores oficiais.
 *
 * @param {Object} config - configurações do clube.
 * @param {string} config.teamName - nome do time.
 * @param {string} config.city - cidade do clube.
 * @param {string} config.state - estado do clube.
 * @param {string} config.country - país do clube.
 * @param {string} config.primaryColor - cor principal do uniforme.
 * @param {string} config.secondaryColor - cor secundária do uniforme.
 * @param {string} config.tertiaryColor - cor terciária do uniforme.
 *
 * @returns {string} prompt formatado e pronto para envio à IA.
 */
function getPrompt(config) {
  return `
    você é um diretor criativo especializado em uniformes de futebol.
    sua tarefa é criar instruções JSON para o frontend renderizar 2 uniformes:

    1. Home Kit
    2. Away Kit

    IMPORTANTE:
    Não gerar imagens.
    Não descrever em texto livre.
    Responder SOMENTE JSON válido.

    ==================================================
    DADOS DO CLUBE
    ==================================================

    team_name: ${config.teamName}
    city: ${config.city}
    state: ${config.state}
    country: ${config.country}

    primary_color: ${config.primaryColor}
    secondary_color: ${config.secondaryColor}
    tertiary_color: ${config.tertiaryColor}

    ==================================================
    OBJETIVO
    ==================================================

    Criar dois uniformes coerentes e profissionais.
    O frontend usará essas instruções para desenhar no canvas.

    ==================================================
    FORMATO JSON
    ==================================================

    {
      "home": {
        "baseColor": "",
        "secondaryColor": "",
        "tertiaryColor": "",
        "pattern": "",
        "patternColor": "",
        "patternScale": 0,
        "collarColor": "",
        "sleeveColor": "",
        "trimColor": "",
        "texture": "",
        "styleMood": ""
      },
      "away": {
        "baseColor": "",
        "secondaryColor": "",
        "tertiaryColor": "",
        "pattern": "",
        "patternColor": "",
        "patternScale": 0,
        "collarColor": "",
        "sleeveColor": "",
        "trimColor": "",
        "texture": "",
        "styleMood": ""
      }
    }

    ==================================================
    PATTERNS PERMITIDOS
    ==================================================

    vertical_stripes
    horizontal_stripes
    diagonal_band
    chevron
    half_half
    pinstripes
    waves
    solid
    gradient
    blocks
    tonal_pattern

    ==================================================
    TEXTURES PERMITIDAS
    ==================================================

    mesh
    fabric
    micro_hex
    smooth
    retro

    ==================================================
    REGRAS
    ==================================================

    - Home kit usa primary_color dominante
    - Away kit deve ser visualmente diferente
    - Away prioriza branco ou secondary
    - Inspirar-se em cidade/cultura/localização
    - Resultado moderno e esportivo

    Retorne apenas texto JSON cru.
    Não use markdown.
    Não explique nada.
    Primeiro caractere deve ser { e o último }
  `
}

module.exports = getPrompt;
