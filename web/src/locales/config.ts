import englishUS from './englishUS.json'
import portugueseBR from './portugueseBR.json'

const i18nConfig = {
    locale: 'ptBR',
    fallbackLocale: 'enUS',
    messages: {
        ptBR: portugueseBR,
        enUS: englishUS
    }
}

export { i18nConfig }