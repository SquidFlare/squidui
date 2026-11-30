export type Locale = "en" | "pt-BR" | "zh-CN";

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
  },
  "zh-CN": {
    close: "关闭",
    cancel: "取消",
    confirm: "确认",
    loading: "加载中",
    required: "此字段为必填项。"
  }
};

export function getMessages(locale: Locale = "en"): CoreMessages {
  return messages[locale];
}
