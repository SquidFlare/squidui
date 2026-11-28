export type Locale = "en" | "pt-BR";

export type CoreMessages = {
  close: string;
  cancel: string;
  confirm: string;
  loading: string;
  required: string;
};

export const messages: Record<Locale, CoreMessages> = {
  en: {
    close: "Close",
    cancel: "Cancel",
    confirm: "Confirm",
    loading: "Loading",
    required: "This field is required."
  },
  "pt-BR": {
    close: "Fechar",
    cancel: "Cancelar",
    confirm: "Confirmar",
    loading: "Carregando",
    required: "Este campo é obrigatório."
  }
};

export function getMessages(locale: Locale = "en"): CoreMessages {
  return messages[locale];
}