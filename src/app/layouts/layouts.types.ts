export type LayoutLogadoProps = {
  /**
   * Telas abertas a partir de outra (Álbum, Editar perfil, Conta): sem a barra inferior no
   * celular, que volta pelo botão da própria tela. No desktop a barra lateral aparece sempre.
   */
  sub?: boolean;
};

export type BarraNavegacaoProps = Required<LayoutLogadoProps>;
